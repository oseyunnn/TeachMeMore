using System.Text.Json;
using System.Text.Json.Serialization;
using TeachMeMore.Core.DTOs;
using TeachMeMore.Core.Interfaces;
using TeachMeMore.Infrastructure.Supabase;

namespace TeachMeMore.Infrastructure.Repositories;

public sealed class SupabaseDeckRepository : IDeckRepository
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);
    private readonly SupabaseHttpClient _client;

    public SupabaseDeckRepository(SupabaseHttpClient client)
    {
        _client = client;
    }

    public async Task<IReadOnlyList<DeckDto>> GetDecksAsync(Guid userId, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return Array.Empty<DeckDto>();

        using var decksReq = _client.CreateRequest(
            HttpMethod.Get,
            $"rest/v1/decks?user_id=eq.{userId}&select=id,user_id,title,description,created_at,updated_at&order=updated_at.desc",
            accessToken: accessToken);
        using var decksResp = await _client.SendAsync(decksReq, cancellationToken);
        if (!decksResp.IsSuccessStatusCode) return Array.Empty<DeckDto>();

        var decksJson = await decksResp.Content.ReadAsStringAsync(cancellationToken);
        var deckRows = JsonSerializer.Deserialize<List<DeckRow>>(decksJson, JsonOptions) ?? [];
        if (deckRows.Count == 0) return Array.Empty<DeckDto>();

        // Fetch flashcards and review states to compute real counts per deck
        using var cardsReq = _client.CreateRequest(
            HttpMethod.Get,
            "rest/v1/flashcards?select=id,deck_id",
            accessToken: accessToken);
        using var cardsResp = await _client.SendAsync(cardsReq, cancellationToken);
        var cardRows = cardsResp.IsSuccessStatusCode
            ? JsonSerializer.Deserialize<List<FlashcardIdRow>>(await cardsResp.Content.ReadAsStringAsync(cancellationToken), JsonOptions) ?? []
            : [];

        using var statesReq = _client.CreateRequest(
            HttpMethod.Get,
            $"rest/v1/card_review_states?user_id=eq.{userId}&select=flashcard_id,learning_status,next_review_at",
            accessToken: accessToken);
        using var statesResp = await _client.SendAsync(statesReq, cancellationToken);
        var stateRows = statesResp.IsSuccessStatusCode
            ? JsonSerializer.Deserialize<List<StateSummaryRow>>(await statesResp.Content.ReadAsStringAsync(cancellationToken), JsonOptions) ?? []
            : [];

        var stateMap = stateRows.ToDictionary(s => s.FlashcardId);
        var now = DateTimeOffset.UtcNow;

        return deckRows.Select(d =>
        {
            var deckCards = cardRows.Where(c => c.DeckId == d.Id).ToList();
            var dueCount = 0;
            var masteredCount = 0;

            foreach (var card in deckCards)
            {
                if (!stateMap.TryGetValue(card.Id, out var st))
                {
                    dueCount++; // New unreviewed cards are due
                }
                else
                {
                    if (st.NextReviewAt <= now) dueCount++;
                    if (string.Equals(st.LearningStatus, "mastered", StringComparison.OrdinalIgnoreCase)) masteredCount++;
                }
            }

            return new DeckDto(
                d.Id,
                d.UserId,
                d.Title,
                d.Description,
                deckCards.Count,
                dueCount,
                masteredCount,
                d.CreatedAt,
                d.UpdatedAt);
        }).ToList();
    }

    public async Task<DeckDto?> GetDeckAsync(Guid deckId, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return null;

        using var req = _client.CreateRequest(
            HttpMethod.Get,
            $"rest/v1/decks?id=eq.{deckId}&select=id,user_id,title,description,created_at,updated_at",
            accessToken: accessToken);
        using var resp = await _client.SendAsync(req, cancellationToken);
        if (!resp.IsSuccessStatusCode) return null;

        var rows = JsonSerializer.Deserialize<List<DeckRow>>(await resp.Content.ReadAsStringAsync(cancellationToken), JsonOptions);
        var d = rows?.FirstOrDefault();
        return d is null ? null : new DeckDto(d.Id, d.UserId, d.Title, d.Description, 0, 0, 0, d.CreatedAt, d.UpdatedAt);
    }

    public async Task<DeckDto?> CreateDeckAsync(Guid userId, SaveDeckRequest request, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured)
        {
            throw new InvalidOperationException(
                "Supabase isn't configured on the server. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in the deployment environment.");
        }

        var body = new
        {
            user_id = userId,
            title = request.Title.Trim(),
            description = string.IsNullOrWhiteSpace(request.Description) ? null : request.Description.Trim()
        };

        using var req = _client.CreateRequest(HttpMethod.Post, "rest/v1/decks", accessToken: accessToken, body: body);
        req.Headers.Add("Prefer", "return=representation");

        using var resp = await _client.SendAsync(req, cancellationToken);
        if (!resp.IsSuccessStatusCode)
        {
            var responseBody = await resp.Content.ReadAsStringAsync(cancellationToken);
            var details = GetErrorMessage(responseBody);
            var guidance = resp.StatusCode switch
            {
                System.Net.HttpStatusCode.Unauthorized => "Your Supabase session was rejected. Sign in again and retry.",
                System.Net.HttpStatusCode.Forbidden => "Supabase denied access to the decks table. Apply migration 007 for authenticated table grants, then verify the signed-in user's deck row-level security policies.",
                System.Net.HttpStatusCode.NotFound => "Supabase could not find the decks API. Apply the database migrations to this project.",
                System.Net.HttpStatusCode.BadRequest => "Supabase rejected the deck data. Check the title and database schema.",
                _ => "Supabase could not save the deck. Check the project connection and database status."
            };
            throw new InvalidOperationException(
                $"Deck save failed (HTTP {(int)resp.StatusCode}). {guidance}" +
                (string.IsNullOrWhiteSpace(details) ? string.Empty : $" Details: {details}"));
        }

        var rows = JsonSerializer.Deserialize<List<DeckRow>>(await resp.Content.ReadAsStringAsync(cancellationToken), JsonOptions);
        var d = rows?.FirstOrDefault();
        return d is null
            ? throw new InvalidOperationException("Supabase accepted the deck request but returned no deck. Check that the REST API returns inserted rows.")
            : new DeckDto(d.Id, d.UserId, d.Title, d.Description, 0, 0, 0, d.CreatedAt, d.UpdatedAt);
    }

    private static string? GetErrorMessage(string responseBody)
    {
        try
        {
            using var document = JsonDocument.Parse(responseBody);
            if (document.RootElement.ValueKind == JsonValueKind.Object &&
                document.RootElement.TryGetProperty("message", out var message) &&
                message.ValueKind == JsonValueKind.String)
            {
                var text = message.GetString();
                if (!string.IsNullOrWhiteSpace(text))
                {
                    var normalized = string.Join(' ', text.Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries));
                    return normalized[..Math.Min(normalized.Length, 240)];
                }
            }
        }
        catch (JsonException)
        {
            return null;
        }

        return null;
    }

    public async Task<DeckDto?> UpdateDeckAsync(Guid deckId, SaveDeckRequest request, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return null;

        var body = new
        {
            title = request.Title.Trim(),
            description = string.IsNullOrWhiteSpace(request.Description) ? null : request.Description.Trim()
        };

        using var req = _client.CreateRequest(HttpMethod.Patch, $"rest/v1/decks?id=eq.{deckId}", accessToken: accessToken, body: body);
        req.Headers.Add("Prefer", "return=representation");

        using var resp = await _client.SendAsync(req, cancellationToken);
        if (!resp.IsSuccessStatusCode) return null;

        var rows = JsonSerializer.Deserialize<List<DeckRow>>(await resp.Content.ReadAsStringAsync(cancellationToken), JsonOptions);
        var d = rows?.FirstOrDefault();
        return d is null ? null : new DeckDto(d.Id, d.UserId, d.Title, d.Description, 0, 0, 0, d.CreatedAt, d.UpdatedAt);
    }

    public async Task<bool> DeleteDeckAsync(Guid deckId, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return false;

        using var req = _client.CreateRequest(HttpMethod.Delete, $"rest/v1/decks?id=eq.{deckId}", accessToken: accessToken);
        using var resp = await _client.SendAsync(req, cancellationToken);
        return resp.IsSuccessStatusCode;
    }

    private sealed class DeckRow
    {
        [JsonPropertyName("id")] public Guid Id { get; set; }
        [JsonPropertyName("user_id")] public Guid UserId { get; set; }
        [JsonPropertyName("title")] public string Title { get; set; } = string.Empty;
        [JsonPropertyName("description")] public string? Description { get; set; }
        [JsonPropertyName("created_at")] public DateTimeOffset CreatedAt { get; set; }
        [JsonPropertyName("updated_at")] public DateTimeOffset UpdatedAt { get; set; }
    }

    private sealed class FlashcardIdRow
    {
        [JsonPropertyName("id")] public Guid Id { get; set; }
        [JsonPropertyName("deck_id")] public Guid DeckId { get; set; }
    }

    private sealed class StateSummaryRow
    {
        [JsonPropertyName("flashcard_id")] public Guid FlashcardId { get; set; }
        [JsonPropertyName("learning_status")] public string LearningStatus { get; set; } = "new";
        [JsonPropertyName("next_review_at")] public DateTimeOffset NextReviewAt { get; set; }
    }
}
