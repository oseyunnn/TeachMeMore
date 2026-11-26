using TeachMeMore.Core.DTOs;

namespace TeachMeMore.Web.State;

public sealed class UserSessionState
{
    public AuthSessionDto? CurrentSession { get; private set; }
    public bool IsInitialized { get; private set; }
    public bool IsAuthenticated => CurrentSession is not null && !string.IsNullOrWhiteSpace(CurrentSession.AccessToken);

    public event Action? OnChange;

    public void SetSession(AuthSessionDto? session)
    {
        CurrentSession = session;
        IsInitialized = true;
        OnChange?.Invoke();
    }

    public void ClearSession()
    {
        CurrentSession = null;
        IsInitialized = true;
        OnChange?.Invoke();
    }
}
