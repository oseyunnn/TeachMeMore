# TeachMeMore

> "Turn your notes into knowledge that lasts."

TeachMeMore is a full-stack flashcard and spaced-repetition learning web application built with **Blazor Web App (.NET 10, Interactive Server)**, **Tailwind CSS**, **React 19** (for isolated interactive visualizations), and **Supabase** (PostgreSQL, Auth, Row Level Security).

Students can import PDF, PPTX, DOCX, and TXT study materials, review and edit extracted text, then save notes and approved flashcards to a deck. Scanned PDFs are identified but require OCR, which is not currently supported.

For Vercel container deployment notes, including Interactive Server WebSocket limitations, see [Vercel deployment](docs/VERCEL_DEPLOYMENT.md).

## Documentation
- [Technical Architecture](docs/ARCHITECTURE.md)
- [Database Design](docs/DATABASE.md)
- [Entity Relationship Diagram](database/schema/erd.md)
- [Supabase Setup](docs/SUPABASE_SETUP.md)
- [UI Design System](docs/UI_DESIGN_SYSTEM.md)
- [Development Guide](docs/DEVELOPMENT_GUIDE.md)

## Quick Start
1. Copy `.env.example` to `.env` and fill in your Supabase credentials.
2. Run the SQL migrations in `database/migrations/` in order (`001` through `007`) in your Supabase SQL Editor. Migration `005` is development-only and optional.
3. Build frontend assets: `npm --prefix react-app install && npm --prefix react-app run build:all`.
4. Build and run the app: `dotnet run --project src/TeachMeMore.Web/TeachMeMore.Web.csproj`.
