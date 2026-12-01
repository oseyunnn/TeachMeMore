using TeachMeMore.Core.Enums;

namespace TeachMeMore.Core.DTOs;

public sealed record DeckDto(
    Guid Id,
    Guid UserId,
    string Title,
    string? Description,
    int CardCount,
    int DueCount,
    int MasteredCount,
    DateTimeOffset CreatedAt,
    DateTimeOffset UpdatedAt);

public sealed record SaveDeckRequest(
    string Title,
    string? Description);

public sealed record StudyNoteDto(
    Guid Id,
    Guid DeckId,
    string Title,
    string Content,
    DateTimeOffset CreatedAt,
    DateTimeOffset UpdatedAt);

public sealed record SaveStudyNoteRequest(
    string Title,
    string Content);

public sealed record FlashcardDto(
    Guid Id,
    Guid DeckId,
    string Question,
    string Answer,
    CardSource CardSource,
    DateTimeOffset CreatedAt,
    DateTimeOffset UpdatedAt);

public sealed record SaveFlashcardRequest(
    string Question,
    string Answer,
    CardSource CardSource = CardSource.Manual);

public sealed record GeneratedFlashcardDraft(
    Guid TempId,
    string Question,
    string Answer,
    string SourceExcerpt,
    bool IsSelected = true,
    double Confidence = 1);

public sealed record DocumentExtractionResult(
    bool IsSuccessful,
    string Content,
    int SectionCount,
    bool RequiresOcr,
    string? ErrorMessage,
    IReadOnlyList<StudyMaterialBlock>? Blocks = null);

public enum StudyMaterialBlockType
{
    Heading,
    Paragraph,
    ListItem,
    SlideTitle,
    SpeakerNote,
    TableRow
}

public sealed record StudyMaterialBlock(
    StudyMaterialBlockType Type,
    string Text,
    int Level = 0,
    int Page = 0,
    bool IsBold = false,
    double? FontSize = null);

public sealed record AnswerEvaluationResult(
    bool IsCorrect,
    string OriginalSubmitted,
    string NormalizedSubmitted,
    string ExpectedAnswer,
    string NormalizedExpected,
    IReadOnlyList<DiffSegment> CharacterDiff,
    IReadOnlyList<DiffSegment> WordDiff);

public enum DiffOperation
{
    Equal,
    Missing,
    Added,
    Replaced
}

public sealed record DiffSegment(
    DiffOperation Operation,
    string SubmittedText,
    string ExpectedText);

public sealed record StudyCardItem(
    FlashcardDto Flashcard,
    string DeckTitle,
    Entities.CardReviewState? ReviewState);

public sealed record ForgettingAlertItem(
    Guid FlashcardId,
    Guid DeckId,
    string DeckTitle,
    string Question,
    string Answer,
    string AlertCategory,
    DateTimeOffset? NextReviewAt,
    int FailedReviews,
    int SuccessfulReviews,
    LearningStatus LearningStatus);

public sealed record MistakeRecordDto(
    Guid Id,
    Guid FlashcardId,
    Guid DeckId,
    string DeckTitle,
    string Question,
    string LastSubmittedAnswer,
    string ExpectedAnswer,
    int OccurrenceCount,
    DateTimeOffset LastOccurredAt,
    DateTimeOffset? ResolvedAt);

public sealed record AccuracyTrendPoint(
    string Date,
    double Accuracy,
    int ReviewedCount);

public sealed record DeckProgressSummary(
    Guid DeckId,
    string Title,
    int TotalCards,
    int MasteredCards,
    int LearningCards,
    int DueCards,
    double MasteryPercentage);

public sealed record RecentSessionSummary(
    Guid Id,
    string DeckTitle,
    DateTimeOffset StartedAt,
    DateTimeOffset? CompletedAt,
    int TotalCards,
    int CorrectAnswers,
    int IncorrectAnswers,
    ReviewSessionStatus Status);

public sealed record DashboardAnalyticsDto(
    int TotalCards,
    int CardsLearned,
    int CardsBeingLearned,
    int CardsDue,
    int DailyStreak,
    double OverallAccuracy,
    int TotalAttempts,
    IReadOnlyList<AccuracyTrendPoint> AccuracyOverTime,
    IReadOnlyList<DeckProgressSummary> DeckProgress,
    IReadOnlyList<RecentSessionSummary> RecentSessions,
    IReadOnlyList<MistakeRecordDto> FrequentlyMissedCards);

public sealed record DeckExportDocument(
    string SchemaVersion,
    DateTimeOffset ExportedAt,
    DeckExportPayload Deck);

public sealed record DeckExportPayload(
    string Title,
    string? Description,
    IReadOnlyList<FlashcardExportItem> Flashcards);

public sealed record FlashcardExportItem(
    string Question,
    string Answer,
    string CardSource);
