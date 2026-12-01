-- User-owned source notes saved alongside a flashcard deck.
CREATE TABLE IF NOT EXISTS public.study_notes (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    deck_id uuid NOT NULL REFERENCES public.decks(id) ON DELETE CASCADE,
    title text NOT NULL CHECK (char_length(trim(title)) > 0 AND char_length(title) <= 200),
    content text NOT NULL CHECK (char_length(trim(content)) > 0 AND char_length(content) <= 200000),
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_study_notes_user_deck_created
    ON public.study_notes (user_id, deck_id, created_at DESC);

ALTER TABLE public.study_notes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "study_notes_select_own" ON public.study_notes;
CREATE POLICY "study_notes_select_own"
    ON public.study_notes FOR SELECT
    TO authenticated
    USING (user_id = auth.uid());

DROP POLICY IF EXISTS "study_notes_insert_own_deck" ON public.study_notes;
CREATE POLICY "study_notes_insert_own_deck"
    ON public.study_notes FOR INSERT
    TO authenticated
    WITH CHECK (
        user_id = auth.uid()
        AND EXISTS (
            SELECT 1 FROM public.decks d
            WHERE d.id = study_notes.deck_id AND d.user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "study_notes_update_own_deck" ON public.study_notes;
CREATE POLICY "study_notes_update_own_deck"
    ON public.study_notes FOR UPDATE
    TO authenticated
    USING (user_id = auth.uid())
    WITH CHECK (
        user_id = auth.uid()
        AND EXISTS (
            SELECT 1 FROM public.decks d
            WHERE d.id = study_notes.deck_id AND d.user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "study_notes_delete_own" ON public.study_notes;
CREATE POLICY "study_notes_delete_own"
    ON public.study_notes FOR DELETE
    TO authenticated
    USING (user_id = auth.uid());

GRANT SELECT, INSERT, UPDATE, DELETE
    ON TABLE public.study_notes
    TO authenticated;

DROP TRIGGER IF EXISTS trg_study_notes_updated_at ON public.study_notes;
CREATE TRIGGER trg_study_notes_updated_at
    BEFORE UPDATE ON public.study_notes
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
