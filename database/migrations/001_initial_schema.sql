-- ============================================================================
-- TeachMeMore — 001_initial_schema.sql
-- Foundational relational schema for Supabase PostgreSQL
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. User Profiles (1:1 with auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name text,
    avatar_url text,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.profiles IS 'User profile metadata linked 1:1 to Supabase auth.users.';

-- 2. Decks
CREATE TABLE IF NOT EXISTS public.decks (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title text NOT NULL CHECK (char_length(trim(title)) > 0 AND char_length(title) <= 200),
    description text,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.decks IS 'Flashcard decks owned by individual users.';

-- 3. Flashcards
CREATE TABLE IF NOT EXISTS public.flashcards (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    deck_id uuid NOT NULL REFERENCES public.decks(id) ON DELETE CASCADE,
    question text NOT NULL CHECK (char_length(trim(question)) > 0),
    answer text NOT NULL CHECK (char_length(trim(answer)) > 0),
    card_source text NOT NULL DEFAULT 'manual'
        CHECK (card_source IN ('manual', 'notes_generated', 'imported')),
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.flashcards IS 'Question-and-answer flashcards belonging to a deck.';

-- 4. Card Review States (per-user spaced repetition state for each flashcard)
CREATE TABLE IF NOT EXISTS public.card_review_states (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    flashcard_id uuid NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
    learning_status text NOT NULL DEFAULT 'new'
        CHECK (learning_status IN ('new', 'learning', 'review', 'mastered', 'relearning')),
    interval_days integer NOT NULL DEFAULT 0 CHECK (interval_days >= 0),
    ease_factor numeric(4, 2) NOT NULL DEFAULT 2.50 CHECK (ease_factor >= 1.30),
    repetitions integer NOT NULL DEFAULT 0 CHECK (repetitions >= 0),
    next_review_at timestamptz NOT NULL DEFAULT now(),
    last_reviewed_at timestamptz,
    successful_reviews integer NOT NULL DEFAULT 0 CHECK (successful_reviews >= 0),
    failed_reviews integer NOT NULL DEFAULT 0 CHECK (failed_reviews >= 0),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_card_review_states_user_flashcard UNIQUE (user_id, flashcard_id)
);

COMMENT ON TABLE public.card_review_states IS 'Independent SM-2 spaced-repetition scheduling state per user and flashcard.';

-- 5. Review Sessions
CREATE TABLE IF NOT EXISTS public.review_sessions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    deck_id uuid REFERENCES public.decks(id) ON DELETE SET NULL,
    started_at timestamptz NOT NULL DEFAULT now(),
    completed_at timestamptz,
    total_cards integer NOT NULL DEFAULT 0 CHECK (total_cards >= 0),
    correct_answers integer NOT NULL DEFAULT 0 CHECK (correct_answers >= 0),
    incorrect_answers integer NOT NULL DEFAULT 0 CHECK (incorrect_answers >= 0),
    session_status text NOT NULL DEFAULT 'in_progress'
        CHECK (session_status IN ('in_progress', 'completed', 'abandoned'))
);

COMMENT ON TABLE public.review_sessions IS 'Individual study sessions initiated by a user.';

-- 6. Review Attempts
CREATE TABLE IF NOT EXISTS public.review_attempts (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    flashcard_id uuid NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
    session_id uuid REFERENCES public.review_sessions(id) ON DELETE SET NULL,
    submitted_answer text NOT NULL,
    expected_answer text NOT NULL,
    is_correct boolean NOT NULL,
    reviewed_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.review_attempts IS 'Immutable log of individual flashcard answer submissions and evaluations.';

-- 7. Mistake Records
CREATE TABLE IF NOT EXISTS public.mistake_records (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    flashcard_id uuid NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
    last_submitted_answer text NOT NULL,
    expected_answer text NOT NULL,
    occurrence_count integer NOT NULL DEFAULT 1 CHECK (occurrence_count >= 1),
    last_occurred_at timestamptz NOT NULL DEFAULT now(),
    resolved_at timestamptz,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_mistake_records_user_flashcard UNIQUE (user_id, flashcard_id)
);

COMMENT ON TABLE public.mistake_records IS 'Tracks recurring incorrect answers per user and flashcard for targeted review.';
