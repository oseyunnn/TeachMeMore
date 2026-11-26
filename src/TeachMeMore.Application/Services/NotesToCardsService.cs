using System.Text.RegularExpressions;
using TeachMeMore.Application.Interfaces;
using TeachMeMore.Core.DTOs;

namespace TeachMeMore.Application.Services;

/// <summary>
/// Deterministic, grounded parser that converts study notes into Q&amp;A flashcards
/// strictly from the supplied text without inventing unsupported facts.
/// </summary>
public sealed partial class NotesToCardsService : INotesToCardsService
{
    public IReadOnlyList<GeneratedFlashcardDraft> GenerateFromNotes(string rawNotes)
    {
        if (string.IsNullOrWhiteSpace(rawNotes))
        {
            return Array.Empty<GeneratedFlashcardDraft>();
        }

        var lines = rawNotes
            .Replace("\r\n", "\n", StringComparison.Ordinal)
            .Split('\n');

        var drafts = new List<GeneratedFlashcardDraft>();
        var seenQuestions = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        string? currentHeading = null;
        string? pendingQuestion = null;

        for (var i = 0; i < lines.Length; i++)
        {
            var rawLine = lines[i].Trim();
            if (string.IsNullOrWhiteSpace(rawLine))
            {
                continue;
            }

            // 1. Markdown headings provide context for subsequent bullets
            var headingMatch = HeadingRegex().Match(rawLine);
            if (headingMatch.Success)
            {
                currentHeading = headingMatch.Groups[1].Value.Trim();
                pendingQuestion = null;
                continue;
            }

            // 2. Explicit Q: / A: format
            var qMatch = QuestionPrefixRegex().Match(rawLine);
            if (qMatch.Success)
            {
                pendingQuestion = qMatch.Groups[1].Value.Trim();
                continue;
            }

            var aMatch = AnswerPrefixRegex().Match(rawLine);
            if (aMatch.Success && !string.IsNullOrWhiteSpace(pendingQuestion))
            {
                AddDraft(drafts, seenQuestions, pendingQuestion, aMatch.Groups[1].Value.Trim(), $"{pendingQuestion} / {rawLine}");
                pendingQuestion = null;
                continue;
            }

            pendingQuestion = null;

            // Strip leading bullet or numbering
            var cleaned = BulletPrefixRegex().Replace(rawLine, string.Empty).Trim();
            if (string.IsNullOrWhiteSpace(cleaned))
            {
                continue;
            }

            // 3. Term: Definition / Term - Definition / Term — Definition
            var termDefMatch = TermDefinitionRegex().Match(cleaned);
            if (termDefMatch.Success)
            {
                var term = termDefMatch.Groups[1].Value.Trim();
                var definition = termDefMatch.Groups[2].Value.Trim();
                if (!string.IsNullOrWhiteSpace(term) && !string.IsNullOrWhiteSpace(definition) && term.Length <= 120)
                {
                    var question = term.EndsWith('?') ? term : $"What is {term}?";
                    AddDraft(drafts, seenQuestions, question, definition, cleaned);
                    continue;
                }
            }

            // 4. Definitional sentences: "X is defined as Y", "X refers to Y", "X means Y", "X is Y"
            var defSentenceMatch = DefinitionalSentenceRegex().Match(cleaned);
            if (defSentenceMatch.Success)
            {
                var subject = defSentenceMatch.Groups[1].Value.Trim();
                var verb = defSentenceMatch.Groups[2].Value.Trim().ToLowerInvariant();
                var predicate = defSentenceMatch.Groups[3].Value.Trim().TrimEnd('.');

                if (subject.Length is >= 2 and <= 100 && predicate.Length >= 2)
                {
                    var question = verb.StartsWith("are", StringComparison.Ordinal)
                        ? $"What are {subject}?"
                        : $"What is {subject}?";
                    AddDraft(drafts, seenQuestions, question, predicate, cleaned);
                    continue;
                }
            }

            // 5. Bulleted point under a heading
            if (!string.IsNullOrWhiteSpace(currentHeading) && BulletPrefixRegex().IsMatch(rawLine) && cleaned.Length >= 4)
            {
                var question = $"What is a key fact about {currentHeading}?";
                if (seenQuestions.Contains(question))
                {
                    question = $"Name another key fact about {currentHeading} ({drafts.Count + 1}).";
                }

                AddDraft(drafts, seenQuestions, question, cleaned.TrimEnd('.'), cleaned);
            }
        }

        return drafts;
    }

    private static void AddDraft(
        List<GeneratedFlashcardDraft> drafts,
        HashSet<string> seenQuestions,
        string question,
        string answer,
        string sourceExcerpt)
    {
        if (string.IsNullOrWhiteSpace(question) || string.IsNullOrWhiteSpace(answer))
        {
            return;
        }

        if (seenQuestions.Add(question))
        {
            drafts.Add(new GeneratedFlashcardDraft(Guid.NewGuid(), question, answer, sourceExcerpt));
        }
    }

    [GeneratedRegex(@"^#{1,6}\s+(.+)$")]
    private static partial Regex HeadingRegex();

    [GeneratedRegex(@"^(?:Q|Question)\s*[:\-]\s*(.+)$", RegexOptions.IgnoreCase)]
    private static partial Regex QuestionPrefixRegex();

    [GeneratedRegex(@"^(?:A|Answer)\s*[:\-]\s*(.+)$", RegexOptions.IgnoreCase)]
    private static partial Regex AnswerPrefixRegex();

    [GeneratedRegex(@"^(?:[-*•]|\d+[.)])\s+")]
    private static partial Regex BulletPrefixRegex();

    [GeneratedRegex(@"^([^:–—\-]{2,120}?)\s*(?::|—|–|\s-\s)\s*(.+)$")]
    private static partial Regex TermDefinitionRegex();

    [GeneratedRegex(@"^([A-Za-z0-9\s(),\-/]{2,100}?)\s+(is defined as|refers to|means|is|are)\s+(.+)$", RegexOptions.IgnoreCase)]
    private static partial Regex DefinitionalSentenceRegex();
}
