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

        var trimmed = TrailingPunctuationRegex().Replace(input.Trim(), string.Empty);
        trimmed = ListSeparatorRegex().Replace(trimmed, " and ");
        var collapsedWhitespace = MultiWhitespaceRegex().Replace(trimmed, " ");
        return collapsedWhitespace.ToLowerInvariant();
    }

    private static bool IsCloseEnough(string submitted, string expected)
    {
        var normalizedSubmitted = NormalizeForComparison(submitted);
        var normalizedExpected = NormalizeForComparison(expected);
        var submittedShortWords = GetWords(normalizedSubmitted);
        var expectedShortWords = GetWords(normalizedExpected);
        if (submittedShortWords.Length > 0 && submittedShortWords.Length <= 5 &&
            submittedShortWords.Length == expectedShortWords.Length)
        {
            var typoCount = 0;
            var onlyHasWordTypo = true;
            for (var i = 0; i < submittedShortWords.Length; i++)
            {
                if (string.Equals(submittedShortWords[i], expectedShortWords[i], StringComparison.Ordinal))
                {
                    continue;
                }

                if (++typoCount > 1 ||
                    submittedShortWords[i].Length < 6 ||
                    expectedShortWords[i].Length < 6 ||
                    !HasAtMostOneCharacterDifference(submittedShortWords[i], expectedShortWords[i]))
                {
                    onlyHasWordTypo = false;
                    break;
                }
            }

            if (onlyHasWordTypo && typoCount == 1)
            {
                return true;
            }
        }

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

    private static string NormalizeForComparison(string text)
    {
        var trimmed = TrailingPunctuationRegex().Replace(text.Trim(), string.Empty);
        trimmed = ListSeparatorRegex().Replace(trimmed, " and ");
        return MultiWhitespaceRegex().Replace(trimmed, " ").ToLowerInvariant();
    }

    private static bool HasAtMostOneCharacterDifference(string first, string second)
    {
        if (Math.Abs(first.Length - second.Length) > 1)
        {
            return false;
        }

        var firstIndex = 0;
        var secondIndex = 0;
        var differences = 0;

        while (firstIndex < first.Length && secondIndex < second.Length)
        {
            if (first[firstIndex] == second[secondIndex])
            {
                firstIndex++;
                secondIndex++;
                continue;
            }

            if (++differences > 1)
            {
                return false;
            }

            if (first.Length > second.Length)
            {
                firstIndex++;
            }
            else if (second.Length > first.Length)
            {
                secondIndex++;
            }
            else
            {
                firstIndex++;
                secondIndex++;
            }
        }

        return differences + (firstIndex < first.Length || secondIndex < second.Length ? 1 : 0) <= 1;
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

    [GeneratedRegex(@"[\p{P}\p{S}]+$")]
    private static partial Regex TrailingPunctuationRegex();

    [GeneratedRegex(@"\s*,\s*")]
    private static partial Regex ListSeparatorRegex();
}
