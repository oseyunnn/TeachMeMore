using System.Text.Json;
using System.Text.Json.Serialization;
using TeachMeMore.Core.DTOs;
using TeachMeMore.Core.Interfaces;
using TeachMeMore.Infrastructure.Supabase;

namespace TeachMeMore.Infrastructure.Repositories;

public sealed class SupabaseStudyNoteRepository : IStudyNoteRepository
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);
    private readonly SupabaseHttpClient _client;

    public SupabaseStudyNoteRepository(SupabaseHttpClient client)
    {
        _client = client;
    }

    public async Task<IReadOnlyList<StudyNoteDto>> GetByDeckAsync(
        Guid deckId,
        string accessToken,
        CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured)
        {
            throw new InvalidOperationException("Supabase is not configured, so study notes could not be loaded.");
        }

        using var request = _client.CreateRequest(
            HttpMethod.Get,
            $"rest/v1/study_notes?deck_id=eq.{deckId}&select=id,deck_id,title,content,created_at,updated_at&order=created_at.desc",
            accessToken: accessToken);
        using var response = await _client.SendAsync(request, cancellationToken);
        response.EnsureSuccessStatusCode();

        var rows = JsonSerializer.Deserialize<List<StudyNoteRow>>(
            await response.Content.ReadAsStringAsync(cancellationToken),
            JsonOptions) ?? [];
        return rows.Select(ToDto).ToArray();
    }

    public async Task<StudyNoteDto?> CreateAsync(
        Guid userId,
        Guid deckId,
        SaveStudyNoteRequest request,
        string accessToken,
        CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured)
        {
            return null;
        }

        var body = new
        {
            user_id = userId,
            deck_id = deckId,
            title = request.Title.Trim(),
            content = request.Content.Trim()
        };

        using var httpRequest = _client.CreateRequest(
            HttpMethod.Post,
            "rest/v1/study_notes",
            accessToken: accessToken,
            body: body);
        httpRequest.Headers.Add("Prefer", "return=representation");

        using var response = await _client.SendAsync(httpRequest, cancellationToken);
        if (!response.IsSuccessStatusCode)
        {
            return null;
        }

        var rows = JsonSerializer.Deserialize<List<StudyNoteRow>>(
            await response.Content.ReadAsStringAsync(cancellationToken),
            JsonOptions);
        var row = rows?.FirstOrDefault();
        return row is null ? null : ToDto(row);
    }

    public async Task<bool> DeleteAsync(
        Guid noteId,
        string accessToken,
        CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured)
        {
            return false;
        }

        using var request = _client.CreateRequest(
            HttpMethod.Delete,
            $"rest/v1/study_notes?id=eq.{noteId}",
            accessToken: accessToken);
        using var response = await _client.SendAsync(request, cancellationToken);
        return response.IsSuccessStatusCode;
    }

    private static StudyNoteDto ToDto(StudyNoteRow row) =>
        new(row.Id, row.DeckId, row.Title, row.Content, row.CreatedAt, row.UpdatedAt);

    private sealed class StudyNoteRow
    {
        [JsonPropertyName("id")] public Guid Id { get; set; }
        [JsonPropertyName("deck_id")] public Guid DeckId { get; set; }
        [JsonPropertyName("title")] public string Title { get; set; } = string.Empty;
        [JsonPropertyName("content")] public string Content { get; set; } = string.Empty;
        [JsonPropertyName("created_at")] public DateTimeOffset CreatedAt { get; set; }
        [JsonPropertyName("updated_at")] public DateTimeOffset UpdatedAt { get; set; }
    }
}
