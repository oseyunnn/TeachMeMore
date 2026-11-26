using System.Text.RegularExpressions;
using TeachMeMore.Application.Interfaces;
using TeachMeMore.Core.DTOs;

namespace TeachMeMore.Application.AnswerEvaluation;

public sealed partial class StrictAnswerEvaluator : IAnswerEvaluator
{
    private readonly IMistakeHighlighter _highlighter;

    public StrictAnswerEvaluator(IMistakeHighlighter highlighter)
    {
        _highlighter = highlighter;
    }

    public AnswerEvaluationResult Evaluate(string? submittedAnswer, string expectedAnswer)
    {
        var originalSubmitted = submittedAnswer ?? string.Empty;
        var expected = expectedAnswer ?? string.Empty;

        var normalizedSubmitted = Normalize(originalSubmitted);
        var normalizedExpected = Normalize(expected);

        var isCorrect = !string.IsNullOrEmpty(normalizedExpected) &&
                        string.Equals(normalizedSubmitted, normalizedExpected, StringComparison.Ordinal);

        var charDiff = isCorrect
            ? Array.Empty<DiffSegment>()
            : _highlighter.DiffCharacters(originalSubmitted.Trim(), expected.Trim());

        var wordDiff = isCorrect
            ? Array.Empty<DiffSegment>()
            : _highlighter.DiffWords(originalSubmitted.Trim(), expected.Trim());

        return new AnswerEvaluationResult(
            isCorrect,
            originalSubmitted,
            normalizedSubmitted,
            expected,
            normalizedExpected,
            charDiff,
            wordDiff);
    }

    public string Normalize(string? input)
    {
        if (string.IsNullOrWhiteSpace(input))
        {
            return string.Empty;
        }

        var trimmed = input.Trim();
        var collapsedWhitespace = MultiWhitespaceRegex().Replace(trimmed, " ");
        return collapsedWhitespace.ToLowerInvariant();
    }

    [GeneratedRegex(@"\s+")]
    private static partial Regex MultiWhitespaceRegex();
}
