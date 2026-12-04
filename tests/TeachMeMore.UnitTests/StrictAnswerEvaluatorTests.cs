using TeachMeMore.Application.AnswerEvaluation;

namespace TeachMeMore.UnitTests;

public sealed class StrictAnswerEvaluatorTests
{
    private readonly StrictAnswerEvaluator _evaluator = new(new MistakeHighlighter());

    [Theory]
    [InlineData("Photosynthesis", "Photosynthesis", true)]
    [InlineData("photosynthesis", "Photosynthesis", true)]
    [InlineData("  photosynthesis  ", "Photosynthesis", true)]
    [InlineData("cellular   respiration", "Cellular Respiration", true)]
    [InlineData("Photosyntesissx", "Photosynthesis", false)]
    [InlineData("Photosyntesis", "Photosynthesis", true)]
    [InlineData("ATP.", "ATP", true)]
    [InlineData("mitochondria, chloroplasts", "mitochondria and chloroplasts", true)]
    [InlineData("mitochondriaa", "mitochondria", true)]
    [InlineData("plant", "plans", false)]
    [InlineData("Photo synthesis", "Photosynthesis", false)]
    [InlineData("Photosynthesis process", "Photosynthesis", false)]
    [InlineData("Plant energy", "Photosynthesis", false)]
    [InlineData("", "Photosynthesis", false)]
    public void Evaluate_RespectsStrictRules(string submitted, string expected, bool shouldBeCorrect)
    {
        var result = _evaluator.Evaluate(submitted, expected);

        Assert.Equal(shouldBeCorrect, result.IsCorrect);
        Assert.Equal(submitted, result.OriginalSubmitted);
        Assert.Equal(expected, result.ExpectedAnswer);
    }

    [Theory]
    [InlineData(
        "Means working with something we know how to use without knowing how it works internally",
        "working with something we know how to use without knowing how it works internally",
        true)]
    [InlineData(
        "Working with something we know, how to use without knowing how it works internally.",
        "working with something we know how to use without knowing how it works internally",
        true)]
    [InlineData(
        "working with something we know",
        "working with something we know how to use without knowing how it works internally",
        false)]
    public void Evaluate_AcceptsMinorDifferencesInLongAnswers(
        string submitted,
        string expected,
        bool shouldBeCorrect)
    {
        var result = _evaluator.Evaluate(submitted, expected);

        Assert.Equal(shouldBeCorrect, result.IsCorrect);
    }

    [Fact]
    public void Evaluate_IncorrectAnswer_PopulatesCharacterAndWordDiffs()
    {
        var result = _evaluator.Evaluate("Photosynthesis process", "Photosynthesis");

        Assert.False(result.IsCorrect);
        Assert.NotEmpty(result.CharacterDiff);
        Assert.Contains(result.CharacterDiff, d => d.Operation != TeachMeMore.Core.DTOs.DiffOperation.Equal);
    }
}
