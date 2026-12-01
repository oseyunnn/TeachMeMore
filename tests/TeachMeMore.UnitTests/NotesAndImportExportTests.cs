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
    public void NotesToCards_SkipsOutlinePromptsAndVagueBulletCards()
    {
        var service = new NotesToCardsService();
        var notes = """
            ## Slide 1: Introduction to Prompt Engineering
            - Basics and Applications
            ## Slide 2: Outline
            - What is Prompt Engineering?
            - Basic Prompt Structure
            - Role Prompting
            ## Slide 3: Key Concepts
            - Prompt engineering: The practice of designing and refining inputs to guide an AI model.
            - Role prompting assigns a specific identity and expertise to the model.
            """;

        var drafts = service.GenerateFromNotes(notes);

        Assert.Equal(2, drafts.Count);
        Assert.Contains(drafts, draft =>
            draft.Question == "What is Prompt engineering?" &&
            draft.Answer.Contains("designing and refining", StringComparison.Ordinal));
        Assert.DoesNotContain(drafts, draft => draft.Question.Contains("key fact", StringComparison.OrdinalIgnoreCase));
        Assert.DoesNotContain(drafts, draft => draft.Question == "What is What?");
    }

    [Fact]
    public void NotesToCards_SkipsGenericLabelsAndBuildsGroundedClozePrompts()
    {
        var service = new NotesToCardsService();
        var notes = """
            Key concept: a thing that matters
            Role prompting assigns a specific identity and expertise to the model.
            Photosynthesis converts light energy into chemical energy.
            """;

        var drafts = service.GenerateFromNotes(notes);

        Assert.Equal(2, drafts.Count);
        Assert.DoesNotContain(drafts, draft => draft.Question.Contains("Key concept", StringComparison.OrdinalIgnoreCase));
        Assert.Contains(drafts, draft =>
            draft.Question == "What does Role prompting assign?" &&
            draft.Answer == "a specific identity and expertise to the model");
        Assert.Contains(drafts, draft =>
            draft.Question == "What does Photosynthesis convert?" &&
            draft.Answer == "light energy into chemical energy");
    }

    [Fact]
    public void NotesToCards_UsesAdjacentConceptLabelsAndDefinitionsFromSlides()
    {
        var service = new NotesToCardsService();
        var notes = """
            ## Slide 16: Basic Concepts
            - Context Window
            - Its “attention span”: everything it can see at once
            - Hallucinations
            - Made-up information from the language model
            - Output Tokens
            - How long its output can be
            """;

        var drafts = service.GenerateFromNotes(notes);

        Assert.Equal(3, drafts.Count);
        Assert.Contains(drafts, draft =>
            draft.Question == "What is Context Window?" &&
            draft.Answer == "everything it can see at once" &&
            draft.Confidence >= 0.75 &&
            !draft.IsSelected);
        Assert.Contains(drafts, draft =>
            draft.Question == "What are Hallucinations?" &&
            draft.Answer == "Made-up information from the language model");
        Assert.Contains(drafts, draft =>
            draft.Question == "What are Output Tokens?" &&
            draft.Answer == "How long its output can be");
    }

    [Fact]
    public void NotesToCards_SkipsSlideListsDatesAndExampleLabels()
    {
        var service = new NotesToCardsService();
        var notes = """
            ## Applications of LLMs
            - Chatbots and virtual assistants
            - Translation
            - Text summarization
            - Text generation and content writing
            ## Recent events
            - Oct 7: OpenAI rolls out a new model
            - Meta: Llama 4 and Muse Spark Open
            - Goes far beyond chat: web search, image creation, and voice
            ## Linked lists
            - Arrays are great for storing things in a certain order, but they have drawbacks.
            - A linked list provides an alternative to an array-based structure.
            """;

        var drafts = service.GenerateFromNotes(notes);

        var draft = Assert.Single(drafts);
        Assert.Equal("What does a linked list provide?", draft.Question);
        Assert.Equal("an alternative to an array-based structure", draft.Answer);
        Assert.DoesNotContain(drafts, item => item.Question.Contains("Arrays", StringComparison.Ordinal));
    }

    [Fact]
    public void NotesToCards_FiltersPresenterCuesAndDoesNotPreselectWeakColonPairs()
    {
        var service = new NotesToCardsService();
        var notes = """
            ## Speaker Notes
            - Today's topic: large language models and their uses
            - Roadmap: what we will cover in this lecture
            - Takeaway: data quality matters most
            - Example to say aloud: explain the word bank
            - The model does the same thing: it scores every possible continuation
            - The next slides use one sentence to show this
            - Security: the main lesson here is to protect your API key
            - Correction from the earlier version: the API is pay-as-you-go
            - Output tokens: why long answers get cut off
            - Context windows: one million tokens is about 750,000 words
            - • Closed: proprietary, used only through an app or a paid API
            """;

        var drafts = service.GenerateFromNotes(notes);

        Assert.Equal(2, drafts.Count);
        Assert.Contains(drafts, draft =>
            draft.Question == "What are Context windows?" &&
            draft.Confidence < 0.85 &&
            !draft.IsSelected);
        Assert.Contains(drafts, draft =>
            draft.Question == "What is Closed?" &&
            !draft.Question.Contains('•'));
        Assert.DoesNotContain(drafts, draft =>
            draft.Question.Contains("today", StringComparison.OrdinalIgnoreCase) ||
            draft.Question.Contains("roadmap", StringComparison.OrdinalIgnoreCase) ||
            draft.Question.Contains("takeaway", StringComparison.OrdinalIgnoreCase) ||
            draft.Question.Contains("example", StringComparison.OrdinalIgnoreCase) ||
            draft.Question.Contains("security", StringComparison.OrdinalIgnoreCase) ||
            draft.Question.Contains("correction", StringComparison.OrdinalIgnoreCase) ||
            draft.Question.Contains("output tokens", StringComparison.OrdinalIgnoreCase) ||
            draft.Question.Contains("next slides", StringComparison.OrdinalIgnoreCase));
    }

    [Fact]
    public void NotesToCards_DeduplicatesEquivalentDefinitionPrompts()
    {
        var service = new NotesToCardsService();
        var notes = """
            - An abstract data type (ADT) is a set of objects together with a set of operations.
            - Abstract data types are mathematical abstractions.
            """;

        var drafts = service.GenerateFromNotes(notes);

        var draft = Assert.Single(drafts);
        Assert.Equal("What is abstract data type (ADT)?", draft.Question);
    }

    [Fact]
    public void NotesToCards_UsesSectionContextForAmbiguousTerms()
    {
        var service = new NotesToCardsService();
        var notes = """
            ## Slide 10: Open-Weight vs Closed LLMs
            - Closed: proprietary, used only through an app or a paid API
            ## CIRCULAR LINKED LIST
            - The most important reference is the tail.
            """;

        var drafts = service.GenerateFromNotes(notes);

        Assert.Contains(drafts, draft =>
            draft.Question == "What does a closed LLM mean?" &&
            draft.SourceExcerpt.Contains("Open-Weight vs Closed LLMs", StringComparison.Ordinal));
        Assert.Contains(drafts, draft =>
            draft.Question == "What is the most important reference in a circular linked list?");
    }

    [Fact]
    public void NotesToCards_UsesTopicHeadingsForDefinitionFragmentsAndOperations()
    {
        var service = new NotesToCardsService();
        var notes = """
            ## STACK
            - It is a collection of objects that follows the LIFO principle.
            - void Push(e): adds an element to the stack
            ## QUEUES
            - It is a collection of objects that follows the FIFO principle.
            """;

        var drafts = service.GenerateFromNotes(notes);

        Assert.Contains(drafts, draft =>
            draft.Question == "What is a stack?" &&
            draft.Answer == "a collection of objects that follows the LIFO principle");
        Assert.Contains(drafts, draft =>
            draft.Question == "What does Push(e) do?" &&
            draft.Answer == "adds an element to the stack");
        Assert.Contains(drafts, draft =>
            draft.Question == "What is a queue?" &&
            draft.Answer == "a collection of objects that follows the FIFO principle");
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
