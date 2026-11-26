using System.Text.Json;
using System.Text.Json.Serialization;
using TeachMeMore.Core.DTOs;
using TeachMeMore.Core.Interfaces;
using TeachMeMore.Infrastructure.Supabase;

namespace TeachMeMore.Infrastructure.Repositories;

public sealed class SupabaseProfileRepository : IProfileRepository
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);
    private readonly SupabaseHttpClient _client;

    public SupabaseProfileRepository(SupabaseHttpClient client)
    {
        _client = client;
    }

    public async Task<UserProfileDto?> GetProfileAsync(Guid userId, string email, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured)
        {
            return null;
        }

        var path = $"rest/v1/profiles?id=eq.{userId}&select=id,full_name,avatar_url,created_at,updated_at";
        using var request = _client.CreateRequest(HttpMethod.Get, path, accessToken: accessToken);
        using var response = await _client.SendAsync(request, cancellationToken);

        if (!response.IsSuccessStatusCode)
        {
            return null;
        }

        var content = await response.Content.ReadAsStringAsync(cancellationToken);
        var rows = JsonSerializer.Deserialize<List<ProfileRow>>(content, JsonOptions);
        var row = rows?.FirstOrDefault();

        return row is null
            ? null
            : new UserProfileDto(row.Id, email, row.FullName, row.AvatarUrl, row.CreatedAt, row.UpdatedAt);
    }

    public async Task<UserProfileDto?> UpdateProfileAsync(
        Guid userId,
        string email,
        UpdateProfileRequest updateRequest,
        string accessToken,
        CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured)
        {
            return null;
        }

        var path = $"rest/v1/profiles?id=eq.{userId}";
        var body = new
        {
            full_name = updateRequest.FullName?.Trim(),
            avatar_url = string.IsNullOrWhiteSpace(updateRequest.AvatarUrl) ? null : updateRequest.AvatarUrl.Trim()
        };

        using var request = _client.CreateRequest(HttpMethod.Patch, path, accessToken: accessToken, body: body);
        request.Headers.Add("Prefer", "return=representation");

        using var response = await _client.SendAsync(request, cancellationToken);
        if (!response.IsSuccessStatusCode)
        {
            return null;
        }

        var content = await response.Content.ReadAsStringAsync(cancellationToken);
        var rows = JsonSerializer.Deserialize<List<ProfileRow>>(content, JsonOptions);
        var row = rows?.FirstOrDefault();

        return row is null
            ? null
            : new UserProfileDto(row.Id, email, row.FullName, row.AvatarUrl, row.CreatedAt, row.UpdatedAt);
    }

    private sealed class ProfileRow
    {
        [JsonPropertyName("id")]
        public Guid Id { get; set; }

        [JsonPropertyName("full_name")]
        public string? FullName { get; set; }

        [JsonPropertyName("avatar_url")]
        public string? AvatarUrl { get; set; }

        [JsonPropertyName("created_at")]
        public DateTimeOffset CreatedAt { get; set; }

        [JsonPropertyName("updated_at")]
        public DateTimeOffset UpdatedAt { get; set; }
    }
}
