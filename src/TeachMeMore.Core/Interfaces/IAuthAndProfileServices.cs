using TeachMeMore.Core.DTOs;

namespace TeachMeMore.Core.Interfaces;

public interface IAuthService
{
    Task<AuthResultDto> SignUpAsync(string email, string password, string fullName, CancellationToken cancellationToken = default);
    Task<AuthResultDto> SignInAsync(string email, string password, CancellationToken cancellationToken = default);
    Task<AuthResultDto> RefreshSessionAsync(string refreshToken, CancellationToken cancellationToken = default);
    Task SignOutAsync(string accessToken, CancellationToken cancellationToken = default);
    Task<AuthResultDto> SendPasswordResetAsync(string email, string? redirectTo = null, CancellationToken cancellationToken = default);
    Task<AuthResultDto> UpdatePasswordAsync(string accessToken, string newPassword, CancellationToken cancellationToken = default);
}

public interface IProfileRepository
{
    Task<UserProfileDto?> GetProfileAsync(Guid userId, string email, string accessToken, CancellationToken cancellationToken = default);
    Task<UserProfileDto?> UpdateProfileAsync(Guid userId, string email, UpdateProfileRequest request, string accessToken, CancellationToken cancellationToken = default);
}
