using TeachMeMore.Core.DTOs;
using TeachMeMore.Core.Entities;

namespace TeachMeMore.Core.Interfaces;

public interface IDeckRepository
{
    Task<IReadOnlyList<DeckDto>> GetDecksAsync(Guid userId, string accessToken, CancellationToken cancellationToken = default);
    Task<DeckDto?> GetDeckAsync(Guid deckId, string accessToken, CancellationToken cancellationToken = default);
    Task<DeckDto?> CreateDeckAsync(Guid userId, SaveDeckRequest request, string accessToken, CancellationToken cancellationToken = default);
    Task<DeckDto?> UpdateDeckAsync(Guid deckId, SaveDeckRequest request, string accessToken, CancellationToken cancellationToken = default);
    Task<bool> DeleteDeckAsync(Guid deckId, string accessToken, CancellationToken cancellationToken = default);
}

public interface IFlashcardRepository
{
    Task<IReadOnlyList<FlashcardDto>> GetByDeckAsync(Guid deckId, string accessToken, CancellationToken cancellationToken = default);
    Task<FlashcardDto?> CreateAsync(Guid deckId, SaveFlashcardRequest request, string accessToken, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<FlashcardDto>> CreateBatchAsync(Guid deckId, IEnumerable<SaveFlashcardRequest> requests, string accessToken, CancellationToken cancellationToken = default);
    Task<FlashcardDto?> UpdateAsync(Guid flashcardId, SaveFlashcardRequest request, string accessToken, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(Guid flashcardId, string accessToken, CancellationToken cancellationToken = default);
}

public interface IStudyNoteRepository
{
    Task<IReadOnlyList<StudyNoteDto>> GetByDeckAsync(Guid deckId, string accessToken, CancellationToken cancellationToken = default);
    Task<StudyNoteDto?> CreateAsync(Guid userId, Guid deckId, SaveStudyNoteRequest request, string accessToken, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(Guid noteId, string accessToken, CancellationToken cancellationToken = default);
}

public interface IStudyRepository
{
    Task<IReadOnlyList<StudyCardItem>> GetDueCardsAsync(Guid userId, Guid? deckId, string accessToken, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<StudyCardItem>> GetMistakePracticeCardsAsync(Guid userId, string accessToken, CancellationToken cancellationToken = default);
    Task<ReviewSession?> StartSessionAsync(Guid userId, Guid? deckId, int totalCards, string accessToken, CancellationToken cancellationToken = default);
    Task CompleteSessionAsync(Guid sessionId, int correctAnswers, int incorrectAnswers, string accessToken, CancellationToken cancellationToken = default);
    Task AbandonSessionAsync(Guid sessionId, string accessToken, CancellationToken cancellationToken = default);
    Task RecordAttemptAsync(ReviewAttempt attempt, string accessToken, CancellationToken cancellationToken = default);
    Task UpsertReviewStateAsync(CardReviewState state, string accessToken, CancellationToken cancellationToken = default);
    Task UpsertMistakeAsync(Guid userId, Guid flashcardId, string submittedAnswer, string expectedAnswer, string accessToken, CancellationToken cancellationToken = default);
    Task ResolveMistakeAsync(Guid userId, Guid flashcardId, string accessToken, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<ForgettingAlertItem>> GetForgettingAlertsAsync(Guid userId, string accessToken, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<MistakeRecordDto>> GetMistakeRecordsAsync(Guid userId, bool includeResolved, string accessToken, CancellationToken cancellationToken = default);
    Task<DashboardAnalyticsDto> GetDashboardAnalyticsAsync(Guid userId, string accessToken, CancellationToken cancellationToken = default);
}
