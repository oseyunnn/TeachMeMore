using TeachMeMore.Application.Scheduling;
using TeachMeMore.Core.Enums;

namespace TeachMeMore.UnitTests;

public sealed class Sm2SpacedRepetitionSchedulerTests
{
    private readonly Sm2SpacedRepetitionScheduler _scheduler = new();

    [Fact]
    public void ScheduleNext_ConsecutiveCorrectReviews_IncreasesIntervalsAndMastery()
    {
        var userId = Guid.NewGuid();
        var cardId = Guid.NewGuid();
        var t0 = new DateTimeOffset(2026, 11, 26, 12, 0, 0, TimeSpan.Zero);

        var s1 = _scheduler.ScheduleNext(null, userId, cardId, isCorrect: true, t0);
        Assert.Equal(1, s1.IntervalDays);
        Assert.Equal(1, s1.Repetitions);
        Assert.Equal(LearningStatus.Learning, s1.LearningStatus);

        var s2 = _scheduler.ScheduleNext(s1, userId, cardId, isCorrect: true, t0.AddDays(1));
        Assert.Equal(6, s2.IntervalDays);
        Assert.Equal(2, s2.Repetitions);
        Assert.Equal(LearningStatus.Review, s2.LearningStatus);

        var s3 = _scheduler.ScheduleNext(s2, userId, cardId, isCorrect: true, t0.AddDays(7));
        Assert.True(s3.IntervalDays > 6);
        Assert.Equal(3, s3.Repetitions);

        var s4 = _scheduler.ScheduleNext(s3, userId, cardId, isCorrect: true, t0.AddDays(23));
        Assert.True(s4.IntervalDays >= 21);
        Assert.Equal(LearningStatus.Mastered, s4.LearningStatus);
    }

    [Fact]
    public void ScheduleNext_IncorrectReview_ResetsRepetitionsAndSchedulesSooner()
    {
        var userId = Guid.NewGuid();
        var cardId = Guid.NewGuid();
        var t0 = new DateTimeOffset(2026, 11, 26, 12, 0, 0, TimeSpan.Zero);

        var s1 = _scheduler.ScheduleNext(null, userId, cardId, isCorrect: true, t0);
        var s2 = _scheduler.ScheduleNext(s1, userId, cardId, isCorrect: true, t0.AddDays(1));
        var failed = _scheduler.ScheduleNext(s2, userId, cardId, isCorrect: false, t0.AddDays(7));

        Assert.Equal(0, failed.Repetitions);
        Assert.Equal(0, failed.IntervalDays);
        Assert.Equal(LearningStatus.Relearning, failed.LearningStatus);
        Assert.Equal(1, failed.FailedReviews);
        Assert.True(failed.NextReviewAt < t0.AddDays(7).AddHours(1));
    }

    [Fact]
    public void ScheduleHard_RecordsRecallWithLowerEaseAndShorterInterval()
    {
        var userId = Guid.NewGuid();
        var cardId = Guid.NewGuid();
        var t0 = new DateTimeOffset(2026, 11, 26, 12, 0, 0, TimeSpan.Zero);
        var prior = _scheduler.ScheduleNext(null, userId, cardId, isCorrect: true, t0);

        var hard = _scheduler.ScheduleHard(prior, userId, cardId, t0.AddDays(1));

        Assert.Equal(2, hard.SuccessfulReviews);
        Assert.Equal(0, hard.FailedReviews);
        Assert.Equal(3, hard.IntervalDays);
        Assert.Equal(2.45m, hard.EaseFactor);
        Assert.Equal(t0.AddDays(4), hard.NextReviewAt);
    }
}
