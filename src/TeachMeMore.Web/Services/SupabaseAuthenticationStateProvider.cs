using System.Security.Claims;
using Microsoft.AspNetCore.Components.Authorization;
using Microsoft.AspNetCore.Components.Server.ProtectedBrowserStorage;
using TeachMeMore.Core.DTOs;
using TeachMeMore.Core.Interfaces;
using TeachMeMore.Web.State;

namespace TeachMeMore.Web.Services;

public sealed class SupabaseAuthenticationStateProvider : AuthenticationStateProvider
{
    private const string StorageKey = "teachmemore.auth.session";
    private static readonly ClaimsPrincipal Anonymous = new(new ClaimsIdentity());

    private readonly ProtectedLocalStorage _localStorage;
    private readonly IAuthService _authService;
    private readonly UserSessionState _sessionState;

    public SupabaseAuthenticationStateProvider(
        ProtectedLocalStorage localStorage,
        IAuthService authService,
        UserSessionState sessionState)
    {
        _localStorage = localStorage;
        _authService = authService;
        _sessionState = sessionState;
    }

    public override async Task<AuthenticationState> GetAuthenticationStateAsync()
    {
        if (!_sessionState.IsInitialized)
        {
            await TryRestoreSessionAsync();
        }

        return new AuthenticationState(BuildPrincipal(_sessionState.CurrentSession));
    }

    public async Task SetSessionAsync(AuthSessionDto session)
    {
        _sessionState.SetSession(session);
        try
        {
            await _localStorage.SetAsync(StorageKey, session);
        }
        catch (InvalidOperationException)
        {
            // JS interop not available during static prerender.
        }

        NotifyAuthenticationStateChanged(Task.FromResult(new AuthenticationState(BuildPrincipal(session))));
    }

    public async Task SignOutAsync()
    {
        var token = _sessionState.CurrentSession?.AccessToken;
        _sessionState.ClearSession();

        try
        {
            await _localStorage.DeleteAsync(StorageKey);
        }
        catch (InvalidOperationException)
        {
            // Ignore during prerender.
        }

        if (!string.IsNullOrWhiteSpace(token))
        {
            await _authService.SignOutAsync(token);
        }

        NotifyAuthenticationStateChanged(Task.FromResult(new AuthenticationState(Anonymous)));
    }

    public async Task<string?> GetValidAccessTokenAsync()
    {
        var session = _sessionState.CurrentSession;
        if (session is null)
        {
            return null;
        }

        if (session.ExpiresAt <= DateTimeOffset.UtcNow.AddMinutes(1) && !string.IsNullOrWhiteSpace(session.RefreshToken))
        {
            var refreshed = await _authService.RefreshSessionAsync(session.RefreshToken);
            if (refreshed.Succeeded && refreshed.Session is not null)
            {
                await SetSessionAsync(refreshed.Session);
                return refreshed.Session.AccessToken;
            }

            await SignOutAsync();
            return null;
        }

        return session.AccessToken;
    }

    private async Task TryRestoreSessionAsync()
    {
        try
        {
            var stored = await _localStorage.GetAsync<AuthSessionDto>(StorageKey);
            if (!stored.Success || stored.Value is null)
            {
                _sessionState.ClearSession();
                return;
            }

            var session = stored.Value;
            if (session.ExpiresAt <= DateTimeOffset.UtcNow.AddMinutes(1) && !string.IsNullOrWhiteSpace(session.RefreshToken))
            {
                var refreshed = await _authService.RefreshSessionAsync(session.RefreshToken);
                if (refreshed.Succeeded && refreshed.Session is not null)
                {
                    await SetSessionAsync(refreshed.Session);
                    return;
                }

                await _localStorage.DeleteAsync(StorageKey);
                _sessionState.ClearSession();
                return;
            }

            _sessionState.SetSession(session);
        }
        catch (Exception)
        {
            // Prerendering or corrupted protected storage: treat as unauthenticated.
            _sessionState.ClearSession();
        }
    }

    private static ClaimsPrincipal BuildPrincipal(AuthSessionDto? session)
    {
        if (session is null || string.IsNullOrWhiteSpace(session.AccessToken))
        {
            return Anonymous;
        }

        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, session.UserId.ToString()),
            new(ClaimTypes.Email, session.Email),
            new(ClaimTypes.Name, string.IsNullOrWhiteSpace(session.FullName) ? session.Email : session.FullName)
        };

        var identity = new ClaimsIdentity(claims, "SupabaseJwt");
        return new ClaimsPrincipal(identity);
    }
}
