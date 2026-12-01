-- Grant the authenticated role the table privileges required by PostgREST.
-- Row Level Security policies remain responsible for restricting each user's rows.
-- Study notes are optional for deck creation and may not exist until migration 006.

GRANT USAGE ON SCHEMA public TO authenticated;

GRANT SELECT, INSERT, UPDATE
    ON TABLE public.profiles
    TO authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE
    ON TABLE
        public.decks,
        public.flashcards,
        public.card_review_states,
        public.review_sessions,
        public.mistake_records
    TO authenticated;

GRANT SELECT, INSERT
    ON TABLE public.review_attempts
    TO authenticated;

DO $$
BEGIN
    IF to_regclass('public.study_notes') IS NOT NULL THEN
        EXECUTE 'GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.study_notes TO authenticated';
    END IF;
END;
$$;
