using TeachMeMore.Application.Services;
using TeachMeMore.Core.DTOs;
using TeachMeMore.Core.Enums;

namespace TeachMeMore.UnitTests;

public sealed class NotesAndImportExportTests
{
    [Fact]
    public void NotesToCards_ExtractsGroundedPairs()
    {
        var service = new NotesToCardsService();
        var notes = """
            ## Biology
            - Photosynthesis: Process that converts light energy into chemical energy
            Q: What is the energy currency of the cell?
            A: ATP
            Mitochondria is the organelle that synthesizes ATP.
            """;

        var drafts = service.GenerateFromNotes(notes);

        Assert.Equal(3, drafts.Count);
        Assert.Contains(drafts, d => d.Answer.Contains("light energy", StringComparison.OrdinalIgnoreCase));
        Assert.Contains(drafts, d => d.Answer == "ATP");
    }

    [Fact]
    public void DeckImportExport_RoundTripAndValidation()
    {
        var service = new DeckImportExportService();
        var deck = new DeckDto(Guid.NewGuid(), Guid.NewGuid(), "Chemistry", "Basics", 1, 1, 0, DateTimeOffset.UtcNow, DateTimeOffset.UtcNow);
        var cards = new List<FlashcardDto>
        {
            new(Guid.NewGuid(), deck.Id, "Symbol for Gold?", "Au", CardSource.Manual, DateTimeOffset.UtcNow, DateTimeOffset.UtcNow)
        };

        var json = service.ExportToJson(deck, cards);
        var (isValid, error, doc) = service.ParseAndValidateImport(json);

        Assert.True(isValid, error);
        Assert.NotNull(doc);
        Assert.Equal("Chemistry", doc!.Deck.Title);
        Assert.Single(doc.Deck.Flashcards);

        var (invalidValid, invalidErr, _) = service.ParseAndValidateImport("{ bad json");
        Assert.False(invalidValid);
        Assert.NotNull(invalidErr);
    }
}
