# Supabase Setup Guide

## 1. Create a Supabase Project
1. Sign in to [Supabase](https://supabase.com/) and create a new project.
2. Wait for the PostgreSQL database to finish provisioning.

## 2. Collect Project Credentials
From **Project Settings > API**:
- **Project URL** -> `SUPABASE_URL`
- **Publishable / anon key** -> `SUPABASE_PUBLISHABLE_KEY`
- **Service role key** -> `SUPABASE_SERVICE_ROLE_KEY` (server-side only; never expose to browser/React)

Copy `.env.example` to `.env` (or configure ASP.NET Core User Secrets / environment variables) and populate these values.

## 3. Execute SQL Migrations
Open **SQL Editor** in the Supabase dashboard and run each file in `database/migrations/` in order:
1. `001_initial_schema.sql`
2. `002_indexes.sql`
3. `003_rls_policies.sql`
4. `004_functions_and_triggers.sql`
5. *(Optional, dev only)* `005_optional_seed_data.sql` after replacing `v_user_id` with a real user UUID from `auth.users`.
6. `006_study_notes.sql` to enable deck-linked notes, ownership policies, and their table grants.
7. `007_authenticated_table_grants.sql` to grant the `authenticated` role the remaining table privileges required by PostgREST. RLS policies still restrict access to each user's own rows.

## 4. Verify RLS & Triggers
1. In **Authentication > Providers**, ensure Email/Password sign-up is enabled.
2. Create two test users (User A and User B).
3. Verify `public.profiles` automatically receives a row for each new user via `on_auth_user_created`.
4. Verify User A cannot query or mutate User B's rows in any table.
