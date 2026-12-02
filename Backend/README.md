# EcoSync backend

This is the Express API for the Next.js frontend in the repository root.

## Requirements

- Node.js 20 or newer
- MongoDB Community Server running locally, or a MongoDB Atlas connection URI

## Setup

```powershell
cd Backend
npm install
Copy-Item .env.example .env
```

Set `MONGODB_URI` in `.env` to your local MongoDB URI or Atlas URI. Generate a private JWT key instead of using the example placeholder, for example:

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
```

Put the generated value in `JWT_SECRET`. Do not commit `.env`. Set `FRONTEND_ORIGIN` to the frontend origin(s), comma-separated when needed. Start the server with `npm run dev`. The API listens on `http://localhost:4000`.

From the repository root, set `NEXT_PUBLIC_API_URL=http://localhost:4000` in `.env.local`, then run `npm run dev`. Match `localhost` or `127.0.0.1` consistently between the browser frontend URL and API URL so the browser session cookie remains same-site. The API uses an HttpOnly cookie for browser sessions and accepts bearer tokens for API clients. Cookies are secure-only by default in production; set `COOKIE_SECURE=true` when serving over HTTPS.

## API

All JSON endpoints are under `/api`. Except for health and authentication entry points, requests require a valid session cookie or `Authorization: Bearer <token>`.

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | API/MongoDB readiness |
| POST | `/auth/register` | Create account (`name`, `email`, `password`) |
| POST | `/auth/login` | Sign in (`email`, `password`) |
| POST | `/auth/logout` | Clear browser session |
| GET | `/auth/me` | Current signed-in user |
| GET, PATCH | `/profile` | Read or update profile and settings |
| GET, POST | `/tasks` | List or create tasks |
| GET, PATCH, DELETE | `/tasks/:id` | Read, update, or delete an owned task |
| GET, POST | `/automations` | List or create an owned automation |
| GET, PATCH, DELETE | `/automations/:id` | Read, update, or delete an owned automation |

Task statuses are `todo`, `in_progress`, and `done`. All task and automation queries are scoped to the authenticated user. Request bodies are validated, passwords are hashed with bcrypt, and errors use JSON responses.

The current EcoSync frontend has an automation creation form and energy/settings screens, but no task list or task editor. Its automation form and profile/settings are connected to Mongo-backed endpoints; task CRUD is provided as a separate REST API without pretending an automation is a task. Energy readings, chart values, and summary cards remain demonstration data because no device/telemetry provider is configured.

## Tests

`npm test` exercises auth, validation, ownership-aware CRUD routes, profile updates, and CORS using an isolated in-memory test store. API runtime still requires a reachable MongoDB instance.
