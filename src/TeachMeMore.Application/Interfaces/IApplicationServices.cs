using TeachMeMore.Core.DTOs;
using TeachMeMore.Core.Entities;

namespace TeachMeMore.Application.Interfaces;

public interface IAnswerEvaluator
{
    AnswerEvaluationResult Evaluate(string? submittedAnswer, string expectedAnswer);
    string Normalize(string? input);
}

public interface IMistakeHighlighter
{
    IReadOnlyList<DiffSegment> DiffCharacters(string submitted, string expected);
    IReadOnlyList<DiffSegment> DiffWords(string submitted, string expected);
}

public interface ISpacedRepetitionScheduler
{
    CardReviewState ScheduleNext(CardReviewState? currentState, Guid userId, Guid flashcardId, bool isCorrect, DateTimeOffset reviewedAt);
    CardReviewState ScheduleHard(CardReviewState? currentState, Guid userId, Guid flashcardId, DateTimeOffset reviewedAt);
}

public interface INotesToCardsService
{
    IReadOnlyList<GeneratedFlashcardDraft> GenerateFromNotes(string rawNotes);
}

public interface IStudyMaterialExtractor
{
    Task<DocumentExtractionResult> ExtractAsync(
        string fileName,
        Stream content,
        CancellationToken cancellationToken = default);
}

public interface IDeckImportExportService
{
    string ExportToJson(DeckDto deck, IReadOnlyList<FlashcardDto> flashcards);
    (bool IsValid, string? ErrorMessage, DeckExportDocument? Document) ParseAndValidateImport(string json);
}
