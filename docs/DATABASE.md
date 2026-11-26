# TeachMeMore — Database Design

## Tables

| Table | Purpose | Primary Key | Owner / Parent |
| --- | --- | --- | --- |
| `public.profiles` | User profile metadata | `id` (`uuid`) | `auth.users(id)` |
| `public.decks` | User-owned flashcard decks | `id` (`uuid`) | `user_id -> auth.users(id)` |
| `public.flashcards` | Questions and expected answers | `id` (`uuid`) | `deck_id -> decks(id)` |
| `public.card_review_states` | Per-user SM-2 scheduling state | `id` (`uuid`) | `user_id`, `flashcard_id` |
| `public.review_sessions` | Study session records | `id` (`uuid`) | `user_id`, optional `deck_id` |
| `public.review_attempts` | Individual answer submissions | `id` (`uuid`) | `user_id`, `flashcard_id`, `session_id` |
| `public.mistake_records` | Recurring incorrect responses | `id` (`uuid`) | `user_id`, `flashcard_id` |

## Key Constraints & Design Decisions

- **Strict Per-User Isolation**: All 7 tables have Row Level Security (RLS) enabled in `003_rls_policies.sql`. Both `USING` and `WITH CHECK` validate ownership via `auth.uid()`. Child records (`flashcards`, `card_review_states`, `review_attempts`, `mistake_records`) verify ownership of their parent `decks` / `flashcards`.
- **Future Shared-Deck Readiness**: `card_review_states` is keyed by `(user_id, flashcard_id)` rather than storing scheduling fields directly on `flashcards`. This allows multiple users to have independent spaced-repetition schedules if shared decks are added later.
- **Calculated Analytics**: Dashboard metrics (accuracy, streak, due counts, learned counts) are derived from `card_review_states`, `review_sessions`, and `review_attempts` rather than redundant counters.
