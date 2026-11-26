-- ============================================================================
-- TeachMeMore — 003_rls_policies.sql
-- Row Level Security (RLS) for strict per-user data isolation
-- ============================================================================

-- Enable RLS on every user-owned table
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.decks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.card_review_states ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.review_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.review_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mistake_records ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- 1. profiles
-- ----------------------------------------------------------------------------
CREATE POLICY "profiles_select_own"
    ON public.profiles FOR SELECT
    TO authenticated
    USING (id = auth.uid());

CREATE POLICY "profiles_insert_own"
    ON public.profiles FOR INSERT
    TO authenticated
    WITH CHECK (id = auth.uid());

CREATE POLICY "profiles_update_own"
    ON public.profiles FOR UPDATE
    TO authenticated
    USING (id = auth.uid())
    WITH CHECK (id = auth.uid());

-- ----------------------------------------------------------------------------
-- 2. decks
-- ----------------------------------------------------------------------------
CREATE POLICY "decks_select_own"
    ON public.decks FOR SELECT
    TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "decks_insert_own"
    ON public.decks FOR INSERT
    TO authenticated
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "decks_update_own"
    ON public.decks FOR UPDATE
    TO authenticated
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "decks_delete_own"
    ON public.decks FOR DELETE
    TO authenticated
    USING (user_id = auth.uid());

-- ----------------------------------------------------------------------------
-- 3. flashcards (ownership verified via parent deck)
-- ----------------------------------------------------------------------------
CREATE POLICY "flashcards_select_own_deck"
    ON public.flashcards FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.decks d
            WHERE d.id = flashcards.deck_id AND d.user_id = auth.uid()
        )
    );

CREATE POLICY "flashcards_insert_own_deck"
    ON public.flashcards FOR INSERT
    TO authenticated
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.decks d
            WHERE d.id = flashcards.deck_id AND d.user_id = auth.uid()
        )
    );

CREATE POLICY "flashcards_update_own_deck"
    ON public.flashcards FOR UPDATE
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.decks d
            WHERE d.id = flashcards.deck_id AND d.user_id = auth.uid()
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.decks d
            WHERE d.id = flashcards.deck_id AND d.user_id = auth.uid()
        )
    );

CREATE POLICY "flashcards_delete_own_deck"
    ON public.flashcards FOR DELETE
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.decks d
            WHERE d.id = flashcards.deck_id AND d.user_id = auth.uid()
        )
    );

-- ----------------------------------------------------------------------------
-- 4. card_review_states
-- ----------------------------------------------------------------------------
CREATE POLICY "card_review_states_select_own"
    ON public.card_review_states FOR SELECT
    TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "card_review_states_insert_own"
    ON public.card_review_states FOR INSERT
    TO authenticated
    WITH CHECK (
        user_id = auth.uid()
        AND EXISTS (
            SELECT 1 FROM public.flashcards f
            JOIN public.decks d ON d.id = f.deck_id
            WHERE f.id = card_review_states.flashcard_id AND d.user_id = auth.uid()
        )
    );

CREATE POLICY "card_review_states_update_own"
    ON public.card_review_states FOR UPDATE
    TO authenticated
    USING (user_id = auth.uid())
    WITH CHECK (
        user_id = auth.uid()
        AND EXISTS (
            SELECT 1 FROM public.flashcards f
            JOIN public.decks d ON d.id = f.deck_id
            WHERE f.id = card_review_states.flashcard_id AND d.user_id = auth.uid()
        )
    );

CREATE POLICY "card_review_states_delete_own"
    ON public.card_review_states FOR DELETE
    TO authenticated
    USING (user_id = auth.uid());

-- ----------------------------------------------------------------------------
-- 5. review_sessions
-- ----------------------------------------------------------------------------
CREATE POLICY "review_sessions_select_own"
    ON public.review_sessions FOR SELECT
    TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "review_sessions_insert_own"
    ON public.review_sessions FOR INSERT
    TO authenticated
    WITH CHECK (
        user_id = auth.uid()
        AND (
            deck_id IS NULL
            OR EXISTS (
                SELECT 1 FROM public.decks d
                WHERE d.id = review_sessions.deck_id AND d.user_id = auth.uid()
            )
        )
    );

CREATE POLICY "review_sessions_update_own"
    ON public.review_sessions FOR UPDATE
    TO authenticated
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "review_sessions_delete_own"
    ON public.review_sessions FOR DELETE
    TO authenticated
    USING (user_id = auth.uid());

-- ----------------------------------------------------------------------------
-- 6. review_attempts
-- ----------------------------------------------------------------------------
CREATE POLICY "review_attempts_select_own"
    ON public.review_attempts FOR SELECT
    TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "review_attempts_insert_own"
    ON public.review_attempts FOR INSERT
    TO authenticated
    WITH CHECK (
        user_id = auth.uid()
        AND EXISTS (
            SELECT 1 FROM public.flashcards f
            JOIN public.decks d ON d.id = f.deck_id
            WHERE f.id = review_attempts.flashcard_id AND d.user_id = auth.uid()
        )
    );

-- ----------------------------------------------------------------------------
-- 7. mistake_records
-- ----------------------------------------------------------------------------
CREATE POLICY "mistake_records_select_own"
    ON public.mistake_records FOR SELECT
    TO authenticated
    USING (user_id = auth.uid());

CREATE POLICY "mistake_records_insert_own"
    ON public.mistake_records FOR INSERT
    TO authenticated
    WITH CHECK (
        user_id = auth.uid()
        AND EXISTS (
            SELECT 1 FROM public.flashcards f
            JOIN public.decks d ON d.id = f.deck_id
            WHERE f.id = mistake_records.flashcard_id AND d.user_id = auth.uid()
        )
    );

CREATE POLICY "mistake_records_update_own"
    ON public.mistake_records FOR UPDATE
    TO authenticated
    USING (user_id = auth.uid())
    WITH CHECK (
        user_id = auth.uid()
        AND EXISTS (
            SELECT 1 FROM public.flashcards f
            JOIN public.decks d ON d.id = f.deck_id
            WHERE f.id = mistake_records.flashcard_id AND d.user_id = auth.uid()
        )
    );

CREATE POLICY "mistake_records_delete_own"
    ON public.mistake_records FOR DELETE
    TO authenticated
    USING (user_id = auth.uid());
