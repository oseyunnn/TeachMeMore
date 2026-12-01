# TeachMeMore — Technical Architecture

> "Turn your notes into knowledge that lasts."

## 1. Architectural Overview

TeachMeMore follows a clean, layered .NET 10 architecture paired with an isolated React/TypeScript island bundle and Tailwind CSS design system:

- **`TeachMeMore.Core`**: Domain entities (`Profile`, `Deck`, `StudyNote`, `Flashcard`, `CardReviewState`, `ReviewSession`, `ReviewAttempt`, `MistakeRecord`), enums, interfaces, DTOs, and domain exceptions. Zero dependencies on UI or infrastructure.
- **`TeachMeMore.Application`**: Business logic services (SM-2 spaced-repetition scheduler, strict answer evaluator, mistake diff analyzer, notes-to-cards generator, analytics calculator, JSON deck import/export, and the study-material extraction contract).
- **`TeachMeMore.Infrastructure`**: Supabase integration (PostgreSQL/PostgREST data access, Supabase Auth session management, storage, configuration) and server-side PDF, DOCX, PPTX, and TXT text extraction.
- **`TeachMeMore.Web`**: Blazor Web App (Interactive Server) hosting the application shell, routing, navigation, forms, and interactive study UI.
- **`react-app/`**: Isolated React 19 + TypeScript + Vite workspace producing an ES module bundle (`wwwroot/react/teachmemore-react.js`) for specialized interactive visualizations (e.g., Recharts analytics charts).

## 2. Explicit Blazor Hosting Model Decision

### Options Evaluated
1. **Blazor Server / Interactive Server**: UI events and rendering run on the server over a SignalR WebSocket circuit. Server-side services can securely hold configuration and talk to Supabase without exposing privileged credentials to the browser.
2. **Blazor WebAssembly / Interactive WebAssembly**: Runs .NET IL in the browser. Requires downloading the .NET runtime, managing JWTs/refresh tokens in browser storage, and restricts all data access to browser-safe client calls.
3. **Blazor Web App (Unified)**: Supports Static SSR, Interactive Server, Interactive WebAssembly, or Interactive Auto.

### Decision: Blazor Web App with Global Interactive Server
- **Project template**: `blazor` (.NET 10.0) with `--interactivity Server`
- **Rendering mode**: Global `InteractiveServer` configured in `App.razor` (`<Routes @rendermode="InteractiveServer" />` and `<HeadOutlet @rendermode="InteractiveServer" />`). No mixed/random rendering modes.
- **Why this fits TeachMeMore**:
  - Instant initial load without shipping a large WebAssembly runtime to students.
  - Business logic (strict answer evaluation, SM-2 scheduling, notes parsing) executes reliably on the server and is directly unit-testable in .NET.
  - Keeps privileged Supabase configuration (`SUPABASE_SERVICE_ROLE_KEY`, if ever needed for admin tasks) strictly on the server while user-scoped operations pass the authenticated user's Supabase JWT so PostgreSQL RLS enforces isolation.

## 3. React Integration Boundary

- **Blazor owns**: Application shell, routing, navigation, authentication flows, forms, deck/flashcard CRUD, study session state, and general UI.
- **React owns**: Isolated, data-driven interactive visualizations (such as `AccuracyTrendChart` powered by Recharts) mounted inside `<ReactIsland />`.
- **Integration contract**:
  - Blazor serializes props as JSON and passes them to `wwwroot/js/react-bridge.js`.
  - React emits events back to Blazor via `[JSInvokable] HandleReactEventAsync`.
  - `ReactIsland.razor` implements `IAsyncDisposable` and calls `unmount` on disposal to prevent memory leaks.
  - React never duplicates routing, authentication, or global state.

## 4. Tailwind CSS Setup

- Single `tailwind.config.js` at the repository root scans both `src/TeachMeMore.Web/**/*.{razor,html,cshtml}` and `react-app/src/**/*.{ts,tsx}`.
- Source stylesheet: `src/TeachMeMore.Web/Styles/app.input.css`.
- Compiled output: `src/TeachMeMore.Web/wwwroot/css/app.css`.
- Bootstrap has been completely removed.

## 5. Supabase Integration Plan

- Configuration is bound from environment variables (`SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, and server-only `SUPABASE_SERVICE_ROLE_KEY`).
- All user data is stored in Supabase PostgreSQL with Row Level Security (RLS) enabled on every user-owned table.
- No raw database queries are placed in Blazor components; all persistence goes through `TeachMeMore.Infrastructure` repositories behind `TeachMeMore.Core` interfaces.
- Deck-linked study notes are protected by the ownership policies in `database/migrations/006_study_notes.sql`.

## 6. Execution Roadmap

- **Phase 1**: Architecture & Project Initialization *(Current)*
- **Phase 2**: Database Foundation & SQL Migrations *(Current)*
- **Phase 3**: Supabase Connection & Authentication
- **Phase 4**: Application Shell & Design System
- **Phase 5**: Deck & Flashcard Management
- **Phase 6**: Notes-to-Cards Generation
- **Phase 7**: Study Engine & Strict Answer Checking
- **Phase 8**: Spaced Repetition & Mistake Review
- **Phase 9**: Analytics & Progress Dashboard
- **Phase 10**: JSON Import/Export, Testing & Polish
