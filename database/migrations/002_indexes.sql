-- ============================================================================
-- TeachMeMore — 002_indexes.sql
-- Query performance indexes for user lookups, due cards, and study history
-- ============================================================================

-- Decks by owner
CREATE INDEX IF NOT EXISTS idx_decks_user_id
    ON public.decks (user_id, created_at DESC);

-- Flashcards by deck
CREATE INDEX IF NOT EXISTS idx_flashcards_deck_id
    ON public.flashcards (deck_id, created_at ASC);

-- Due-card queries & learning status filtering
CREATE INDEX IF NOT EXISTS idx_card_review_states_user_due
    ON public.card_review_states (user_id, next_review_at ASC);

CREATE INDEX IF NOT EXISTS idx_card_review_states_user_status
    ON public.card_review_states (user_id, learning_status);

CREATE INDEX IF NOT EXISTS idx_card_review_states_flashcard_id
    ON public.card_review_states (flashcard_id);

-- Study sessions history
CREATE INDEX IF NOT EXISTS idx_review_sessions_user_started
    ON public.review_sessions (user_id, started_at DESC);

CREATE INDEX IF NOT EXISTS idx_review_sessions_deck_id
    ON public.review_sessions (deck_id);

-- Review attempts for analytics and streaks
CREATE INDEX IF NOT EXISTS idx_review_attempts_user_reviewed
    ON public.review_attempts (user_id, reviewed_at DESC);

CREATE INDEX IF NOT EXISTS idx_review_attempts_session_id
    ON public.review_attempts (session_id);

CREATE INDEX IF NOT EXISTS idx_review_attempts_flashcard_id
    ON public.review_attempts (flashcard_id);

-- Mistake review list queries (unresolved mistakes first, most recent)
CREATE INDEX IF NOT EXISTS idx_mistake_records_user_unresolved
    ON public.mistake_records (user_id, resolved_at, last_occurred_at DESC);
