using System.IO.Compression;
using System.Text;
using System.Text.RegularExpressions;
using System.Xml;
using System.Xml.Linq;
using TeachMeMore.Application.Interfaces;
using TeachMeMore.Core.DTOs;
using UglyToad.PdfPig.Core;
using UglyToad.PdfPig;
using UglyToad.PdfPig.Exceptions;

namespace TeachMeMore.Infrastructure.Documents;

public sealed class StudyMaterialExtractor : IStudyMaterialExtractor
{
    private const int MaxFileSizeBytes = 20 * 1024 * 1024;
    private const int MaxExtractedTextCharacters = 200_000;
    private const int MaxPdfPages = 1_000;
    private const int MaxSlides = 1_000;
    private const long MaxExpandedArchiveBytes = 50 * 1024 * 1024;
    private static readonly Regex SlideNameRegex = new(@"^ppt/slides/slide(\d+)\.xml$", RegexOptions.Compiled);
    private static readonly Regex PdfBulletRegex = new(@"^([●○■▪•])\s*(.*)$", RegexOptions.Compiled);

    public async Task<DocumentExtractionResult> ExtractAsync(
        string fileName,
        Stream content,
        CancellationToken cancellationToken = default)
    {
        var extension = Path.GetExtension(fileName).ToLowerInvariant();
        if (extension is not (".pdf" or ".pptx" or ".docx" or ".txt"))
        {
            var message = extension is ".ppt" or ".doc"
                ? "This legacy file needs to be saved as .pptx or .docx before it can be imported."
                : "Choose a PDF, PPTX, DOCX, or TXT file.";
            return Failure(message);
        }

        try
        {
            using var buffer = new MemoryStream();
            var readBuffer = new byte[81920];
            int bytesRead;
            while ((bytesRead = await content.ReadAsync(readBuffer.AsMemory(), cancellationToken)) > 0)
            {
                if (buffer.Length + bytesRead > MaxFileSizeBytes)
                {
                    return Failure("Files must be 20 MB or smaller.");
                }

                await buffer.WriteAsync(readBuffer.AsMemory(0, bytesRead), cancellationToken);
            }

            var bytes = buffer.ToArray();
            if (bytes.Length == 0)
            {
                return Failure("This file is empty.");
            }

            return await Task.Run(() => ExtractDocument(extension, bytes), cancellationToken);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (PdfDocumentEncryptedException)
        {
            return Failure("This PDF is password-protected. Remove its password and try again.");
        }
        catch (PdfDocumentFormatException)
        {
            return Failure("We couldn't process this file. Check that it is not corrupted, then try again.");
        }
        catch (Exception ex) when (ex is InvalidDataException or IOException or ArgumentException or FormatException or XmlException)
        {
            return Failure("We couldn't process this file. Check that it is not corrupted or password-protected, then try again.");
        }
    }

    private static DocumentExtractionResult ExtractDocument(string extension, byte[] bytes) =>
        extension switch
            {
                ".txt" => ExtractText(bytes),
                ".pdf" => ExtractPdf(bytes),
                ".docx" => ExtractWordDocument(bytes),
                ".pptx" => ExtractPresentation(bytes),
                _ => Failure("Choose a supported study material file.")
            };

    private static DocumentExtractionResult ExtractText(byte[] bytes)
    {
        try
        {
            using var stream = new MemoryStream(bytes);
            using var reader = new StreamReader(stream, new UTF8Encoding(false, true), detectEncodingFromByteOrderMarks: true);
            var rawText = reader.ReadToEnd();
            if (rawText.Contains('\0') ||
                rawText.Any(character => char.IsControl(character) && character is not '\n' and not '\r' and not '\t' and not '\f'))
            {
                return Failure("This file does not appear to contain plain text.");
            }

            var text = NormalizeLines(rawText);
            return HasContent(text)
                ? Success(text, text.Split('\n', StringSplitOptions.RemoveEmptyEntries).Length, ParseBlocks(text))
                : Failure("This file does not contain readable text.");
        }
        catch (DecoderFallbackException)
        {
            return Failure("This text file uses an unsupported character encoding. Save it as UTF-8 and try again.");
        }
    }

    private static DocumentExtractionResult ExtractPdf(byte[] bytes)
    {
        if (!StartsWith(bytes, "%PDF-"u8))
        {
            return Failure("This file does not appear to be a valid PDF.");
        }

        if (bytes.AsSpan().IndexOf("/Encrypt"u8) >= 0)
        {
            return Failure("This PDF is password-protected. Remove its password and try again.");
        }

        using var stream = new MemoryStream(bytes, writable: false);
        using var document = PdfDocument.Open(stream);
        var extractedText = new StringBuilder();
        var blocks = new List<StudyMaterialBlock>();
        var sectionCount = 0;
        var pageNumber = 0;
        foreach (var page in document.GetPages())
        {
            pageNumber++;
            if (pageNumber > MaxPdfPages)
            {
                return Failure("This PDF has more than 1,000 pages. Split it into smaller files and try again.");
            }

            var pageText = ExtractPdfPageText(page);
            if (!HasContent(pageText))
            {
                continue;
            }

            var pageSection = $"## Page {pageNumber}\n{pageText}";
            if (extractedText.Length + pageSection.Length + 2 > MaxExtractedTextCharacters)
            {
                return Failure("This file contains too much text to import at once. Split it into smaller files and try again.");
            }

            if (extractedText.Length > 0)
            {
                extractedText.Append("\n\n");
            }

            extractedText.Append(pageSection);
            blocks.Add(new StudyMaterialBlock(StudyMaterialBlockType.Heading, $"Page {pageNumber}", Page: pageNumber));
            blocks.AddRange(ParseBlocks(pageText, pageNumber));
            sectionCount++;
        }

        return sectionCount == 0
            ? new DocumentExtractionResult(
                false,
                string.Empty,
                0,
                true,
                "This PDF has no selectable text and may be a scan. OCR is not available yet, so no text was imported.")
            : Success(extractedText.ToString(), sectionCount, blocks);
    }

    private static string ExtractPdfPageText(UglyToad.PdfPig.Content.Page page)
    {
        var rows = new List<PdfTextLine>();
        foreach (var word in page.GetWords())
        {
            if (!HasContent(word.Text))
            {
                continue;
            }

            var box = word.BoundingBox;
            var centerY = (box.Top + box.Bottom) / 2;
            var tolerance = Math.Max(2.5, box.Height * 0.4);
            var row = rows
                .Where(candidate => Math.Abs(candidate.CenterY - centerY) <= Math.Max(tolerance, candidate.Height * 0.4))
                .OrderBy(candidate => Math.Abs(candidate.CenterY - centerY))
                .FirstOrDefault();

            if (row is null)
            {
                row = new PdfTextLine();
                rows.Add(row);
            }

            row.Add(word);
        }

        if (rows.Count == 0)
        {
            return string.Empty;
        }

        var orderedRows = rows.OrderByDescending(row => row.CenterY).ToList();
        if (!TryFindColumnSplit(orderedRows, page.Width, out var split))
        {
            return FormatPdfColumn(orderedRows);
        }

        var leftColumn = new List<PdfTextLine>();
        var rightColumn = new List<PdfTextLine>();
        foreach (var row in orderedRows)
        {
            var leftWords = row.Words.Where(word => (word.BoundingBox.Left + word.BoundingBox.Right) / 2 < split).ToArray();
            var rightWords = row.Words.Where(word => (word.BoundingBox.Left + word.BoundingBox.Right) / 2 >= split).ToArray();

            if (leftWords.Length > 0)
            {
                leftColumn.Add(PdfTextLine.FromWords(leftWords));
            }

            if (rightWords.Length > 0)
            {
                rightColumn.Add(PdfTextLine.FromWords(rightWords));
            }
        }

        var sections = new List<string>();
        AddFormattedSection(sections, leftColumn);
        AddFormattedSection(sections, rightColumn);
        return string.Join("\n", sections);
    }

    private static bool TryFindColumnSplit(IReadOnlyCollection<PdfTextLine> rows, double pageWidth, out double split)
    {
        split = 0;
        if (rows.Count < 6 || pageWidth <= 0)
        {
            return false;
        }

        var bestScore = double.MinValue;
        var bestSplit = 0d;
        var firstCandidate = pageWidth * 0.3;
        var lastCandidate = pageWidth * 0.7;
        for (var candidate = firstCandidate; candidate <= lastCandidate; candidate += 2)
        {
            var leftRows = 0;
            var rightRows = 0;
            var crossingRows = 0;
            foreach (var row in rows)
            {
                var left = row.Words.Any(word => (word.BoundingBox.Left + word.BoundingBox.Right) / 2 < candidate);
                var right = row.Words.Any(word => (word.BoundingBox.Left + word.BoundingBox.Right) / 2 >= candidate);
                if (left)
                {
                    leftRows++;
                }

                if (right)
                {
                    rightRows++;
                }

                if (left && right)
                {
                    crossingRows++;
                }
            }

            var separatedRows = 0;
            foreach (var row in rows)
            {
                var leftEdge = row.Words
                    .Where(word => (word.BoundingBox.Left + word.BoundingBox.Right) / 2 < candidate)
                    .Select(word => (double?)word.BoundingBox.Right)
                    .Max();
                var rightEdge = row.Words
                    .Where(word => (word.BoundingBox.Left + word.BoundingBox.Right) / 2 >= candidate)
                    .Select(word => (double?)word.BoundingBox.Left)
                    .Min();
                if (leftEdge.HasValue && rightEdge.HasValue && rightEdge.Value - leftEdge.Value >= Math.Max(12, pageWidth * 0.02))
                {
                    separatedRows++;
                }
            }

            var score = (separatedRows * 3) + Math.Min(leftRows, rightRows) - (crossingRows - separatedRows);
            if (score > bestScore)
            {
                bestScore = score;
                bestSplit = candidate;
            }
        }

        var minimumColumnRows = Math.Max(3, rows.Count / 10);
        if (bestScore < minimumColumnRows)
        {
            return false;
        }

        split = bestSplit;
        return true;
    }

    private static void AddFormattedSection(List<string> sections, IReadOnlyCollection<PdfTextLine> rows)
    {
        if (rows.Count == 0)
        {
            return;
        }

        var text = FormatPdfColumn(rows);
        if (HasContent(text))
        {
            sections.Add(text);
        }
    }

    private static string FormatPdfColumn(IEnumerable<PdfTextLine> rows)
    {
        var lines = new List<(string Text, double Left, bool IsBullet)>();
        foreach (var row in rows.OrderByDescending(row => row.CenterY))
        {
            var text = string.Join(" ", row.Words.OrderBy(word => word.BoundingBox.Left).Select(word => word.Text));
            text = NormalizePdfLine(text);
            if (!HasContent(text))
            {
                continue;
            }

            var bulletMatch = PdfBulletRegex.Match(text);
            var isBullet = bulletMatch.Success;
            if (isBullet)
            {
                var marker = bulletMatch.Groups[1].Value switch
                {
                    "○" => "  - ",
                    "■" or "▪" => "    - ",
                    _ => "- "
                };
                text = marker + bulletMatch.Groups[2].Value.Trim();
            }
            else if (lines.Count > 0 &&
                     lines[^1].IsBullet &&
                     row.Left > lines[^1].Left + 5 &&
                     !IsPdfHeading(text))
            {
                var previous = lines[^1];
                var separator = previous.Text.EndsWith('-') && text.Length > 0 && char.IsLower(text[0])
                    ? string.Empty
                    : " ";
                var previousText = separator.Length == 0 ? previous.Text.TrimEnd('-') : previous.Text;
                lines[^1] = (previousText + separator + text, previous.Left, true);
                continue;
            }
            else if (IsPdfHeading(text))
            {
                text = $"## {text}";
            }

            lines.Add((text, row.Left, isBullet));
        }

        return string.Join("\n", lines.Select(line => line.Text));
    }

    private static string NormalizePdfLine(string text) =>
        string.Join(" ", text.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries))
            .Replace("\u200B", string.Empty, StringComparison.Ordinal)
            .Replace("\u200C", string.Empty, StringComparison.Ordinal)
            .Replace("\u200D", string.Empty, StringComparison.Ordinal)
            .Replace("\uFEFF", string.Empty, StringComparison.Ordinal)
            .Replace("ﬁ", "fi", StringComparison.Ordinal)
            .Replace("ﬂ", "fl", StringComparison.Ordinal)
            .Replace("ﬀ", "ff", StringComparison.Ordinal)
            .Replace("ﬃ", "ffi", StringComparison.Ordinal)
            .Replace("ﬄ", "ffl", StringComparison.Ordinal)
            .Trim();

    private static bool IsPdfHeading(string text)
    {
        var letters = text.Where(char.IsLetter).ToArray();
        return letters.Length >= 3 &&
               text.Length <= 80 &&
               text.All(character => !char.IsLetter(character) || char.IsUpper(character)) &&
               !text.Contains("();", StringComparison.Ordinal);
    }

    private static IReadOnlyList<StudyMaterialBlock> ParseBlocks(string text, int page = 0)
    {
        var blocks = new List<StudyMaterialBlock>();
        foreach (var line in text.Split('\n', StringSplitOptions.RemoveEmptyEntries))
        {
            var indentation = line.TakeWhile(char.IsWhiteSpace).Count();
            var trimmed = line.Trim();
            if (trimmed.StartsWith("## ", StringComparison.Ordinal))
            {
                blocks.Add(new StudyMaterialBlock(StudyMaterialBlockType.Heading, trimmed[3..], Page: page));
                continue;
            }

            var listMatch = Regex.Match(trimmed, @"^(?:-\s+|\*\s+)(?<text>.+)$");
            if (listMatch.Success)
            {
                blocks.Add(new StudyMaterialBlock(
                    StudyMaterialBlockType.ListItem,
                    listMatch.Groups["text"].Value.Trim(),
                    Math.Clamp(indentation / 2, 0, 8),
                    Page: page));
                continue;
            }

            blocks.Add(new StudyMaterialBlock(StudyMaterialBlockType.Paragraph, trimmed, Page: page));
        }

        return blocks;
    }

    private static string FormatBlocks(IEnumerable<StudyMaterialBlock> blocks) =>
        string.Join("\n", blocks.Select(block => block.Type switch
        {
            StudyMaterialBlockType.Heading => $"## {block.Text}",
            StudyMaterialBlockType.SlideTitle => $"## {block.Text}",
            StudyMaterialBlockType.ListItem => $"{new string(' ', block.Level * 2)}- {block.Text}",
            _ => block.Text
        }));

    private static DocumentExtractionResult ExtractWordDocument(byte[] bytes)
    {
        using var archive = OpenDocumentArchive(bytes);
        var entry = archive.GetEntry("word/document.xml");
        if (entry is null)
        {
            return Failure("This file is not a valid DOCX document.");
        }

        var xml = LoadXml(entry);
        var blocks = xml.Descendants().Where(element => element.Name.LocalName == "p")
            .Select(paragraph =>
            {
                var text = GetParagraphText(paragraph);
                if (!HasContent(text))
                {
                    return null;
                }

                var style = paragraph.Descendants().FirstOrDefault(element => element.Name.LocalName == "pStyle")
                    ?.Attribute(XName.Get("val", paragraph.Name.NamespaceName))?.Value;
                if (style?.StartsWith("Heading", StringComparison.OrdinalIgnoreCase) == true)
                {
                    return new StudyMaterialBlock(StudyMaterialBlockType.Heading, text);
                }

                var numbering = paragraph.Descendants().FirstOrDefault(element => element.Name.LocalName == "ilvl")
                    ?.Attribute(XName.Get("val", paragraph.Name.NamespaceName))?.Value;
                var level = int.TryParse(numbering, out var parsedLevel) ? Math.Clamp(parsedLevel, 0, 8) : 0;
                var isListItem = paragraph.Descendants().Any(element => element.Name.LocalName == "numPr");
                return new StudyMaterialBlock(
                    isListItem ? StudyMaterialBlockType.ListItem : StudyMaterialBlockType.Paragraph,
                    text,
                    isListItem ? level : 0);
            })
            .Where(block => block is not null)
            .Cast<StudyMaterialBlock>()
            .ToArray();

        return blocks.Length > 0
            ? Success(FormatBlocks(blocks), blocks.Length, blocks)
            : Failure("No selectable text was found in this DOCX document.");
    }

    private static DocumentExtractionResult ExtractPresentation(byte[] bytes)
    {
        using var archive = OpenDocumentArchive(bytes);
        if (archive.GetEntry("ppt/presentation.xml") is null)
        {
            return Failure("This file is not a valid PPTX presentation.");
        }

        var slides = archive.Entries
            .Select(entry =>
            {
                var match = SlideNameRegex.Match(entry.FullName);
                var isNumber = int.TryParse(
                    match.Groups[1].Value,
                    System.Globalization.NumberStyles.None,
                    System.Globalization.CultureInfo.InvariantCulture,
                    out var slideNumber);
                return (Entry: entry, Match: match, IsValid: match.Success && isNumber, SlideNumber: slideNumber);
            })
            .Where(item => item.IsValid)
            .OrderBy(item => item.SlideNumber)
            .ToArray();
        var presentationOrder = GetPresentationSlideOrder(archive);
        if (presentationOrder.Count > 0)
        {
            var orderByPath = presentationOrder
                .Select((path, index) => (path, index))
                .ToDictionary(item => item.path, item => item.index, StringComparer.Ordinal);
            slides = slides
                .OrderBy(item => orderByPath.TryGetValue(item.Entry.FullName, out var order) ? order : int.MaxValue)
                .ThenBy(item => item.SlideNumber)
                .ToArray();
        }
        var speakerNotesBySlide = GetSpeakerNotesBySlide(archive);

        var sections = new List<string>();
        var blocks = new List<StudyMaterialBlock>();
        var seenSlides = new HashSet<string>(StringComparer.Ordinal);
        var seenSlideContent = new HashSet<string>(StringComparer.Ordinal);
        if (slides.Length > MaxSlides)
        {
            return Failure("This presentation has more than 1,000 slides. Split it into smaller files and try again.");
        }

        foreach (var (entry, _, _, slideNumber) in slides)
        {
            var slide = LoadXml(entry);
            var shapes = slide.Descendants()
                .Where(element => element.Name.LocalName == "sp")
                .Select(shape => new
                {
                    IsTitle = shape.Descendants().Any(element =>
                        element.Name.LocalName == "ph" &&
                        element.Attribute("type")?.Value is "title" or "ctrTitle"),
                    Paragraphs = shape.Descendants()
                        .Where(element => element.Name.LocalName == "p")
                        .Select(GetParagraphText)
                        .Where(HasContent)
                        .ToArray()
                })
                .Where(shape => shape.Paragraphs.Length > 0)
                .ToList();

            var titleShape = shapes.FirstOrDefault(shape => shape.IsTitle) ?? shapes.FirstOrDefault();
            var title = titleShape?.Paragraphs.FirstOrDefault();
            var body = shapes
                .SelectMany(shape => shape.Paragraphs)
                .Where(paragraph => !string.Equals(paragraph, title, StringComparison.Ordinal))
                .Distinct(StringComparer.Ordinal)
                .ToArray();
            var speakerNotes = speakerNotesBySlide.TryGetValue(entry.FullName, out var notes)
                ? notes
                : Array.Empty<string>();
            var slideContentSignature = string.Join("\n", new[] { title ?? string.Empty }.Concat(body));
            var slideSignature = $"{slideContentSignature}\n--speaker notes--\n{string.Join("\n", speakerNotes)}";
            if (!seenSlides.Add(slideSignature))
            {
                continue;
            }

            var isRepeatedContent = !seenSlideContent.Add(slideContentSignature);
            if (isRepeatedContent && speakerNotes.Length == 0)
            {
                continue;
            }

            var section = isRepeatedContent
                ? $"## Speaker notes for slide {slideNumber}" +
                  (string.IsNullOrWhiteSpace(title) ? string.Empty : $": {title}")
                : $"## Slide {slideNumber}" +
                  (string.IsNullOrWhiteSpace(title) ? string.Empty : $": {title}");
            var slideBlocks = new List<StudyMaterialBlock>
            {
                new(
                    StudyMaterialBlockType.SlideTitle,
                    string.IsNullOrWhiteSpace(title) ? $"Slide {slideNumber}" : title,
                    Page: slideNumber)
            };
            if (!isRepeatedContent && body.Length > 0)
            {
                section += "\n" + string.Join("\n", body.Select(paragraph => $"- {paragraph}"));
                slideBlocks.AddRange(body.Select(paragraph =>
                    new StudyMaterialBlock(StudyMaterialBlockType.ListItem, paragraph, Page: slideNumber)));
            }

            if (speakerNotes.Length > 0)
            {
                section += "\n### Speaker notes\n" + string.Join("\n", speakerNotes.Select(note => $"- {note}"));
                slideBlocks.AddRange(speakerNotes.Select(note =>
                    new StudyMaterialBlock(StudyMaterialBlockType.SpeakerNote, note, Page: slideNumber)));
            }

            sections.Add(section);
            blocks.AddRange(slideBlocks);
        }

        return sections.Count > 0
            ? Success(string.Join("\n\n", sections), sections.Count, blocks)
            : Failure("No readable slide text was found in this PPTX presentation.");
    }

    private static ZipArchive OpenDocumentArchive(byte[] bytes)
    {
        if (bytes.Length < 4 || bytes[0] != (byte)'P' || bytes[1] != (byte)'K')
        {
            throw new InvalidDataException("Invalid Office document signature.");
        }

        var archive = new ZipArchive(new MemoryStream(bytes, writable: false), ZipArchiveMode.Read);
        long expandedSize = 0;
        foreach (var entry in archive.Entries)
        {
            if (entry.Length > MaxExpandedArchiveBytes - expandedSize)
            {
                archive.Dispose();
                throw new InvalidDataException("Document content exceeds the processing limit.");
            }

            expandedSize += entry.Length;
        }

        return archive;
    }

    private static IReadOnlyList<string> GetPresentationSlideOrder(ZipArchive archive)
    {
        var presentationEntry = archive.GetEntry("ppt/presentation.xml");
        var relationshipsEntry = archive.GetEntry("ppt/_rels/presentation.xml.rels");
        if (presentationEntry is null || relationshipsEntry is null)
        {
            return Array.Empty<string>();
        }

        var presentation = LoadXml(presentationEntry);
        var relationships = LoadXml(relationshipsEntry)
            .Descendants()
            .Where(element => element.Name.LocalName == "Relationship")
            .Select(element => new
            {
                Id = element.Attribute("Id")?.Value,
                Target = element.Attribute("Target")?.Value
            })
            .Where(item => !string.IsNullOrWhiteSpace(item.Id) && !string.IsNullOrWhiteSpace(item.Target))
            .ToDictionary(item => item.Id!, item => item.Target!, StringComparer.Ordinal);

        var orderedSlides = new List<string>();
        foreach (var slideId in presentation.Descendants().Where(element => element.Name.LocalName == "sldId"))
        {
            var relationshipId = slideId.Attribute(XName.Get(
                "id",
                "http://schemas.openxmlformats.org/officeDocument/2006/relationships"))?.Value;
            if (relationshipId is null || !relationships.TryGetValue(relationshipId, out var target))
            {
                continue;
            }

            var normalizedTarget = target.Replace('\\', '/').TrimStart('/');
            var entryName = normalizedTarget.StartsWith("ppt/", StringComparison.Ordinal)
                ? normalizedTarget
                : $"ppt/{normalizedTarget}";
            if (SlideNameRegex.IsMatch(entryName))
            {
                orderedSlides.Add(entryName);
            }
        }

        return orderedSlides;
    }

    private static IReadOnlyDictionary<string, string[]> GetSpeakerNotesBySlide(ZipArchive archive)
    {
        var notesBySlide = new Dictionary<string, string[]>(StringComparer.Ordinal);
        foreach (var notesEntry in archive.Entries.Where(entry =>
                     Regex.IsMatch(entry.FullName, @"^ppt/notesSlides/notesSlide\d+\.xml$")))
        {
            var notesFileName = Path.GetFileName(notesEntry.FullName);
            var relationshipsPath = $"ppt/notesSlides/_rels/{notesFileName}.rels";
            var relationshipsEntry = archive.GetEntry(relationshipsPath);
            if (relationshipsEntry is null)
            {
                continue;
            }

            var relationship = LoadXml(relationshipsEntry)
                .Descendants()
                .FirstOrDefault(element =>
                    element.Name.LocalName == "Relationship" &&
                    element.Attribute("Type")?.Value.EndsWith("/slide", StringComparison.Ordinal) == true);
            var target = relationship?.Attribute("Target")?.Value?.Replace('\\', '/');
            var slideFileName = target is null
                ? null
                : Regex.Match(target, @"(?:^|/)(slide\d+\.xml)$").Groups[1].Value;
            if (string.IsNullOrWhiteSpace(slideFileName))
            {
                continue;
            }

            var slidePath = $"ppt/slides/{slideFileName}";
            var notes = LoadXml(notesEntry);
            var shapes = notes.Descendants().Where(element => element.Name.LocalName == "sp").ToArray();
            var bodyShapes = shapes.Where(shape =>
                shape.Descendants().Any(element =>
                    element.Name.LocalName == "ph" &&
                    string.Equals(element.Attribute("type")?.Value, "body", StringComparison.OrdinalIgnoreCase)))
                .ToArray();
            var selectedShapes = bodyShapes.Length > 0
                ? bodyShapes
                : shapes.Where(shape => !shape.Descendants().Any(element => element.Name.LocalName == "ph")).ToArray();
            var paragraphs = selectedShapes
                .SelectMany(shape => shape.Descendants().Where(element => element.Name.LocalName == "p"))
                .Select(GetParagraphText)
                .Where(text => HasContent(text) && !Regex.IsMatch(text, @"^\d+$"))
                .Distinct(StringComparer.Ordinal)
                .ToArray();

            if (paragraphs.Length > 0)
            {
                notesBySlide[slidePath] = paragraphs;
            }
        }

        return notesBySlide;
    }

    private static XDocument LoadXml(ZipArchiveEntry entry)
    {
        if (entry.Length > MaxExpandedArchiveBytes)
        {
            throw new InvalidDataException("Document section exceeds the processing limit.");
        }

        using var stream = entry.Open();
        return XDocument.Load(stream, LoadOptions.None);
    }

    private static string GetParagraphText(XElement paragraph) =>
        string.Concat(paragraph.Descendants().Where(element =>
                element.Name.LocalName is "t" or "tab" or "br")
            .Select(element => element.Name.LocalName == "tab" ? "\t" :
                element.Name.LocalName == "br" ? "\n" : element.Value))
            .Trim();

    private static string NormalizeLines(string text) =>
        string.Join("\n", text.Replace("\r\n", "\n", StringComparison.Ordinal)
            .Replace('\r', '\n')
            .Split('\n')
            .Select(line => Regex.Replace(line, @"[ \t]+", " ").Trim())
            .Where(line => line.Length > 0));

    private static bool HasContent(string? text) => !string.IsNullOrWhiteSpace(text);

    private static bool StartsWith(byte[] bytes, ReadOnlySpan<byte> prefix) =>
        bytes.AsSpan().StartsWith(prefix);

    private static DocumentExtractionResult Success(
        string text,
        int sections,
        IReadOnlyList<StudyMaterialBlock>? blocks = null) =>
        text.Length <= MaxExtractedTextCharacters
            ? new DocumentExtractionResult(true, text, sections, false, null, blocks)
            : Failure("This file contains too much text to import at once. Split it into smaller files and try again.");

    private static DocumentExtractionResult Failure(string message) =>
        new(false, string.Empty, 0, false, message);

    private sealed class PdfTextLine
    {
        public List<UglyToad.PdfPig.Content.Word> Words { get; } = [];
        public double CenterY => Words.Average(word => (word.BoundingBox.Top + word.BoundingBox.Bottom) / 2);
        public double Height => Words.Average(word => word.BoundingBox.Height);
        public double Left => Words.Min(word => word.BoundingBox.Left);

        public void Add(UglyToad.PdfPig.Content.Word word) => Words.Add(word);

        public static PdfTextLine FromWords(IEnumerable<UglyToad.PdfPig.Content.Word> words)
        {
            var line = new PdfTextLine();
            foreach (var word in words)
            {
                line.Add(word);
            }

            return line;
        }
    }
}
