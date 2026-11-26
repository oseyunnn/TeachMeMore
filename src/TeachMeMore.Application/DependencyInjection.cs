using Microsoft.Extensions.DependencyInjection;
using TeachMeMore.Application.AnswerEvaluation;
using TeachMeMore.Application.Interfaces;
using TeachMeMore.Application.Scheduling;
using TeachMeMore.Application.Services;

namespace TeachMeMore.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplicationServices(this IServiceCollection services)
    {
        services.AddSingleton<IMistakeHighlighter, MistakeHighlighter>();
        services.AddSingleton<IAnswerEvaluator, StrictAnswerEvaluator>();
        services.AddSingleton<ISpacedRepetitionScheduler, Sm2SpacedRepetitionScheduler>();
        services.AddSingleton<INotesToCardsService, NotesToCardsService>();
        services.AddSingleton<IDeckImportExportService, DeckImportExportService>();

        return services;
    }
}
