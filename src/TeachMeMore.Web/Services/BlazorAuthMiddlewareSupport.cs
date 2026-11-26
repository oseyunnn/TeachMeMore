using System.Security.Claims;
using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Authorization.Policy;
using Microsoft.Extensions.Options;

namespace TeachMeMore.Web.Services;

/// <summary>
/// Minimal authentication handler so ASP.NET Core's authentication middleware
/// is satisfied while Blazor Server's ProtectedLocalStorage circuit manages the actual Supabase JWT.
/// </summary>
public sealed class BlazorSessionAuthHandler : AuthenticationHandler<AuthenticationSchemeOptions>
{
    public const string SchemeName = "BlazorSession";

    public BlazorSessionAuthHandler(
        IOptionsMonitor<AuthenticationSchemeOptions> options,
        ILoggerFactory logger,
        UrlEncoder encoder)
        : base(options, logger, encoder)
    {
    }

    protected override Task<AuthenticateResult> HandleAuthenticateAsync()
    {
        return Task.FromResult(AuthenticateResult.NoResult());
    }
}

/// <summary>
/// Allows Blazor Razor component endpoints to render so AuthorizeRouteView and
/// SupabaseAuthenticationStateProvider can restore the session from ProtectedLocalStorage
/// and redirect unauthenticated users to /login.
/// </summary>
public sealed class BlazorAuthorizationMiddlewareResultHandler : IAuthorizationMiddlewareResultHandler
{
    private readonly AuthorizationMiddlewareResultHandler _defaultHandler = new();

    public Task HandleAsync(
        RequestDelegate next,
        HttpContext context,
        AuthorizationPolicy policy,
        PolicyAuthorizationResult authorizeResult)
    {
        if (context.GetEndpoint()?.Metadata.GetMetadata<Microsoft.AspNetCore.Components.RouteAttribute>() is not null)
        {
            return next(context);
        }

        return _defaultHandler.HandleAsync(next, context, policy, authorizeResult);
    }
}
