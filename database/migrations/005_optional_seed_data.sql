-- ============================================================================
-- TeachMeMore — 005_optional_seed_data.sql
-- DEVELOPMENT-ONLY seed template. Do NOT run in production.
-- Replace the target user UUID with an actual user ID from auth.users.
-- ============================================================================

DO $$
DECLARE
    v_user_id uuid := '00000000-0000-0000-0000-000000000000';
    v_deck_id uuid;
BEGIN
    IF NOT EXISTS (SELECT 1 FROM auth.users WHERE id = v_user_id) THEN
        RAISE NOTICE 'Skipping seed: replace v_user_id with a valid auth.users.id first.';
        RETURN;
    END IF;

    INSERT INTO public.decks (user_id, title, description)
    VALUES (
        v_user_id,
        'Biology: Cellular Processes',
        'Sample development deck covering cellular respiration and photosynthesis.'
    )
    RETURNING id INTO v_deck_id;

    INSERT INTO public.flashcards (deck_id, question, answer, card_source)
    VALUES
        (v_deck_id, 'What process converts light energy into chemical energy in plants?', 'Photosynthesis', 'manual'),
        (v_deck_id, 'Which organelle is the primary site of ATP synthesis in eukaryotic cells?', 'Mitochondria', 'manual'),
        (v_deck_id, 'What molecule serves as the primary energy currency of the cell?', 'ATP', 'manual');
END;
$$;
