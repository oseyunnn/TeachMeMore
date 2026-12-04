using TeachMeMore.Application.Interfaces;
using TeachMeMore.Core.Entities;
using TeachMeMore.Core.Enums;

namespace TeachMeMore.Application.Scheduling;

/// <summary>
/// Simplified SM-2 spaced repetition scheduler.
/// </summary>
public sealed class Sm2SpacedRepetitionScheduler : ISpacedRepetitionScheduler
{
    private const decimal MinEaseFactor = 1.30m;
    private const decimal DefaultEaseFactor = 2.50m;

    public CardReviewState ScheduleNext(
        CardReviewState? currentState,
        Guid userId,
        Guid flashcardId,
        bool isCorrect,
        DateTimeOffset reviewedAt)
    {
        var state = currentState is null
            ? new CardReviewState
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                FlashcardId = flashcardId,
                EaseFactor = DefaultEaseFactor,
                IntervalDays = 0,
                Repetitions = 0,
                LearningStatus = LearningStatus.New
            }
            : new CardReviewState
            {
                Id = currentState.Id,
                UserId = currentState.UserId,
                FlashcardId = currentState.FlashcardId,
                EaseFactor = currentState.EaseFactor < MinEaseFactor ? MinEaseFactor : currentState.EaseFactor,
                IntervalDays = currentState.IntervalDays,
                Repetitions = currentState.Repetitions,
                LearningStatus = currentState.LearningStatus,
                SuccessfulReviews = currentState.SuccessfulReviews,
                FailedReviews = currentState.FailedReviews
            };

        if (isCorrect)
        {
            state.SuccessfulReviews++;

            if (state.Repetitions == 0)
            {
                state.IntervalDays = 1;
                state.LearningStatus = LearningStatus.Learning;
            }
            else if (state.Repetitions == 1)
            {
                state.IntervalDays = 6;
                state.LearningStatus = LearningStatus.Review;
            }
            else
            {
                state.IntervalDays = Math.Max(1, (int)Math.Round(state.IntervalDays * state.EaseFactor, MidpointRounding.AwayFromZero));
                state.LearningStatus = state.IntervalDays >= 21 ? LearningStatus.Mastered : LearningStatus.Review;
            }

            state.Repetitions++;
            // Slight ease increase on clean recall, capped by standard SM-2 bounds.
            state.EaseFactor = Math.Max(MinEaseFactor, Math.Round(state.EaseFactor + 0.05m, 2));
            state.NextReviewAt = reviewedAt.AddDays(state.IntervalDays);
        }
        else
        {
            state.FailedReviews++;
            state.Repetitions = 0;
            state.IntervalDays = 0;
            state.LearningStatus = LearningStatus.Relearning;
            state.EaseFactor = Math.Max(MinEaseFactor, Math.Round(state.EaseFactor - 0.20m, 2));
            // Return sooner for failed cards.
            state.NextReviewAt = reviewedAt.AddMinutes(15);
        }

        state.LastReviewedAt = reviewedAt;
        state.UpdatedAt = reviewedAt;

        return state;
    }

    public CardReviewState ScheduleHard(
        CardReviewState? currentState,
        Guid userId,
        Guid flashcardId,
        DateTimeOffset reviewedAt)
    {
        var state = ScheduleNext(currentState, userId, flashcardId, isCorrect: true, reviewedAt);
        state.EaseFactor = Math.Max(MinEaseFactor, Math.Round(state.EaseFactor - 0.15m, 2));
        state.IntervalDays = currentState?.Repetitions switch
        {
            null or 0 => 1,
            1 => 3,
            _ => Math.Max(1, (int)Math.Round(currentState.IntervalDays * 1.2m, MidpointRounding.AwayFromZero))
        };
        state.LearningStatus = state.IntervalDays >= 21 ? LearningStatus.Mastered : state.LearningStatus;
        state.NextReviewAt = reviewedAt.AddDays(state.IntervalDays);
        return state;
    }
}
