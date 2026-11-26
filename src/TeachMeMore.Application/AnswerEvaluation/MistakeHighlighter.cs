using TeachMeMore.Application.Interfaces;
using TeachMeMore.Core.DTOs;

namespace TeachMeMore.Application.AnswerEvaluation;

public sealed class MistakeHighlighter : IMistakeHighlighter
{
    public IReadOnlyList<DiffSegment> DiffCharacters(string submitted, string expected)
    {
        var a = (submitted ?? string.Empty).Select(c => c.ToString()).ToArray();
        var b = (expected ?? string.Empty).Select(c => c.ToString()).ToArray();
        return ComputeDiff(a, b, joinWithSpace: false);
    }

    public IReadOnlyList<DiffSegment> DiffWords(string submitted, string expected)
    {
        var a = TokenizeWords(submitted ?? string.Empty);
        var b = TokenizeWords(expected ?? string.Empty);
        return ComputeDiff(a, b, joinWithSpace: true);
    }

    private static string[] TokenizeWords(string text) =>
        text.Split([' ', '\t', '\r', '\n'], StringSplitOptions.RemoveEmptyEntries);

    private static IReadOnlyList<DiffSegment> ComputeDiff(string[] submittedTokens, string[] expectedTokens, bool joinWithSpace)
    {
        var n = submittedTokens.Length;
        var m = expectedTokens.Length;
        var lcs = new int[n + 1, m + 1];

        for (var i = n - 1; i >= 0; i--)
        {
            for (var j = m - 1; j >= 0; j--)
            {
                lcs[i, j] = string.Equals(submittedTokens[i], expectedTokens[j], StringComparison.Ordinal)
                    ? lcs[i + 1, j + 1] + 1
                    : Math.Max(lcs[i + 1, j], lcs[i, j + 1]);
            }
        }

        var raw = new List<DiffSegment>();
        int x = 0, y = 0;

        while (x < n && y < m)
        {
            if (string.Equals(submittedTokens[x], expectedTokens[y], StringComparison.Ordinal))
            {
                raw.Add(new DiffSegment(DiffOperation.Equal, submittedTokens[x], expectedTokens[y]));
                x++;
                y++;
            }
            else if (lcs[x + 1, y] >= lcs[x, y + 1])
            {
                raw.Add(new DiffSegment(DiffOperation.Added, submittedTokens[x], string.Empty));
                x++;
            }
            else
            {
                raw.Add(new DiffSegment(DiffOperation.Missing, string.Empty, expectedTokens[y]));
                y++;
            }
        }

        while (x < n)
        {
            raw.Add(new DiffSegment(DiffOperation.Added, submittedTokens[x], string.Empty));
            x++;
        }

        while (y < m)
        {
            raw.Add(new DiffSegment(DiffOperation.Missing, string.Empty, expectedTokens[y]));
            y++;
        }

        // Merge adjacent Added + Missing into Replaced, and coalesce adjacent Equal segments.
        var merged = new List<DiffSegment>();
        var sep = joinWithSpace ? " " : string.Empty;

        for (var i = 0; i < raw.Count; i++)
        {
            var current = raw[i];
            if (current.Operation == DiffOperation.Added &&
                i + 1 < raw.Count &&
                raw[i + 1].Operation == DiffOperation.Missing)
            {
                merged.Add(new DiffSegment(DiffOperation.Replaced, current.SubmittedText, raw[i + 1].ExpectedText));
                i++;
                continue;
            }

            if (merged.Count > 0 && merged[^1].Operation == current.Operation)
            {
                var prev = merged[^1];
                var sub = Combine(prev.SubmittedText, current.SubmittedText, sep);
                var exp = Combine(prev.ExpectedText, current.ExpectedText, sep);
                merged[^1] = new DiffSegment(current.Operation, sub, exp);
            }
            else
            {
                merged.Add(current);
            }
        }

        return merged;
    }

    private static string Combine(string a, string b, string sep)
    {
        if (string.IsNullOrEmpty(a)) return b;
        if (string.IsNullOrEmpty(b)) return a;
        return a + sep + b;
    }
}
