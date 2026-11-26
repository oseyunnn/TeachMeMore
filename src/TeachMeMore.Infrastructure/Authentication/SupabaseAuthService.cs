using System.Text.Json;
using System.Text.Json.Serialization;
using TeachMeMore.Core.DTOs;
using TeachMeMore.Core.Interfaces;
using TeachMeMore.Infrastructure.Supabase;

namespace TeachMeMore.Infrastructure.Authentication;

public sealed class SupabaseAuthService : IAuthService
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);
    private readonly SupabaseHttpClient _client;

    public SupabaseAuthService(SupabaseHttpClient client)
    {
        _client = client;
    }

    public async Task<AuthResultDto> SignUpAsync(string email, string password, string fullName, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured)
        {
            return NotConfiguredResult();
        }

        var payload = new
        {
            email = email.Trim(),
            password,
            data = new { full_name = fullName.Trim() }
        };

        using var request = _client.CreateRequest(HttpMethod.Post, "auth/v1/signup", body: payload);
        using var response = await _client.SendAsync(request, cancellationToken);
        var content = await response.Content.ReadAsStringAsync(cancellationToken);

        if (!response.IsSuccessStatusCode)
        {
            return new AuthResultDto(false, ExtractErrorMessage(content, "Unable to create account."));
        }

        var tokenResponse = JsonSerializer.Deserialize<SupabaseTokenResponse>(content, JsonOptions);
        if (tokenResponse is null || string.IsNullOrWhiteSpace(tokenResponse.AccessToken) || tokenResponse.User is null)
        {
            // Supabase returns user without access_token when email confirmation is required.
            return new AuthResultDto(true, RequiresEmailConfirmation: true);
        }

        return new AuthResultDto(true, Session: MapSession(tokenResponse));
    }

    public async Task<AuthResultDto> SignInAsync(string email, string password, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured)
        {
            return NotConfiguredResult();
        }

        var payload = new { email = email.Trim(), password };
        using var request = _client.CreateRequest(HttpMethod.Post, "auth/v1/token?grant_type=password", body: payload);
        using var response = await _client.SendAsync(request, cancellationToken);
        var content = await response.Content.ReadAsStringAsync(cancellationToken);

        if (!response.IsSuccessStatusCode)
        {
            return new AuthResultDto(false, ExtractErrorMessage(content, "Invalid email or password."));
        }

        var tokenResponse = JsonSerializer.Deserialize<SupabaseTokenResponse>(content, JsonOptions);
        if (tokenResponse is null || string.IsNullOrWhiteSpace(tokenResponse.AccessToken) || tokenResponse.User is null)
        {
            return new AuthResultDto(false, "Authentication response did not contain a valid session.");
        }

        return new AuthResultDto(true, Session: MapSession(tokenResponse));
    }

    public async Task<AuthResultDto> RefreshSessionAsync(string refreshToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured)
        {
            return NotConfiguredResult();
        }

        var payload = new { refresh_token = refreshToken };
        using var request = _client.CreateRequest(HttpMethod.Post, "auth/v1/token?grant_type=refresh_token", body: payload);
        using var response = await _client.SendAsync(request, cancellationToken);
        var content = await response.Content.ReadAsStringAsync(cancellationToken);

        if (!response.IsSuccessStatusCode)
        {
            return new AuthResultDto(false, ExtractErrorMessage(content, "Session expired. Please sign in again."));
        }

        var tokenResponse = JsonSerializer.Deserialize<SupabaseTokenResponse>(content, JsonOptions);
        if (tokenResponse is null || string.IsNullOrWhiteSpace(tokenResponse.AccessToken) || tokenResponse.User is null)
        {
            return new AuthResultDto(false, "Unable to refresh session.");
        }

        return new AuthResultDto(true, Session: MapSession(tokenResponse));
    }

    public async Task SignOutAsync(string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured || string.IsNullOrWhiteSpace(accessToken))
        {
            return;
        }

        using var request = _client.CreateRequest(HttpMethod.Post, "auth/v1/logout", accessToken: accessToken);
        using var _ = await _client.SendAsync(request, cancellationToken);
    }

    public async Task<AuthResultDto> SendPasswordResetAsync(string email, string? redirectTo = null, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured)
        {
            return NotConfiguredResult();
        }

        var path = string.IsNullOrWhiteSpace(redirectTo)
            ? "auth/v1/recover"
            : $"auth/v1/recover?redirect_to={Uri.EscapeDataString(redirectTo)}";

        using var request = _client.CreateRequest(HttpMethod.Post, path, body: new { email = email.Trim() });
        using var response = await _client.SendAsync(request, cancellationToken);
        var content = await response.Content.ReadAsStringAsync(cancellationToken);

        if (!response.IsSuccessStatusCode)
        {
            return new AuthResultDto(false, ExtractErrorMessage(content, "Unable to send password reset email."));
        }

        return new AuthResultDto(true);
    }

    public async Task<AuthResultDto> UpdatePasswordAsync(string accessToken, string newPassword, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured)
        {
            return NotConfiguredResult();
        }

        using var request = _client.CreateRequest(HttpMethod.Put, "auth/v1/user", accessToken: accessToken, body: new { password = newPassword });
        using var response = await _client.SendAsync(request, cancellationToken);
        var content = await response.Content.ReadAsStringAsync(cancellationToken);

        if (!response.IsSuccessStatusCode)
        {
            return new AuthResultDto(false, ExtractErrorMessage(content, "Unable to update password."));
        }

        return new AuthResultDto(true);
    }

    private static AuthResultDto NotConfiguredResult() =>
        new(false, "Supabase is not configured. Please set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.");

    private static AuthSessionDto MapSession(SupabaseTokenResponse token)
    {
        var expiresAt = token.ExpiresAt > 0
            ? DateTimeOffset.FromUnixTimeSeconds(token.ExpiresAt)
            : DateTimeOffset.UtcNow.AddSeconds(token.ExpiresIn > 0 ? token.ExpiresIn : 3600);

        string? fullName = null;
        if (token.User?.UserMetadata is { ValueKind: JsonValueKind.Object } meta &&
            meta.TryGetProperty("full_name", out var nameEl) &&
            nameEl.ValueKind == JsonValueKind.String)
        {
            fullName = nameEl.GetString();
        }

        return new AuthSessionDto(
            token.AccessToken,
            token.RefreshToken ?? string.Empty,
            token.User!.Id,
            token.User.Email ?? string.Empty,
            fullName,
            expiresAt);
    }

    private static string ExtractErrorMessage(string json, string fallback)
    {
        try
        {
            using var doc = JsonDocument.Parse(json);
            var root = doc.RootElement;
            if (root.TryGetProperty("msg", out var msg) && msg.ValueKind == JsonValueKind.String)
                return msg.GetString() ?? fallback;
            if (root.TryGetProperty("error_description", out var desc) && desc.ValueKind == JsonValueKind.String)
                return desc.GetString() ?? fallback;
            if (root.TryGetProperty("message", out var message) && message.ValueKind == JsonValueKind.String)
                return message.GetString() ?? fallback;
        }
        catch (JsonException)
        {
            // Ignore malformed error body and return fallback.
        }

        return fallback;
    }

    private sealed class SupabaseTokenResponse
    {
        [JsonPropertyName("access_token")]
        public string AccessToken { get; set; } = string.Empty;

        [JsonPropertyName("refresh_token")]
        public string? RefreshToken { get; set; }

        [JsonPropertyName("expires_in")]
        public int ExpiresIn { get; set; }

        [JsonPropertyName("expires_at")]
        public long ExpiresAt { get; set; }

        [JsonPropertyName("user")]
        public SupabaseUser? User { get; set; }
    }

    private sealed class SupabaseUser
    {
        [JsonPropertyName("id")]
        public Guid Id { get; set; }

        [JsonPropertyName("email")]
        public string? Email { get; set; }

        [JsonPropertyName("user_metadata")]
        public JsonElement UserMetadata { get; set; }
    }
}
