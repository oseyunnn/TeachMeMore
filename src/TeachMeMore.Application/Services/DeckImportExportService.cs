using System.Text.Json;
using TeachMeMore.Application.Interfaces;
using TeachMeMore.Core.DTOs;

namespace TeachMeMore.Application.Services;

public sealed class DeckImportExportService : IDeckImportExportService
{
    public const string CurrentSchemaVersion = "1.0";

    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web)
    {
        WriteIndented = true
    };

    public string ExportToJson(DeckDto deck, IReadOnlyList<FlashcardDto> flashcards)
    {
        var document = new DeckExportDocument(
            CurrentSchemaVersion,
            DateTimeOffset.UtcNow,
            new DeckExportPayload(
                deck.Title,
                deck.Description,
                flashcards.Select(f => new FlashcardExportItem(
                    f.Question,
                    f.Answer,
                    f.CardSource.ToString())).ToList()));

        return JsonSerializer.Serialize(document, JsonOptions);
    }

    public (bool IsValid, string? ErrorMessage, DeckExportDocument? Document) ParseAndValidateImport(string json)
    {
        if (string.IsNullOrWhiteSpace(json))
        {
            return (false, "The imported file is empty.", null);
        }

        DeckExportDocument? document;
        try
        {
            document = JsonSerializer.Deserialize<DeckExportDocument>(json, JsonOptions);
        }
        catch (JsonException ex)
        {
            return (false, $"Malformed JSON file: {ex.Message}", null);
        }

        if (document is null)
        {
            return (false, "Could not parse the deck document.", null);
        }

        if (!string.Equals(document.SchemaVersion, CurrentSchemaVersion, StringComparison.Ordinal))
        {
            return (false, $"Unsupported schema version '{document.SchemaVersion ?? "missing"}'. Expected '{CurrentSchemaVersion}'.", null);
        }

        if (document.Deck is null || string.IsNullOrWhiteSpace(document.Deck.Title))
        {
            return (false, "Deck title is required in the imported JSON.", null);
        }

        if (document.Deck.Flashcards is null || document.Deck.Flashcards.Count == 0)
        {
            return (false, "The imported deck must contain at least one flashcard.", null);
        }

        for (var i = 0; i < document.Deck.Flashcards.Count; i++)
        {
            var card = document.Deck.Flashcards[i];
            if (string.IsNullOrWhiteSpace(card.Question) || string.IsNullOrWhiteSpace(card.Answer))
            {
                return (false, $"Flashcard #{i + 1} is missing a question or answer.", null);
            }
        }

        return (true, null, document);
    }
}
