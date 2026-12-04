# TeachMeMore

> Turn your notes into knowledge that lasts.

TeachMeMore is a student-focused study application for organizing course material, creating editable flashcards, and building long-term recall through typed active-recall practice and spaced repetition. It combines a Blazor/.NET application with a small React visualization bundle and Supabase for authentication and persistent data.

The interface supports public Home and About pages, plus authenticated student workspaces for decks, notes, study sessions, mistake review, forgetting alerts, and progress analytics.

## Contents

- [Features](#features)
- [Technology](#technology)
- [Architecture](#architecture)
- [Why Blazor Interactive Server](#why-blazor-interactive-server)
- [Data and security](#data-and-security)
- [Run locally](#run-locally)
- [Development workflow](#development-workflow)
- [Build and test](#build-and-test)
- [Deployment](#deployment)
- [Current limitations](#current-limitations)
- [Repository layout](#repository-layout)
- [Further documentation](#further-documentation)

## Features

- Create, edit, organize, and back up flashcard decks.
- Import up to five PDF, PPTX, DOCX, or TXT files at a time (20 MB per file), edit extracted text, and review generated card drafts before saving.
- Study with typed question-to-answer recall, spelling and punctuation tolerance, answer feedback, self-marked hard recalls, and spaced-repetition scheduling.
- Re-queue missed cards during a session so students can try them again.
- Review mistakes and cards due for review; inspect progress through dashboard and analytics views.
- Manage account details and password settings.
- Use a responsive interface with public pages that do not require an account.

Generated cards are drafts for students to inspect and edit; they are not a substitute for checking course material for accuracy.

## Technology

| Area | Technology | Role |
| --- | --- | --- |
| Web application | Blazor Web App, .NET 10, Interactive Server | Routing, authentication flows, forms, study workflows, and application UI |
| Domain and application logic | C# / .NET | Learning models, repository contracts, answer evaluation, card scheduling, and note-to-card generation |
| Persistence and authentication | Supabase Auth, PostgreSQL, PostgREST, Row Level Security | User accounts and durable student data |
| Styling | Tailwind CSS | Generates the shared application stylesheet from Razor and React source |
| Visualizations | React 19, TypeScript, Vite, Recharts | Isolated interactive charts embedded in the Blazor UI |
| Tests | xUnit | Unit and integration test projects |

## Architecture

The application uses a layered .NET structure. UI components call application services and repository interfaces; Supabase-specific HTTP and document parsing live in the infrastructure project.

```text
Browser
  └── Blazor Interactive Server UI
       ├── TeachMeMore.Core contracts and domain models
       ├── TeachMeMore.Application learning logic
       └── TeachMeMore.Infrastructure
            ├── Supabase Auth and PostgREST HTTP requests
            └── PDF / DOCX / PPTX / TXT text extraction

React visualization island ── JavaScript interop ── Blazor
```

### .NET projects

- **`TeachMeMore.Core`** contains domain entities, DTOs, enums, and interfaces. It has no dependency on the web UI or Supabase implementation.
- **`TeachMeMore.Application`** contains application logic such as answer evaluation, spaced-repetition scheduling, mistake highlighting, and notes-to-cards generation.
- **`TeachMeMore.Infrastructure`** implements authentication and repository contracts with Supabase HTTP APIs, and extracts text from supported document formats.
- **`TeachMeMore.Web`** hosts the Blazor UI, routing, session state, and JavaScript interop.

### React integration

React is not a second application or a separately deployed service. `react-app/` builds a static ES module bundle into the Blazor app's `wwwroot` directory. Blazor mounts specific React components through `ReactIsland.razor` and `wwwroot/js/react-bridge.js`; the current use is interactive data visualization. React does not own application routes, authentication, or data persistence.

Tailwind scans Razor and React source, then writes the generated stylesheet to `src/TeachMeMore.Web/wwwroot/css/app.css`.

### Database request flow

1. A student authenticates through Supabase Auth.
2. Blazor server-side services make HTTP requests to Supabase Auth or PostgREST using the configured project URL and publishable key.
3. For user-owned operations, the signed-in user's access token is sent as the bearer token.
4. PostgreSQL Row Level Security policies enforce which records that user can access.

Repository implementations in `TeachMeMore.Infrastructure` own persistence. Razor components do not issue SQL or call PostgREST directly.

## Why Blazor Interactive Server

The application uses the Blazor Web App's **Interactive Server** render mode. The server renders the UI and handles component events over a SignalR circuit; the browser does not download and run a .NET WebAssembly application.

This model fits the current product because it:

- Keeps Supabase calls and session-aware application services on the server.
- Reuses the same C# business logic for UI workflows and .NET tests.
- Avoids shipping a .NET WebAssembly runtime to students.
- Keeps database access governed by authenticated user tokens and RLS rather than duplicating authentication and repository logic in browser code.

WebAssembly was not selected because the product currently has no requirement for offline-first operation or client-side .NET execution. A WebAssembly version would need a deliberately designed browser authentication/token lifecycle and client-safe data access; it is not a drop-in rendering-mode switch.

Interactive Server has operational tradeoffs: the browser needs a live connection for interactive components, each active user holds server-side circuit state, and reconnects can interrupt unsaved transient UI state. Hosting must support SignalR/WebSockets and an appropriate connection lifecycle. Persist important work before navigating away or when a deployment may interrupt a session.

## Data and security

### Supabase setup

Create a Supabase project and configure:

- `SUPABASE_URL` — the project URL.
- `SUPABASE_PUBLISHABLE_KEY` — the project's publishable key (or legacy anon key).

The application currently needs these two values. **Do not add a service-role key to the app's environment.** The publishable key is not a substitute for authorization: keep Row Level Security enabled and apply the repository's policies.

Configure email/password sign-up in Supabase Authentication if using the account registration flow.

### Database migrations

Run the SQL files in `database/migrations/` in order using the Supabase SQL Editor:

1. `001_initial_schema.sql`
2. `002_indexes.sql`
3. `003_rls_policies.sql`
4. `004_functions_and_triggers.sql`
5. `006_study_notes.sql`
6. `007_authenticated_table_grants.sql`

`005_optional_seed_data.sql` is development-only and optional. Read its instructions and replace the sample user ID before running it. Do not apply it to production as-is.

RLS policies are part of the application security boundary. Do not disable them to resolve access errors; verify that migrations were applied and that requests use the signed-in user's token.

## Run locally

### Prerequisites

- .NET 10 SDK
- Node.js 22 or later, with npm
- A Supabase project for sign-in and persisted application data

### 1. Configure Supabase

From the repository root, copy `.env.example` to `.env` and set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`. The app's `DotEnvLoader` looks for `.env` in the current directory and parent directories when it starts.

Keep `.env` out of source control. Environment variables already set by your shell or host take precedence over values loaded from `.env`. The same two Supabase settings can also be supplied through your hosting provider or ASP.NET Core configuration.

### 2. Apply migrations

Apply the migrations described in [Database migrations](#database-migrations) to your Supabase project. Confirm that email/password authentication is enabled if you want to register users from the app.

### 3. Build frontend assets

From the repository root:

```bash
npm ci --prefix react-app
npm --prefix react-app run build:all
```

This builds the Tailwind stylesheet and React chart bundle used by the web app.

### 4. Build and run the web app

```bash
dotnet restore TeachMeMore.slnx
dotnet build TeachMeMore.slnx
dotnet run --project src/TeachMeMore.Web/TeachMeMore.Web.csproj
```

Open the address printed by ASP.NET Core. The included development launch profile uses `http://localhost:5187`.

Without valid Supabase configuration, the application can start, but account and data operations will not work.

## Development workflow

Run these commands in separate terminals from the repository root:

```bash
# Terminal 1: regenerate Tailwind CSS when source styles change
npm --prefix react-app run css:watch

# Terminal 2: rebuild the React visualization bundle when React source changes
npm --prefix react-app run dev

# Terminal 3: run the Blazor app with .NET watch
dotnet watch --project src/TeachMeMore.Web/TeachMeMore.Web.csproj
```

`npm run dev` in `react-app/` is a Vite build-watch command, not a standalone React development server.

## Build and test

Build the full .NET solution:

```bash
dotnet build TeachMeMore.slnx
```

Run all test projects:

```bash
dotnet test TeachMeMore.slnx
```

Run only the unit-test project:

```bash
dotnet test tests/TeachMeMore.UnitTests/TeachMeMore.UnitTests.csproj
```

The frontend package currently provides build scripts but no separate npm test script. Build it with:

```bash
npm --prefix react-app run build:all
```

## Deployment

The repository includes a Vercel Container Runtime configuration and `Dockerfile.vercel`. The container build compiles the React and Tailwind assets, publishes the .NET app, and listens on Vercel's `PORT`.

TeachMeMore uses Interactive Server, so verify that the deployment supports the required WebSocket/SignalR behavior and connection lifetime. Vercel's Container Runtime and WebSocket capabilities are beta and may have lifecycle constraints; test reconnects and study sessions in a preview deployment before relying on it for production.

Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in the deployment environment, apply the database migrations to the intended Supabase project, and keep RLS enabled. See [Vercel deployment](docs/VERCEL_DEPLOYMENT.md) for deployment details and runtime considerations.

## Current limitations

- Scanned PDFs require OCR, which is not currently supported.
- Legacy `.doc` and `.ppt` files must be converted to DOCX and PPTX.
- Deck backup currently targets TeachMeMore's JSON format; it is not an Anki or CSV importer.
- Interactive Server requires a live connection for interactive features; unsaved circuit state is not a durable store.

## Repository layout

```text
database/
  migrations/              Supabase schema, grants, triggers, and RLS
  schema/                  Database diagrams
docs/                      Architecture, database, setup, design, and deployment guides
react-app/                 React/TypeScript visualization bundle and npm scripts
src/
  TeachMeMore.Core/        Domain types and contracts
  TeachMeMore.Application/ Learning and scheduling logic
  TeachMeMore.Infrastructure/ Supabase repositories and document extraction
  TeachMeMore.Web/         Blazor UI and static assets
tests/
  TeachMeMore.UnitTests/
  TeachMeMore.IntegrationTests/
```

## Further documentation

- [Technical architecture](docs/ARCHITECTURE.md)
- [Development guide](docs/DEVELOPMENT_GUIDE.md)
- [Database design](docs/DATABASE.md)
- [Supabase setup](docs/SUPABASE_SETUP.md)
- [Entity relationship diagram](database/schema/erd.md)
- [UI design system](docs/UI_DESIGN_SYSTEM.md)
- [Vercel deployment](docs/VERCEL_DEPLOYMENT.md)
