using System.Net;
using System.Text;
using Microsoft.Extensions.Options;
using TeachMeMore.Core.DTOs;
using TeachMeMore.Infrastructure.Configuration;
using TeachMeMore.Infrastructure.Repositories;
using TeachMeMore.Infrastructure.Supabase;

namespace TeachMeMore.UnitTests;

public sealed class SupabaseDeckRepositoryTests
{
    [Fact]
    public async Task CreateDeckAsync_ReportsSupabaseStatusAndPolicyDetails()
    {
        var handler = new StubHttpMessageHandler(new HttpResponseMessage(HttpStatusCode.Forbidden)
        {
            Content = new StringContent(
                """{"message":"permission denied for table decks"}""",
                Encoding.UTF8,
                "application/json")
        });
        using var httpClient = new HttpClient(handler);
        var supabaseClient = new SupabaseHttpClient(
            httpClient,
            Options.Create(new SupabaseOptions
            {
                Url = "https://teachmemore-test.supabase.co",
                PublishableKey = "test-publishable-key"
            }));
        var repository = new SupabaseDeckRepository(supabaseClient);

        var error = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            repository.CreateDeckAsync(
                Guid.NewGuid(),
                new SaveDeckRequest("Biology", null),
                "test-access-token"));

        Assert.Contains("HTTP 403", error.Message, StringComparison.Ordinal);
        Assert.Contains("permission denied for table decks", error.Message, StringComparison.Ordinal);
        Assert.Contains("Apply migration 007", error.Message, StringComparison.Ordinal);
    }

    private sealed class StubHttpMessageHandler : HttpMessageHandler
    {
        private readonly HttpResponseMessage _response;

        public StubHttpMessageHandler(HttpResponseMessage response)
        {
            _response = response;
        }

        protected override Task<HttpResponseMessage> SendAsync(
            HttpRequestMessage request,
            CancellationToken cancellationToken) =>
            Task.FromResult(_response);
    }
}
