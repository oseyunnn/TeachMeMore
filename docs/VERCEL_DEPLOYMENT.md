# Vercel deployment

TeachMeMore keeps its Blazor Interactive Server architecture and can be deployed on Vercel's Container Runtime using `Dockerfile.vercel`. The Container Runtime and Vercel Functions WebSocket support are currently beta features; validate availability and limits for the Vercel plan before relying on this setup.

## Deploy

1. Import the repository into Vercel. The repository's `vercel.json` defines one public `app` container service using `Dockerfile.vercel`; `react-app/` is compiled into the container during the build and is not deployed as a separate service.
2. Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in Vercel's project environment variables for each environment. Never set a service-role key for this app.
3. Ensure Vercel WebSocket support is available for the project. Blazor Interactive Server uses SignalR WebSockets for its interactive circuits.
4. Deploy and verify account creation, sign-in, deck saves, file imports, study sessions, and a reconnect after a deployment.
5. Apply Supabase migrations `001`–`004` and `006`–`007` to the project. Migration `005` is optional development seed data.

The container listens on Vercel's `PORT` environment variable. Frontend styles and the React chart bundle are built in the container; no local `.env`, `node_modules`, or build output is copied into the runtime image.

## Runtime considerations

Vercel's Container Runtime and WebSocket support are beta. WebSocket connections are pinned to an instance, but close at the configured function maximum duration; instances can also scale down. Unsaved in-memory Blazor circuit state may be lost when a connection must reconnect. TeachMeMore persists approved learning data in Supabase, but users should save their work before a reconnect.

Test a full study session and reconnect behavior in a Vercel preview deployment. If the beta limits or connection lifecycle are unsuitable for production Interactive Server circuits, host the .NET web app on an always-on ASP.NET Core service and keep Vercel for static assets or routing. Moving to a static Blazor frontend would require an intentional architecture change and is not part of this deployment setup.

References:

- [Vercel Container Runtime](https://vercel.com/docs/functions/runtimes/container)
- [Vercel WebSocket support](https://vercel.com/kb/guide/do-vercel-serverless-functions-support-websocket-connections)
- [Vercel Functions limits](https://vercel.com/docs/functions/limitations)
