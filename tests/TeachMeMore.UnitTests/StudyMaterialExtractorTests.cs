using System.IO.Compression;
using System.Text;
using TeachMeMore.Infrastructure.Documents;

namespace TeachMeMore.UnitTests;

public sealed class StudyMaterialExtractorTests
{
    private readonly StudyMaterialExtractor _extractor = new();

    [Fact]
    public async Task ExtractAsync_ReadsPlainTextAndNormalizesBlankLines()
    {
        await using var stream = new MemoryStream(Encoding.UTF8.GetBytes("  Biology  \r\n\r\nPhotosynthesis\r\n"));

        var result = await _extractor.ExtractAsync("class-notes.txt", stream);

        Assert.True(result.IsSuccessful);
        Assert.Equal("Biology\nPhotosynthesis", result.Content);
        Assert.Equal(2, result.SectionCount);
    }

    [Fact]
    public async Task ExtractAsync_RejectsUnsupportedAndMisnamedDocuments()
    {
        await using var legacyStream = new MemoryStream(Encoding.UTF8.GetBytes("content"));
        var legacy = await _extractor.ExtractAsync("slides.ppt", legacyStream);

        await using var invalidPdfStream = new MemoryStream(Encoding.UTF8.GetBytes("not a pdf"));
        var invalidPdf = await _extractor.ExtractAsync("notes.pdf", invalidPdfStream);

        await using var jsonStream = new MemoryStream(Encoding.UTF8.GetBytes("{\"cards\":[]}"));
        var json = await _extractor.ExtractAsync("deck.json", jsonStream);

        Assert.False(legacy.IsSuccessful);
        Assert.Contains("saved as", legacy.ErrorMessage);
        Assert.False(invalidPdf.IsSuccessful);
        Assert.Contains("valid PDF", invalidPdf.ErrorMessage);
        Assert.False(json.IsSuccessful);
        Assert.Contains("Choose a PDF", json.ErrorMessage);
    }

    [Fact]
    public async Task ExtractAsync_ExtractsPdfPageText()
    {
        await using var stream = new MemoryStream(CreateTextPdf());

        var result = await _extractor.ExtractAsync("lecture.pdf", stream);

        Assert.True(result.IsSuccessful, result.ErrorMessage);
        Assert.Contains("Extracted PDF text", result.Content);
        Assert.Equal(1, result.SectionCount);
    }

    [Fact]
    public async Task ExtractAsync_ReordersTwoColumnPdfTextIntoReadingOrder()
    {
        var content = """
            BT /F1 14 Tf 170 100 Td (Right column first) Tj ET
            BT /F1 14 Tf 30 100 Td (Left column first) Tj ET
            BT /F1 14 Tf 170 80 Td (Right column second) Tj ET
            BT /F1 14 Tf 30 80 Td (Left column second) Tj ET
            """;
        await using var stream = new MemoryStream(CreateTextPdf(content));

        var result = await _extractor.ExtractAsync("two-columns.pdf", stream);

        Assert.True(result.IsSuccessful, result.ErrorMessage);
        Assert.True(result.Content.IndexOf("Left column first", StringComparison.Ordinal) <
                    result.Content.IndexOf("Right column first", StringComparison.Ordinal));
        Assert.True(result.Content.IndexOf("Left column second", StringComparison.Ordinal) <
                    result.Content.IndexOf("Right column second", StringComparison.Ordinal));
    }

    [Fact]
    public async Task ExtractAsync_IdentifiesPdfWithoutSelectableText()
    {
        await using var stream = new MemoryStream(CreateTextPdf("q 40 100 m 120 100 l S Q"));

        var result = await _extractor.ExtractAsync("scanned-notes.pdf", stream);

        Assert.False(result.IsSuccessful);
        Assert.True(result.RequiresOcr);
        Assert.Contains("OCR", result.ErrorMessage);
    }

    [Fact]
    public async Task ExtractAsync_ReportsCorruptedPdfWithoutThrowing()
    {
        await using var stream = new MemoryStream(Encoding.ASCII.GetBytes("%PDF-1.4\nnot a valid document"));

        var result = await _extractor.ExtractAsync("broken.pdf", stream);

        Assert.False(result.IsSuccessful);
        Assert.NotNull(result.ErrorMessage);
    }

    [Fact]
    public async Task ExtractAsync_PreservesWordHeadingsAndPresentationSlideGroups()
    {
        await using var docx = CreateArchive(
            ("word/document.xml", """
                <w:document xmlns:w="urn:word"><w:body>
                  <w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>Cell biology</w:t></w:r></w:p>
                  <w:p><w:r><w:t>Cells are the basic unit of life.</w:t></w:r></w:p>
                </w:body></w:document>
                """));
        var wordResult = await _extractor.ExtractAsync("chapter.docx", docx);

        await using var pptx = CreateArchive(
            ("ppt/presentation.xml", """
                <p:presentation xmlns:p="urn:presentation" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
                  <p:sldIdLst><p:sldId id="256" r:id="rId2"/><p:sldId id="257" r:id="rId1"/></p:sldIdLst>
                </p:presentation>
                """),
            ("ppt/_rels/presentation.xml.rels", """
                <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
                  <Relationship Id="rId1" Type="slide" Target="slides/slide1.xml"/>
                  <Relationship Id="rId2" Type="slide" Target="slides/slide2.xml"/>
                </Relationships>
                """),
            ("ppt/notesSlides/notesSlide1.xml", """
                <p:notes xmlns:p="urn:presentation" xmlns:a="urn:drawing">
                  <p:sp><p:nvSpPr><p:nvPr><p:ph type="body"/></p:nvPr></p:nvSpPr>
                    <p:txBody><a:p><a:r><a:t>Presenter-only note</a:t></a:r></a:p></p:txBody></p:sp>
                </p:notes>
                """),
            ("ppt/notesSlides/_rels/notesSlide1.xml.rels", """
                <Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
                  <Relationship Id="rId1" Type="notesMaster" Target="../notesMasters/notesMaster1.xml"/>
                  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="../slides/slide1.xml"/>
                </Relationships>
                """),
            ("ppt/slides/slide2.xml", """
                <p:sld xmlns:p="urn:presentation" xmlns:a="urn:drawing">
                  <p:sp><p:nvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr>
                    <p:txBody><a:p><a:r><a:t>Second topic</a:t></a:r></a:p></p:txBody></p:sp>
                  <p:sp><p:txBody><a:p><a:r><a:t>Second slide detail</a:t></a:r></a:p></p:txBody></p:sp>
                </p:sld>
                """),
            ("ppt/slides/slide3.xml", """
                <p:sld xmlns:p="urn:presentation" xmlns:a="urn:drawing">
                  <p:sp><p:nvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr>
                    <p:txBody><a:p><a:r><a:t>First topic</a:t></a:r></a:p></p:txBody></p:sp>
                </p:sld>
                """),
            ("ppt/slides/slide1.xml", """
                <p:sld xmlns:p="urn:presentation" xmlns:a="urn:drawing">
                  <p:sp><p:nvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr>
                    <p:txBody><a:p><a:r><a:t>First topic</a:t></a:r></a:p></p:txBody></p:sp>
                </p:sld>
                """));
        var presentationResult = await _extractor.ExtractAsync("lecture.pptx", pptx);

        Assert.True(wordResult.IsSuccessful, wordResult.ErrorMessage);
        Assert.Contains("## Cell biology", wordResult.Content);
        Assert.True(presentationResult.IsSuccessful, presentationResult.ErrorMessage);
        Assert.True(presentationResult.Content.IndexOf("Slide 2", StringComparison.Ordinal) <
                    presentationResult.Content.IndexOf("Slide 1", StringComparison.Ordinal));
        Assert.Contains("Second slide detail", presentationResult.Content);
        Assert.Contains("### Speaker notes", presentationResult.Content);
        Assert.Contains("Presenter-only note", presentationResult.Content);
        Assert.Equal(2, presentationResult.SectionCount);
        Assert.NotEmpty(presentationResult.Blocks!);
        Assert.Contains(presentationResult.Blocks!, block => block.Type == TeachMeMore.Core.DTOs.StudyMaterialBlockType.SlideTitle);
        Assert.Contains(presentationResult.Blocks!, block => block.Type == TeachMeMore.Core.DTOs.StudyMaterialBlockType.SpeakerNote);
    }

    private static MemoryStream CreateArchive(params (string Name, string Content)[] entries)
    {
        var stream = new MemoryStream();
        using (var archive = new ZipArchive(stream, ZipArchiveMode.Create, leaveOpen: true))
        {
            foreach (var (name, content) in entries)
            {
                var entry = archive.CreateEntry(name);
                using var writer = new StreamWriter(entry.Open(), new UTF8Encoding(false));
                writer.Write(content);
            }
        }

        stream.Position = 0;
        return stream;
    }

    private static byte[] CreateTextPdf(string? content = null)
    {
        var objects = new[]
        {
            "<< /Type /Catalog /Pages 2 0 R >>",
            "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
            "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 144] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
            "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
            null
        };
        content ??= "BT /F1 14 Tf 40 100 Td (Extracted PDF text) Tj ET";
        objects[4] = $"<< /Length {Encoding.ASCII.GetByteCount(content)} >>\nstream\n{content}\nendstream";

        var builder = new StringBuilder("%PDF-1.4\n");
        var offsets = new List<int> { 0 };
        for (var index = 0; index < objects.Length; index++)
        {
            offsets.Add(Encoding.ASCII.GetByteCount(builder.ToString()));
            builder.Append($"{index + 1} 0 obj\n{objects[index]}\nendobj\n");
        }

        var xrefOffset = Encoding.ASCII.GetByteCount(builder.ToString());
        builder.Append($"xref\n0 {objects.Length + 1}\n0000000000 65535 f \n");
        foreach (var offset in offsets.Skip(1))
        {
            builder.Append($"{offset:D10} 00000 n \n");
        }

        builder.Append($"trailer\n<< /Size {objects.Length + 1} /Root 1 0 R >>\nstartxref\n{xrefOffset}\n%%EOF");
        return Encoding.ASCII.GetBytes(builder.ToString());
    }
}
