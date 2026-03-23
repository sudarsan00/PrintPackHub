# PrintPackJobs - Architecture & API Documentation

Welcome to the internal source documentation for **PrintPackJobs**, a highly specialized niche job board catering to the printing and packaging industry.

## Frameworks and Tooling
- **Frontend/Backend:** Next.js 15 (App Router, Turbopack)
- **Database:** Prisma ORM w/ SQLite (for rapid local MVP testing, convertible to PostgreSQL)
- **Styling:** Tailwind CSS + custom Shadcn UI components
- **Auth:** NextAuth.js (Custom Credential Provider, JWT tracking user ID and Role)

## Database Schema Highlights
- `User`: Base table handling authentication, linked to either a `JobSeekerProfile` or `CompanyProfile`.
- `Job`: A company listing requiring associated skills and experience.
- `Application`: A bridging table tracking a Seeker's application to a Job with enum-like dynamic tracking statuses.

## Secure Middleware Routing
- Auth routes (`/login`, `/register`) are un-guarded.
- The `middleware.ts` guards generic `/dashboard` and role-specific branches (`/seeker`, `/company`, `/admin`) by reading the JWT session token injected by NextAuth. If an unauthorized role attempts to access a protected silo, they are bounced back/redirected.

## Primary API Endpoints
All custom APIs reside under `src/app/api/`. 

### `POST /api/auth/register`
- Registers a new user. Conditionally builds the `CompanyProfile` or `JobSeekerProfile` based on the requested user role. Password hashes via `bcryptjs`.

### `GET /api/jobs`
- Fetches paginated/unpaginated Job resources. Capable of receiving `query` and `location` search parameters. Exuses Prisma `contains` text searching logic for the DB.

### `POST /api/jobs/:id/apply`
- Used by Seekers on a Job Details page to insert an `Application`. Prevents duplicated applications by checking existing DB entries.

### `POST /api/jobs`
- Used directly by Companies to instantiate and post a new Job linked to their profile ID. 

### `PATCH /api/applications/:id`
- Administrative endpoint for Companies to mutate the state of a specific `Application` (e.g., APPLIED -> SELECTED -> REJECTED). Ensures the requester actually securely owns the parent Job post.

### `PATCH /api/admin/companies/:id`
- Super-Admin tool to approve/verify a Company profile.

### Mock Integrations
- **AI Chatbot:** The `Chatbot.tsx` component simulates natural text replies. An integration layer for OpenAI `completion` APIs can be attached to the `handleSend` function natively.
- **File Uploading:** the `SeekerProfile` form simulates picking files and pushing URL strings to the Database for the MVP without demanding bucket provisioning or large blob payloads upfront.
