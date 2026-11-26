namespace TeachMeMore.Core.Entities;

public sealed class Profile
{
    public Guid Id { get; set; }
    public string? FullName { get; set; }
    public string? AvatarUrl { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }
}

public sealed class Deck
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }
}

public sealed class Flashcard
{
    public Guid Id { get; set; }
    public Guid DeckId { get; set; }
    public string Question { get; set; } = string.Empty;
    public string Answer { get; set; } = string.Empty;
    public Enums.CardSource CardSource { get; set; } = Enums.CardSource.Manual;
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }
}

public sealed class CardReviewState
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public Guid FlashcardId { get; set; }
    public Enums.LearningStatus LearningStatus { get; set; } = Enums.LearningStatus.New;
    public int IntervalDays { get; set; }
    public decimal EaseFactor { get; set; } = 2.50m;
    public int Repetitions { get; set; }
    public DateTimeOffset NextReviewAt { get; set; }
    public DateTimeOffset? LastReviewedAt { get; set; }
    public int SuccessfulReviews { get; set; }
    public int FailedReviews { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }
}

public sealed class ReviewSession
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public Guid? DeckId { get; set; }
    public DateTimeOffset StartedAt { get; set; }
    public DateTimeOffset? CompletedAt { get; set; }
    public int TotalCards { get; set; }
    public int CorrectAnswers { get; set; }
    public int IncorrectAnswers { get; set; }
    public Enums.ReviewSessionStatus SessionStatus { get; set; } = Enums.ReviewSessionStatus.InProgress;
}

public sealed class ReviewAttempt
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public Guid FlashcardId { get; set; }
    public Guid? SessionId { get; set; }
    public string SubmittedAnswer { get; set; } = string.Empty;
    public string ExpectedAnswer { get; set; } = string.Empty;
    public bool IsCorrect { get; set; }
    public DateTimeOffset ReviewedAt { get; set; }
}

public sealed class MistakeRecord
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public Guid FlashcardId { get; set; }
    public string LastSubmittedAnswer { get; set; } = string.Empty;
    public string ExpectedAnswer { get; set; } = string.Empty;
    public int OccurrenceCount { get; set; } = 1;
    public DateTimeOffset LastOccurredAt { get; set; }
    public DateTimeOffset? ResolvedAt { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }
}
