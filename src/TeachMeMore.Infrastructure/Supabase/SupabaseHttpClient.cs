using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using Microsoft.Extensions.Options;
using TeachMeMore.Infrastructure.Configuration;

namespace TeachMeMore.Infrastructure.Supabase;

public sealed class SupabaseHttpClient
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);
    private readonly HttpClient _httpClient;
    private readonly SupabaseOptions _options;

    public SupabaseHttpClient(HttpClient httpClient, IOptions<SupabaseOptions> options)
    {
        _httpClient = httpClient;
        _options = options.Value;
    }

    public bool IsConfigured => _options.IsConfigured;

    public HttpRequestMessage CreateRequest(HttpMethod method, string relativePath, string? accessToken = null, object? body = null)
    {
        if (!_options.IsConfigured)
        {
            throw new InvalidOperationException(
                "Supabase is not configured. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in your environment or .env file.");
        }

        var baseUri = _options.Url.TrimEnd('/');
        var request = new HttpRequestMessage(method, $"{baseUri}/{relativePath.TrimStart('/')}");
        request.Headers.Add("apikey", _options.PublishableKey);
        request.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));

        if (!string.IsNullOrWhiteSpace(accessToken))
        {
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken);
        }

        if (body is not null)
        {
            var json = JsonSerializer.Serialize(body, JsonOptions);
            request.Content = new StringContent(json, Encoding.UTF8, "application/json");
        }

        return request;
    }

    public Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken = default)
        => _httpClient.SendAsync(request, cancellationToken);
}
