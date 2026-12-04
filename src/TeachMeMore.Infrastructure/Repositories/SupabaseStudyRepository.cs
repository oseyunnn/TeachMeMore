using System.Text.Json;
using System.Text.Json.Serialization;
using TeachMeMore.Core.DTOs;
using TeachMeMore.Core.Entities;
using TeachMeMore.Core.Enums;
using TeachMeMore.Core.Interfaces;
using TeachMeMore.Infrastructure.Supabase;

namespace TeachMeMore.Infrastructure.Repositories;

public sealed class SupabaseStudyRepository : IStudyRepository
{
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web);
    private readonly SupabaseHttpClient _client;

    public SupabaseStudyRepository(SupabaseHttpClient client)
    {
        _client = client;
    }

    public async Task<IReadOnlyList<StudyCardItem>> GetDueCardsAsync(Guid userId, Guid? deckId, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return Array.Empty<StudyCardItem>();

        var decks = await FetchDecksAsync(userId, accessToken, cancellationToken);
        var deckLookup = decks.ToDictionary(d => d.Id, d => d.Title);

        var cardsQuery = deckId.HasValue
            ? $"rest/v1/flashcards?deck_id=eq.{deckId.Value}&select=id,deck_id,question,answer,card_source,created_at,updated_at&order=created_at.asc"
            : "rest/v1/flashcards?select=id,deck_id,question,answer,card_source,created_at,updated_at&order=created_at.asc";

        var cards = await FetchAsync<FlashcardRow>(cardsQuery, accessToken, cancellationToken);
        if (cards.Count == 0) return Array.Empty<StudyCardItem>();

        var states = await FetchReviewStatesAsync(userId, accessToken, cancellationToken);
        var stateLookup = states.ToDictionary(s => s.FlashcardId);
        var now = DateTimeOffset.UtcNow;

        var dueItems = new List<StudyCardItem>();
        foreach (var c in cards)
        {
            if (!deckLookup.TryGetValue(c.DeckId, out var deckTitle))
            {
                continue;
            }

            stateLookup.TryGetValue(c.Id, out var state);
            if (state is null || state.NextReviewAt <= now)
            {
                dueItems.Add(new StudyCardItem(MapFlashcard(c), deckTitle, state));
            }
        }

        // Order: overdue / relearning first, then new cards
        return dueItems
            .OrderBy(i => i.ReviewState?.NextReviewAt ?? DateTimeOffset.MinValue)
            .ToList();
    }

    public async Task<IReadOnlyList<StudyCardItem>> GetMistakePracticeCardsAsync(Guid userId, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return Array.Empty<StudyCardItem>();

        var mistakes = await GetMistakeRecordsAsync(userId, includeResolved: false, accessToken, cancellationToken);
        if (mistakes.Count == 0) return Array.Empty<StudyCardItem>();

        var cards = await FetchAsync<FlashcardRow>("rest/v1/flashcards?select=id,deck_id,question,answer,card_source,created_at,updated_at", accessToken, cancellationToken);
        var cardLookup = cards.ToDictionary(c => c.Id);
        var states = await FetchReviewStatesAsync(userId, accessToken, cancellationToken);
        var stateLookup = states.ToDictionary(s => s.FlashcardId);

        var items = new List<StudyCardItem>();
        foreach (var m in mistakes)
        {
            if (cardLookup.TryGetValue(m.FlashcardId, out var c))
            {
                stateLookup.TryGetValue(c.Id, out var st);
                items.Add(new StudyCardItem(MapFlashcard(c), m.DeckTitle, st));
            }
        }

        return items;
    }

    public async Task<ReviewSession?> StartSessionAsync(Guid userId, Guid? deckId, int totalCards, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return null;

        var body = new
        {
            user_id = userId,
            deck_id = deckId,
            total_cards = totalCards,
            correct_answers = 0,
            incorrect_answers = 0,
            session_status = "in_progress"
        };

        using var req = _client.CreateRequest(HttpMethod.Post, "rest/v1/review_sessions", accessToken: accessToken, body: body);
        req.Headers.Add("Prefer", "return=representation");

        using var resp = await _client.SendAsync(req, cancellationToken);
        if (!resp.IsSuccessStatusCode) return null;

        var rows = JsonSerializer.Deserialize<List<SessionRow>>(await resp.Content.ReadAsStringAsync(cancellationToken), JsonOptions);
        var s = rows?.FirstOrDefault();
        return s is null ? null : MapSession(s);
    }

    public async Task CompleteSessionAsync(Guid sessionId, int correctAnswers, int incorrectAnswers, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return;

        var body = new
        {
            completed_at = DateTimeOffset.UtcNow,
            total_cards = correctAnswers + incorrectAnswers,
            correct_answers = correctAnswers,
            incorrect_answers = incorrectAnswers,
            session_status = "completed"
        };

        using var req = _client.CreateRequest(HttpMethod.Patch, $"rest/v1/review_sessions?id=eq.{sessionId}", accessToken: accessToken, body: body);
        using var _ = await _client.SendAsync(req, cancellationToken);
    }

    public async Task AbandonSessionAsync(Guid sessionId, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return;

        var body = new
        {
            completed_at = DateTimeOffset.UtcNow,
            session_status = "abandoned"
        };

        using var req = _client.CreateRequest(HttpMethod.Patch, $"rest/v1/review_sessions?id=eq.{sessionId}", accessToken: accessToken, body: body);
        using var _ = await _client.SendAsync(req, cancellationToken);
    }

    public async Task RecordAttemptAsync(ReviewAttempt attempt, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return;

        var body = new
        {
            user_id = attempt.UserId,
            flashcard_id = attempt.FlashcardId,
            session_id = attempt.SessionId,
            submitted_answer = attempt.SubmittedAnswer,
            expected_answer = attempt.ExpectedAnswer,
            is_correct = attempt.IsCorrect,
            reviewed_at = attempt.ReviewedAt
        };

        using var req = _client.CreateRequest(HttpMethod.Post, "rest/v1/review_attempts", accessToken: accessToken, body: body);
        using var _ = await _client.SendAsync(req, cancellationToken);
    }

    public async Task UpsertReviewStateAsync(CardReviewState state, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return;

        var body = new
        {
            user_id = state.UserId,
            flashcard_id = state.FlashcardId,
            learning_status = ToDbLearningStatus(state.LearningStatus),
            interval_days = state.IntervalDays,
            ease_factor = state.EaseFactor,
            repetitions = state.Repetitions,
            next_review_at = state.NextReviewAt,
            last_reviewed_at = state.LastReviewedAt,
            successful_reviews = state.SuccessfulReviews,
            failed_reviews = state.FailedReviews
        };

        using var req = _client.CreateRequest(
            HttpMethod.Post,
            "rest/v1/card_review_states?on_conflict=user_id,flashcard_id",
            accessToken: accessToken,
            body: body);
        req.Headers.Add("Prefer", "resolution=merge-duplicates");

        using var _ = await _client.SendAsync(req, cancellationToken);
    }

    public async Task UpsertMistakeAsync(Guid userId, Guid flashcardId, string submittedAnswer, string expectedAnswer, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return;

        // Check existing mistake record to increment occurrence_count accurately
        var existing = await FetchAsync<MistakeRow>(
            $"rest/v1/mistake_records?user_id=eq.{userId}&flashcard_id=eq.{flashcardId}&select=id,occurrence_count",
            accessToken,
            cancellationToken);

        var now = DateTimeOffset.UtcNow;
        var current = existing.FirstOrDefault();

        if (current is null)
        {
            var insertBody = new
            {
                user_id = userId,
                flashcard_id = flashcardId,
                last_submitted_answer = submittedAnswer,
                expected_answer = expectedAnswer,
                occurrence_count = 1,
                last_occurred_at = now,
                resolved_at = (DateTimeOffset?)null
            };

            using var req = _client.CreateRequest(HttpMethod.Post, "rest/v1/mistake_records", accessToken: accessToken, body: insertBody);
            using var _ = await _client.SendAsync(req, cancellationToken);
        }
        else
        {
            var patchBody = new
            {
                last_submitted_answer = submittedAnswer,
                expected_answer = expectedAnswer,
                occurrence_count = current.OccurrenceCount + 1,
                last_occurred_at = now,
                resolved_at = (DateTimeOffset?)null
            };

            using var req = _client.CreateRequest(HttpMethod.Patch, $"rest/v1/mistake_records?id=eq.{current.Id}", accessToken: accessToken, body: patchBody);
            using var _ = await _client.SendAsync(req, cancellationToken);
        }
    }

    public async Task ResolveMistakeAsync(Guid userId, Guid flashcardId, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return;

        var patchBody = new { resolved_at = DateTimeOffset.UtcNow };
        using var req = _client.CreateRequest(
            HttpMethod.Patch,
            $"rest/v1/mistake_records?user_id=eq.{userId}&flashcard_id=eq.{flashcardId}&resolved_at=is.null",
            accessToken: accessToken,
            body: patchBody);
        using var _ = await _client.SendAsync(req, cancellationToken);
    }

    public async Task<IReadOnlyList<ForgettingAlertItem>> GetForgettingAlertsAsync(Guid userId, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return Array.Empty<ForgettingAlertItem>();

        var decks = await FetchDecksAsync(userId, accessToken, cancellationToken);
        var deckLookup = decks.ToDictionary(d => d.Id, d => d.Title);
        var cards = await FetchAsync<FlashcardRow>("rest/v1/flashcards?select=id,deck_id,question,answer,card_source,created_at,updated_at", accessToken, cancellationToken);
        var cardLookup = cards.ToDictionary(c => c.Id);
        var states = await FetchReviewStatesAsync(userId, accessToken, cancellationToken);

        var now = DateTimeOffset.UtcNow;
        var todayEnd = new DateTimeOffset(now.UtcDateTime.Date.AddDays(1).AddTicks(-1), TimeSpan.Zero);
        var approachingEnd = now.AddDays(2);

        var alerts = new List<ForgettingAlertItem>();

        foreach (var st in states)
        {
            if (!cardLookup.TryGetValue(st.FlashcardId, out var card) ||
                !deckLookup.TryGetValue(card.DeckId, out var deckTitle))
            {
                continue;
            }

            string? category = null;
            if (st.NextReviewAt < now.AddHours(-1))
            {
                category = "Overdue";
            }
            else if (st.NextReviewAt <= todayEnd)
            {
                category = "Due Today";
            }
            else if (st.FailedReviews >= 2 && st.FailedReviews >= st.SuccessfulReviews)
            {
                category = "Poor Performance";
            }
            else if (st.NextReviewAt <= approachingEnd)
            {
                category = "Approaching Review";
            }

            if (category is not null)
            {
                alerts.Add(new ForgettingAlertItem(
                    card.Id,
                    card.DeckId,
                    deckTitle,
                    card.Question,
                    card.Answer,
                    category,
                    st.NextReviewAt,
                    st.FailedReviews,
                    st.SuccessfulReviews,
                    st.LearningStatus));
            }
        }

        return alerts
            .OrderBy(a => a.AlertCategory switch
            {
                "Overdue" => 0,
                "Due Today" => 1,
                "Poor Performance" => 2,
                _ => 3
            })
            .ThenBy(a => a.NextReviewAt)
            .ToList();
    }

    public async Task<IReadOnlyList<MistakeRecordDto>> GetMistakeRecordsAsync(Guid userId, bool includeResolved, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured) return Array.Empty<MistakeRecordDto>();

        var filter = includeResolved ? string.Empty : "&resolved_at=is.null";
        var rows = await FetchAsync<MistakeRow>(
            $"rest/v1/mistake_records?user_id=eq.{userId}{filter}&select=id,flashcard_id,last_submitted_answer,expected_answer,occurrence_count,last_occurred_at,resolved_at&order=last_occurred_at.desc",
            accessToken,
            cancellationToken);

        if (rows.Count == 0) return Array.Empty<MistakeRecordDto>();

        var decks = await FetchDecksAsync(userId, accessToken, cancellationToken);
        var deckLookup = decks.ToDictionary(d => d.Id, d => d.Title);
        var cards = await FetchAsync<FlashcardRow>("rest/v1/flashcards?select=id,deck_id,question,answer,card_source,created_at,updated_at", accessToken, cancellationToken);
        var cardLookup = cards.ToDictionary(c => c.Id);

        var result = new List<MistakeRecordDto>();
        foreach (var m in rows)
        {
            if (cardLookup.TryGetValue(m.FlashcardId, out var c) &&
                deckLookup.TryGetValue(c.DeckId, out var deckTitle))
            {
                result.Add(new MistakeRecordDto(
                    m.Id,
                    m.FlashcardId,
                    c.DeckId,
                    deckTitle,
                    c.Question,
                    m.LastSubmittedAnswer,
                    m.ExpectedAnswer,
                    m.OccurrenceCount,
                    m.LastOccurredAt,
                    m.ResolvedAt));
            }
        }

        return result;
    }

    public async Task<DashboardAnalyticsDto> GetDashboardAnalyticsAsync(Guid userId, string accessToken, CancellationToken cancellationToken = default)
    {
        if (!_client.IsConfigured)
        {
            return EmptyAnalytics();
        }

        var decks = await FetchDecksAsync(userId, accessToken, cancellationToken);
        var deckLookup = decks.ToDictionary(d => d.Id, d => d.Title);
        var cards = await FetchAsync<FlashcardRow>("rest/v1/flashcards?select=id,deck_id,question,answer,card_source,created_at,updated_at", accessToken, cancellationToken);
        var states = await FetchReviewStatesAsync(userId, accessToken, cancellationToken);
        var sessions = await FetchAsync<SessionRow>(
            $"rest/v1/review_sessions?user_id=eq.{userId}&select=id,deck_id,started_at,completed_at,total_cards,correct_answers,incorrect_answers,session_status&order=started_at.desc&limit=10",
            accessToken,
            cancellationToken);
        var attempts = await FetchAsync<AttemptRow>(
            $"rest/v1/review_attempts?user_id=eq.{userId}&select=is_correct,reviewed_at&order=reviewed_at.asc",
            accessToken,
            cancellationToken);
        var mistakes = await GetMistakeRecordsAsync(userId, includeResolved: false, accessToken, cancellationToken);

        var stateMap = states.ToDictionary(s => s.FlashcardId);
        var now = DateTimeOffset.UtcNow;

        var totalCards = cards.Count;
        var cardsLearned = states.Count(s => s.LearningStatus == LearningStatus.Mastered);
        var cardsBeingLearned = states.Count(s => s.LearningStatus is LearningStatus.Learning or LearningStatus.Review or LearningStatus.Relearning);
        var cardsDue = cards.Count(c => !stateMap.TryGetValue(c.Id, out var st) || st.NextReviewAt <= now);

        var totalAttempts = attempts.Count;
        var correctAttempts = attempts.Count(a => a.IsCorrect);
        var overallAccuracy = totalAttempts > 0 ? Math.Round(correctAttempts * 100.0 / totalAttempts, 1) : 0.0;

        var streak = CalculateDailyStreak(attempts.Select(a => a.ReviewedAt));

        var accuracyOverTime = attempts
            .GroupBy(a => a.ReviewedAt.ToLocalTime().Date)
            .OrderBy(g => g.Key)
            .TakeLast(14)
            .Select(g => new AccuracyTrendPoint(
                g.Key.ToString("MMM dd"),
                Math.Round(g.Count(x => x.IsCorrect) * 100.0 / g.Count(), 1),
                g.Count()))
            .ToList();

        var deckProgress = decks.Select(d =>
        {
            var deckCards = cards.Where(c => c.DeckId == d.Id).ToList();
            var mastered = deckCards.Count(c => stateMap.TryGetValue(c.Id, out var st) && st.LearningStatus == LearningStatus.Mastered);
            var learning = deckCards.Count(c => stateMap.TryGetValue(c.Id, out var st) && st.LearningStatus is LearningStatus.Learning or LearningStatus.Review or LearningStatus.Relearning);
            var due = deckCards.Count(c => !stateMap.TryGetValue(c.Id, out var st) || st.NextReviewAt <= now);
            var pct = deckCards.Count > 0 ? Math.Round(mastered * 100.0 / deckCards.Count, 1) : 0.0;
            return new DeckProgressSummary(d.Id, d.Title, deckCards.Count, mastered, learning, due, pct);
        }).ToList();

        var recentSessions = sessions.Select(s => new RecentSessionSummary(
            s.Id,
            s.DeckId.HasValue && deckLookup.TryGetValue(s.DeckId.Value, out var title) ? title : "Mixed Review",
            s.StartedAt,
            s.CompletedAt,
            s.TotalCards,
            s.CorrectAnswers,
            s.IncorrectAnswers,
            ParseSessionStatus(s.SessionStatus))).ToList();

        var frequentlyMissed = mistakes
            .OrderByDescending(m => m.OccurrenceCount)
            .ThenByDescending(m => m.LastOccurredAt)
            .Take(5)
            .ToList();

        return new DashboardAnalyticsDto(
            totalCards,
            cardsLearned,
            cardsBeingLearned,
            cardsDue,
            streak,
            overallAccuracy,
            totalAttempts,
            accuracyOverTime,
            deckProgress,
            recentSessions,
            frequentlyMissed);
    }

    private static DashboardAnalyticsDto EmptyAnalytics() => new(
        0, 0, 0, 0, 0, 0.0, 0,
        Array.Empty<AccuracyTrendPoint>(),
        Array.Empty<DeckProgressSummary>(),
        Array.Empty<RecentSessionSummary>(),
        Array.Empty<MistakeRecordDto>());

    private static int CalculateDailyStreak(IEnumerable<DateTimeOffset> reviewDates)
    {
        var days = reviewDates
            .Select(d => d.ToLocalTime().Date)
            .Distinct()
            .OrderByDescending(d => d)
            .ToList();

        if (days.Count == 0) return 0;

        var today = DateTime.Today;
        if (days[0] < today.AddDays(-1)) return 0;

        var streak = 1;
        for (var i = 1; i < days.Count; i++)
        {
            if (days[i] == days[i - 1].AddDays(-1))
            {
                streak++;
            }
            else
            {
                break;
            }
        }

        return streak;
    }

    private async Task<List<DeckIdTitleRow>> FetchDecksAsync(Guid userId, string accessToken, CancellationToken cancellationToken) =>
        await FetchAsync<DeckIdTitleRow>($"rest/v1/decks?user_id=eq.{userId}&select=id,title", accessToken, cancellationToken);

    private async Task<List<CardReviewState>> FetchReviewStatesAsync(Guid userId, string accessToken, CancellationToken cancellationToken)
    {
        var rows = await FetchAsync<ReviewStateRow>(
            $"rest/v1/card_review_states?user_id=eq.{userId}&select=id,user_id,flashcard_id,learning_status,interval_days,ease_factor,repetitions,next_review_at,last_reviewed_at,successful_reviews,failed_reviews,updated_at",
            accessToken,
            cancellationToken);

        return rows.Select(r => new CardReviewState
        {
            Id = r.Id,
            UserId = r.UserId,
            FlashcardId = r.FlashcardId,
            LearningStatus = ParseLearningStatus(r.LearningStatus),
            IntervalDays = r.IntervalDays,
            EaseFactor = r.EaseFactor,
            Repetitions = r.Repetitions,
            NextReviewAt = r.NextReviewAt,
            LastReviewedAt = r.LastReviewedAt,
            SuccessfulReviews = r.SuccessfulReviews,
            FailedReviews = r.FailedReviews,
            UpdatedAt = r.UpdatedAt
        }).ToList();
    }

    private async Task<List<T>> FetchAsync<T>(string path, string accessToken, CancellationToken cancellationToken)
    {
        using var req = _client.CreateRequest(HttpMethod.Get, path, accessToken: accessToken);
        using var resp = await _client.SendAsync(req, cancellationToken);
        if (!resp.IsSuccessStatusCode) return [];

        var json = await resp.Content.ReadAsStringAsync(cancellationToken);
        return JsonSerializer.Deserialize<List<T>>(json, JsonOptions) ?? [];
    }

    private static FlashcardDto MapFlashcard(FlashcardRow r) =>
        new(r.Id, r.DeckId, r.Question, r.Answer, SupabaseFlashcardRepository.ParseSource(r.CardSource), r.CreatedAt, r.UpdatedAt);

    private static ReviewSession MapSession(SessionRow s) => new()
    {
        Id = s.Id,
        UserId = s.UserId,
        DeckId = s.DeckId,
        StartedAt = s.StartedAt,
        CompletedAt = s.CompletedAt,
        TotalCards = s.TotalCards,
        CorrectAnswers = s.CorrectAnswers,
        IncorrectAnswers = s.IncorrectAnswers,
        SessionStatus = ParseSessionStatus(s.SessionStatus)
    };

    private static string ToDbLearningStatus(LearningStatus status) => status switch
    {
        LearningStatus.Learning => "learning",
        LearningStatus.Review => "review",
        LearningStatus.Mastered => "mastered",
        LearningStatus.Relearning => "relearning",
        _ => "new"
    };

    private static LearningStatus ParseLearningStatus(string? value) => value switch
    {
        "learning" => LearningStatus.Learning,
        "review" => LearningStatus.Review,
        "mastered" => LearningStatus.Mastered,
        "relearning" => LearningStatus.Relearning,
        _ => LearningStatus.New
    };

    private static ReviewSessionStatus ParseSessionStatus(string? value) => value switch
    {
        "completed" => ReviewSessionStatus.Completed,
        "abandoned" => ReviewSessionStatus.Abandoned,
        _ => ReviewSessionStatus.InProgress
    };

    private sealed class DeckIdTitleRow
    {
        [JsonPropertyName("id")] public Guid Id { get; set; }
        [JsonPropertyName("title")] public string Title { get; set; } = string.Empty;
    }

    private sealed class FlashcardRow
    {
        [JsonPropertyName("id")] public Guid Id { get; set; }
        [JsonPropertyName("deck_id")] public Guid DeckId { get; set; }
        [JsonPropertyName("question")] public string Question { get; set; } = string.Empty;
        [JsonPropertyName("answer")] public string Answer { get; set; } = string.Empty;
        [JsonPropertyName("card_source")] public string CardSource { get; set; } = "manual";
        [JsonPropertyName("created_at")] public DateTimeOffset CreatedAt { get; set; }
        [JsonPropertyName("updated_at")] public DateTimeOffset UpdatedAt { get; set; }
    }

    private sealed class ReviewStateRow
    {
        [JsonPropertyName("id")] public Guid Id { get; set; }
        [JsonPropertyName("user_id")] public Guid UserId { get; set; }
        [JsonPropertyName("flashcard_id")] public Guid FlashcardId { get; set; }
        [JsonPropertyName("learning_status")] public string LearningStatus { get; set; } = "new";
        [JsonPropertyName("interval_days")] public int IntervalDays { get; set; }
        [JsonPropertyName("ease_factor")] public decimal EaseFactor { get; set; }
        [JsonPropertyName("repetitions")] public int Repetitions { get; set; }
        [JsonPropertyName("next_review_at")] public DateTimeOffset NextReviewAt { get; set; }
        [JsonPropertyName("last_reviewed_at")] public DateTimeOffset? LastReviewedAt { get; set; }
        [JsonPropertyName("successful_reviews")] public int SuccessfulReviews { get; set; }
        [JsonPropertyName("failed_reviews")] public int FailedReviews { get; set; }
        [JsonPropertyName("updated_at")] public DateTimeOffset UpdatedAt { get; set; }
    }

    private sealed class SessionRow
    {
        [JsonPropertyName("id")] public Guid Id { get; set; }
        [JsonPropertyName("user_id")] public Guid UserId { get; set; }
        [JsonPropertyName("deck_id")] public Guid? DeckId { get; set; }
        [JsonPropertyName("started_at")] public DateTimeOffset StartedAt { get; set; }
        [JsonPropertyName("completed_at")] public DateTimeOffset? CompletedAt { get; set; }
        [JsonPropertyName("total_cards")] public int TotalCards { get; set; }
        [JsonPropertyName("correct_answers")] public int CorrectAnswers { get; set; }
        [JsonPropertyName("incorrect_answers")] public int IncorrectAnswers { get; set; }
        [JsonPropertyName("session_status")] public string SessionStatus { get; set; } = "in_progress";
    }

    private sealed class AttemptRow
    {
        [JsonPropertyName("is_correct")] public bool IsCorrect { get; set; }
        [JsonPropertyName("reviewed_at")] public DateTimeOffset ReviewedAt { get; set; }
    }

    private sealed class MistakeRow
    {
        [JsonPropertyName("id")] public Guid Id { get; set; }
        [JsonPropertyName("flashcard_id")] public Guid FlashcardId { get; set; }
        [JsonPropertyName("last_submitted_answer")] public string LastSubmittedAnswer { get; set; } = string.Empty;
        [JsonPropertyName("expected_answer")] public string ExpectedAnswer { get; set; } = string.Empty;
        [JsonPropertyName("occurrence_count")] public int OccurrenceCount { get; set; }
        [JsonPropertyName("last_occurred_at")] public DateTimeOffset LastOccurredAt { get; set; }
        [JsonPropertyName("resolved_at")] public DateTimeOffset? ResolvedAt { get; set; }
    }
}
