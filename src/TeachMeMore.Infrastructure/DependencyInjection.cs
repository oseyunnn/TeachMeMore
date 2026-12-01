using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using TeachMeMore.Application.Interfaces;
using TeachMeMore.Core.Interfaces;
using TeachMeMore.Infrastructure.Authentication;
using TeachMeMore.Infrastructure.Configuration;
using TeachMeMore.Infrastructure.Documents;
using TeachMeMore.Infrastructure.Repositories;
using TeachMeMore.Infrastructure.Supabase;

namespace TeachMeMore.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructureServices(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<SupabaseOptions>(options =>
        {
            configuration.GetSection(SupabaseOptions.SectionName).Bind(options);

            var envUrl = Environment.GetEnvironmentVariable("SUPABASE_URL");
            if (!string.IsNullOrWhiteSpace(envUrl))
            {
                options.Url = envUrl;
            }

            var envKey = Environment.GetEnvironmentVariable("SUPABASE_PUBLISHABLE_KEY");
            if (!string.IsNullOrWhiteSpace(envKey))
            {
                options.PublishableKey = envKey;
            }
        });

        services.AddHttpClient<SupabaseHttpClient>();
        services.AddScoped<IAuthService, SupabaseAuthService>();
        services.AddScoped<IProfileRepository, SupabaseProfileRepository>();
        services.AddScoped<IDeckRepository, SupabaseDeckRepository>();
        services.AddScoped<IFlashcardRepository, SupabaseFlashcardRepository>();
        services.AddScoped<IStudyNoteRepository, SupabaseStudyNoteRepository>();
        services.AddScoped<IStudyRepository, SupabaseStudyRepository>();
        services.AddSingleton<IStudyMaterialExtractor, StudyMaterialExtractor>();

        return services;
    }
}
