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
                        (string.Equals(normalizedSubmitted, normalizedExpected, StringComparison.Ordinal) ||
                         IsCloseEnough(originalSubmitted, expected));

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

    private static bool IsCloseEnough(string submitted, string expected)
    {
        var submittedWords = GetWords(submitted);
        var expectedWords = GetWords(expected);
        if (submittedWords.Length < 6 ||
            expectedWords.Length < 6 ||
            submittedWords.Length > 300 ||
            expectedWords.Length > 300)
        {
            return false;
        }

        var distance = GetWordEditDistance(submittedWords, expectedWords);
        var similarity = 1 - (double)distance / Math.Max(submittedWords.Length, expectedWords.Length);
        return similarity >= 0.88;
    }

    private static string[] GetWords(string text) =>
        Regex.Matches(text.ToLowerInvariant(), @"[\p{L}\p{N}]+")
            .Cast<Match>()
            .Select(match => match.Value)
            .ToArray();

    private static int GetWordEditDistance(IReadOnlyList<string> first, IReadOnlyList<string> second)
    {
        var distances = new int[first.Count + 1, second.Count + 1];
        for (var i = 0; i <= first.Count; i++)
        {
            distances[i, 0] = i;
        }

        for (var j = 0; j <= second.Count; j++)
        {
            distances[0, j] = j;
        }

        for (var i = 1; i <= first.Count; i++)
        {
            for (var j = 1; j <= second.Count; j++)
            {
                var substitutionCost = string.Equals(first[i - 1], second[j - 1], StringComparison.Ordinal) ? 0 : 1;
                distances[i, j] = Math.Min(
                    Math.Min(distances[i - 1, j] + 1, distances[i, j - 1] + 1),
                    distances[i - 1, j - 1] + substitutionCost);
            }
        }

        return distances[first.Count, second.Count];
    }

    [GeneratedRegex(@"\s+")]
    private static partial Regex MultiWhitespaceRegex();
}
