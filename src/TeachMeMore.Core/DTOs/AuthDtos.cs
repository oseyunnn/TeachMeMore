namespace TeachMeMore.Core.DTOs;

public sealed record AuthSessionDto(
    string AccessToken,
    string RefreshToken,
    Guid UserId,
    string Email,
    string? FullName,
    DateTimeOffset ExpiresAt);

public sealed record AuthResultDto(
    bool Succeeded,
    string? ErrorMessage = null,
    bool RequiresEmailConfirmation = false,
    AuthSessionDto? Session = null);

public sealed record UserProfileDto(
    Guid Id,
    string Email,
    string? FullName,
    string? AvatarUrl,
    DateTimeOffset CreatedAt,
    DateTimeOffset UpdatedAt);

public sealed record UpdateProfileRequest(
    string? FullName,
    string? AvatarUrl);
