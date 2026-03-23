# PrintPackJobs - Implementation Documentation

This document provides a comprehensive overview of the technical implementation, architectural flow, and libraries used in the **PrintPackJobs** portal.

---

## 1. Technical Stack & Libraries

### Core Frameworks
- **Next.js 16 (App Router):** Chosen for its robust Server Components, optimized routing, and built-in API handling. It allows for a seamless blend of server-side data fetching and client-side interactivity.
- **React 19:** Leveraged for building modular, reusable UI components.

### Styling & UI
- **Tailwind CSS 4:** Used for rapid utility-first styling. It ensures a high-performance, responsive design with minimal CSS bloat.
- **shadcn/ui:** A component collection built on Radix UI primitives. It provides accessible, unstyled components that we've customized for a premium "Printing & Packaging" aesthetic.
- **Lucide React:** Icon library for clear, vector-based visual cues.
- **Sonner:** A toast component for sleek, non-intrusive notifications.

### Backend & Data
- **Prisma (ORM):** Used for type-safe database access. It maps our TypeScript models to the database schema, reducing runtime errors and improving developer productivity.
- **NextAuth.js:** Handles authentication. It currently uses a **Credentials Provider** with a dual-mode implementation:
  - **Real-Time Registration:** New users are hashed with `bcryptjs` and saved to the database via Prisma.
  - **Mock Demo Mode:** For demonstration purposes, specific credentials (`admin@printpackjobs.com`, etc.) bypass the database to ensure immediate availability during presentations.
- **Bcrypt.js:** Industry-standard password hashing for secure storage.
- **Date-fns:** Used for human-readable time formatting (e.g., "Posted 2 days ago").

---

## 2. Core Implementation Flows

### A. Candidate Search & Filtering
The search functionality is implemented as a **Server-Side Search** to ensure SEO friendliness and fast initial loads.
1. **URL Parameters:** When a user searches or checks a filter, the URL is updated (e.g., `/candidates?q=press&exp=entry`).
2. **Server SearchParams:** The `page.tsx` component reads these params at the server level.
3. **Multi-Criteria Filtering:**
   - **Query (`q`):** Searches against candidate names and their skill arrays.
   - **Location:** Performs a case-insensitive check against geographic data.
   - **Experience (`exp`):** Categorizes candidates into "Entry Level" (0-2 years) or "Mid-Senior Level" (3+ years).
4. **Data Delivery:** The server filters the data and delivers only the matching results to the client.

### B. Dynamic Routing (Profile View)
We use **Next.js Dynamic Routes** (`/candidates/profile/[id]`) to handle individual profiles.
- **Mechanism:** The `[id]` segment captures the unique candidate identifier from the URL.
- **Data Fetching:** The server retrieves the matching object from the data layer. If no candidate is found, a standard `notFound()` state is triggered.

### C. Authentication & Role-Based Access
The application distinguishes between three user roles:
1. **Admin:** Access to the global dashboard and company approval workflows.
2. **Company:** Ability to post jobs, manage applications, and search for candidates.
3. **Job Seeker:** Profile management and job application workflows.

The `session` object in NextAuth is extended to include the `role` and `id`, allowing components to conditionally render views (e.g., showing an "Apply" button only to seekers).

---

## 3. Real-Time vs. Mock Data Implementation

To ensure the portal remains functional even without a local database setup during demonstrations, we've implemented a **Hybrid Data Layer**:

- **Real-Time Path:** API routes in `src/app/api/...` use `prisma` to interact with the database (e.g., user registration, saving profile updates).
- **Mock Path:** Files like `src/lib/mockData.ts` contain structured arrays that mirror the database schema. The frontend components are built to consume these interfaces, making it easy to toggle between a live database and static data by simply swapping the data source in the imports.

---

## 4. Key Directory Structure
- `/src/app`: Contains the application routes and API endpoints. 
- `/src/components/ui`: Houses the shadcn/ui components.
- `/src/lib`: Essential utilities including `prisma.ts` for database connections and `mockData.ts` for demo content.
- `/prisma`: Contains the `schema.prisma` definition and migration history.

---

## 5. Why these choices?
- **Performance:** Next.js Server Components reduce the JavaScript bundle size by rendering the UI on the server.
- **Scalability:** Prisma makes it easy to migrate from a small SQLite DB to a production-grade PostgreSQL DB in the future.
- **User Experience:** shadcn + Tailwind allows us to create a high-end, custom look that differentiates PrintPackJobs from generic job boards.
