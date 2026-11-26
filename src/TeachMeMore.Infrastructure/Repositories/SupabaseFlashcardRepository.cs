using System.Text.Json;
using System.Text.Json.Serialization;
using TeachMeMore.Core.DTOs;
using TeachMeMore.Core.Enums;
using TeachMeMore.Core.Interfaces;
using TeachMeMore.Infrastructure.Supabase;

namespace TeachMeMore.Infrastructure.Repositories;

public sealed class SupabaseFlashcardRepository : IFlashcardRepository
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);
    private readonly SupabaseHttpClient _client;

    public SupabaseFlashcardRepository(SupabaseHttpClient client)
    {
        _client = client;
    }

    public async Task<IReadOnlyList<FlashcardDto>> GetByDeckAsync(Guid deckId, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return Array.Empty<FlashcardDto>();

        using var req = _client.CreateRequest(
            HttpMethod.Get,
            $"rest/v1/flashcards?deck_id=eq.{deckId}&select=id,deck_id,question,answer,card_source,created_at,updated_at&order=created_at.asc",
            accessToken: accessToken);
        using var resp = await _client.SendAsync(req, cancellationToken);
        if (!resp.IsSuccessStatusCode) return Array.Empty<FlashcardDto>();

        var rows = JsonSerializer.Deserialize<List<FlashcardRow>>(await resp.Content.ReadAsStringAsync(cancellationToken), JsonOptions) ?? [];
        return rows.Select(MapDto).ToList();
    }

    public async Task<FlashcardDto?> CreateAsync(Guid deckId, SaveFlashcardRequest request, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return null;

        var body = new
        {
            deck_id = deckId,
            question = request.Question.Trim(),
            answer = request.Answer.Trim(),
            card_source = ToDbSource(request.CardSource)
        };

        using var req = _client.CreateRequest(HttpMethod.Post, "rest/v1/flashcards", accessToken: accessToken, body: body);
        req.Headers.Add("Prefer", "return=representation");

        using var resp = await _client.SendAsync(req, cancellationToken);
        if (!resp.IsSuccessStatusCode) return null;

        var rows = JsonSerializer.Deserialize<List<FlashcardRow>>(await resp.Content.ReadAsStringAsync(cancellationToken), JsonOptions);
        return rows?.FirstOrDefault() is { } row ? MapDto(row) : null;
    }

    public async Task<IReadOnlyList<FlashcardDto>> CreateBatchAsync(Guid deckId, IEnumerable<SaveFlashcardRequest> requests, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return Array.Empty<FlashcardDto>();

        var payload = requests.Select(r => new
        {
            deck_id = deckId,
            question = r.Question.Trim(),
            answer = r.Answer.Trim(),
            card_source = ToDbSource(r.CardSource)
        }).ToList();

        if (payload.Count == 0) return Array.Empty<FlashcardDto>();

        using var req = _client.CreateRequest(HttpMethod.Post, "rest/v1/flashcards", accessToken: accessToken, body: payload);
        req.Headers.Add("Prefer", "return=representation");

        using var resp = await _client.SendAsync(req, cancellationToken);
        if (!resp.IsSuccessStatusCode) return Array.Empty<FlashcardDto>();

        var rows = JsonSerializer.Deserialize<List<FlashcardRow>>(await resp.Content.ReadAsStringAsync(cancellationToken), JsonOptions) ?? [];
        return rows.Select(MapDto).ToList();
    }

    public async Task<FlashcardDto?> UpdateAsync(Guid flashcardId, SaveFlashcardRequest request, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return null;

        var body = new
        {
            question = request.Question.Trim(),
            answer = request.Answer.Trim()
        };

        using var req = _client.CreateRequest(HttpMethod.Patch, $"rest/v1/flashcards?id=eq.{flashcardId}", accessToken: accessToken, body: body);
        req.Headers.Add("Prefer", "return=representation");

        using var resp = await _client.SendAsync(req, cancellationToken);
        if (!resp.IsSuccessStatusCode) return null;

        var rows = JsonSerializer.Deserialize<List<FlashcardRow>>(await resp.Content.ReadAsStringAsync(cancellationToken), JsonOptions);
        return rows?.FirstOrDefault() is { } row ? MapDto(row) : null;
    }

    public async Task<bool> DeleteAsync(Guid flashcardId, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return false;

        using var req = _client.CreateRequest(HttpMethod.Delete, $"rest/v1/flashcards?id=eq.{flashcardId}", accessToken: accessToken);
        using var resp = await _client.SendAsync(req, cancellationToken);
        return resp.IsSuccessStatusCode;
    }

    internal static string ToDbSource(CardSource source) => source switch
    {
        CardSource.NotesGenerated => "notes_generated",
        CardSource.Imported => "imported",
        _ => "manual"
    };

    internal static CardSource ParseSource(string? value) => value switch
    {
        "notes_generated" => CardSource.NotesGenerated,
        "imported" => CardSource.Imported,
        _ => CardSource.Manual
    };

    private static FlashcardDto MapDto(FlashcardRow row) =>
        new(row.Id, row.DeckId, row.Question, row.Answer, ParseSource(row.CardSource), row.CreatedAt, row.UpdatedAt);

    private sealed class FlashcardRow
    {
        [JsonPropertyName("id")] public Guid Id { get; set; }
        [JsonPropertyName("deck_id")] public Guid DeckId { get; set; }
        [JsonPropertyName("question")] public string Question { get; set; } = string.Empty;
        [JsonPropertyName("answer")] public string Answer { get; set; } = string.Empty;
        [JsonPropertyName("card_source")] public string CardSource { get; set; } = "manual";
        [JsonPropertyName("created_at")] public DateTimeOffset CreatedAt { get; set; }
        [JsonPropertyName("updated_at")] public DateTimeOffset UpdatedAt { get; set; }
    }
}
