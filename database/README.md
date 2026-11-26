# TeachMeMore Database Migrations

## Execution Order

Run the SQL files in `database/migrations/` in exact numerical order in the Supabase SQL Editor (or via `supabase db push` / `psql`):

1. `001_initial_schema.sql` — Tables, primary keys, foreign keys, check constraints, and unique constraints.
2. `002_indexes.sql` — Performance indexes for user ownership, due-card queries, study history, and mistakes.
3. `003_rls_policies.sql` — Enables Row Level Security on all 7 tables and defines `auth.uid()` ownership policies (`SELECT`, `INSERT`, `UPDATE`, `DELETE`).
4. `004_functions_and_triggers.sql` — `set_updated_at()` triggers and `handle_new_user()` profile initialization trigger.
5. `005_optional_seed_data.sql` — **Development-only** sample data template (skips automatically unless `v_user_id` is replaced with a real `auth.users.id`).

## Post-Execution Verification

- Confirm all 7 tables appear under `public` in Supabase Table Editor.
- Confirm RLS is enabled (lock icon active) on every table.
- Test with two separate authenticated users (User A and User B) to verify User A cannot read, insert into, update, or delete User B's decks, flashcards, review states, sessions, attempts, or mistake records.
