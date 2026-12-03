# ADR-0001: Interactive Event Showcase Tech Stack & Architecture

- **Status:** Accepted
- **Date:** 2026-12-03
- **Deciders:** Project Owner, Senior Architect
- **Scope:** Frontend, Backend API, Data Layer, Animation, and Deployment

---

## 1. Context & Problem Statement

The project replaces a traditional static PDF event report—covering event chronology, evidence, lessons learned, and key takeaways—with an **interactive web application**.

A critical requirement is **zero-friction usability**: professors, panelists, and visitors must be able to open a link, immediately understand what happened during the event, explore evidence effortlessly, and leave reactions or feedback without encountering gimmicks (such as terminal-style UIs), forced logins, or slow page loads.

---

## 2. Decision Drivers

- **Zero-Friction UX:** Immediate visual clarity, intuitive scrolling/clicking, and 1-click visitor engagement with no login wall.
- **Fast & Simple Development:** Single codebase (**Modular Monolith**) with minimal boilerplate and fast iteration.
- **Media Performance:** Automatic optimization for event photos, screenshots, and visual evidence.
- **Always-On Free Hosting:** Fast deployment on **Vercel** with a database that does not hard-pause during periods of inactivity between submission and review.
- **Resilience:** Core event content must load instantly even if the database is waking from idle.

---

## 3. Considered Options

### Frontend & Application Framework
1. **Next.js (App Router) + TypeScript** *(Selected)* — Unified frontend + server API Route Handlers, built-in `next/image` optimization, native Vercel deployment, and static generation for instant reads.
2. **Vite + React SPA** — Simple client-side setup, but lacks built-in server API routes and image optimization, requiring a separate backend or client-exposed database calls.
3. **Astro + MDX** — Excellent for text-heavy static content, but introduces extra friction when managing app-wide interactive state and API-backed visitor interactions.

### Database (Visitor Comments, Reactions & Feedback)
1. **Neon (Serverless PostgreSQL)** *(Selected)* — Native 1-click Vercel Storage integration, scales to zero and auto-wakes (~500 ms) without hard-pausing on the free tier.
2. **Supabase (PostgreSQL BaaS)** — Great dashboard and extra features (Auth, Storage), but free-tier projects pause after 7 days of inactivity, risking downtime during delayed grading/review.
3. **No Database (Static Only)** — Eliminates dynamic visitor comments, reactions, and persistent feedback.

---

## 4. Decision Outcome

We adopt a **Hybrid Static + Serverless Modular Monolith** deployed on **Vercel**.

### Locked-In Tech Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router)** | Static/hybrid pages + backend API Route Handlers in one repo |
| **Language** | **TypeScript** | End-to-end type safety across event data, UI, and API payloads |
| **Styling** | **Tailwind CSS** | Rapid, consistent responsive layout and print styling (`@media print`) |
| **UI Primitives** | **shadcn/ui (Radix UI) + Lucide Icons** | Accessible dialogs/lightboxes, filter controls, cards, and clean icons |
| **Animation** | **Framer Motion (`motion`)** | Subtle scroll-linked timeline progress, smooth filter transitions, lightbox & reaction micro-interactions |
| **Event Content (Read)** | **Typed Local Data (`src/data/*.ts`) + `next/image`** | Zero-latency curated event timeline, evidence metadata, and takeaways |
| **Visitor Data (Write)** | **Neon (Serverless PostgreSQL)** | Persistent storage for visitor reactions, comments, and feedback |
| **DB Access & Validation** | **`@neondatabase/serverless` + Zod** | Parameterized SQL queries and strict request payload validation |
| **Hosting & CI/CD** | **Vercel** | Automatic preview and production deployments from Git |

### System Architecture

```mermaid
flowchart LR
    Visitor["Visitor / Professor"] --> Edge["Vercel Edge CDN"]
    Edge --> App["Next.js App Router\n(Static Showcase + Interactive Client UI)"]
    App -- "Zero-latency read\n(Bundled + Optimized Media)" --> Content["src/data/*.ts\n+ public/media/*"]
    App -- "GET / POST\n/api/reactions, /api/comments" --> API["Next.js Route Handlers\n(Zod Validation + Rate Limit)"]
    API --> DB[("Neon Serverless\nPostgreSQL")]
```

### Target Project Structure

```text
IAS-PROJECT/
├── docs/
│   └── adr/
│       └── 0001-tech-stack-and-architecture.md
├── public/
│   └── images/                # Event photos, screenshots, evidence assets
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout, fonts, metadata / OpenGraph
│   │   ├── page.tsx           # Main interactive event showcase
│   │   ├── globals.css        # Tailwind + @media print rules
│   │   └── api/
│   │       ├── comments/      # GET/POST visitor comments & feedback
│   │       └── reactions/     # GET/POST 1-click reactions
│   ├── components/
│   │   ├── ui/                # Reusable shadcn/ui primitives
│   │   ├── timeline/          # Interactive event chronology components
│   │   ├── evidence/          # Evidence gallery & lightbox viewer
│   │   ├── takeaways/         # Filterable lessons & key takeaways
│   │   └── feedback/          # Frictionless reaction bar & comment drawer/section
│   ├── data/
│   │   ├── event.ts           # Hero overview, metadata, highlights
│   │   ├── timeline.ts        # Chronological milestones
│   │   ├── evidence.ts        # Evidence items with captions & tags
│   │   └── takeaways.ts       # Structured lessons & reflections
│   └── lib/
│       ├── db.ts              # Neon client + local dev fallback
│       └── validations.ts     # Zod schemas for visitor input
└── sql/
    └── schema.sql             # Minimal SQL schema for comments & reactions
```

---

## 5. Trade-offs & Consequences

### Positive
- **Instant First Paint:** Event narrative, timeline, and evidence render statically without waiting on database queries.
- **No Auto-Pause Risk:** Neon wakes automatically on demand, preventing broken interactive sections when reviewed days or weeks later.
- **Single-Repo Simplicity:** UI, content, and API live together with one `git push` deployment pipeline on Vercel.
- **PDF Safety Net:** Adding `@media print` CSS allows generating a clean PDF snapshot anytime via browser print if formally requested.

### Negative & Mitigations
- **Neon Cold Start (~500 ms on idle DB):** *Mitigation:* Load reactions/comments asynchronously on the client after the static event showcase renders so the visitor never experiences a blocked page load.
- **Open Visitor Input Without Login:** *Mitigation:* Apply server-side Zod validation (character limits, required fields), parameterized SQL queries, basic IP rate limiting, and a hidden honeypot field to block automated spam without adding CAPTCHAs or login walls.
- **Animation Overuse Risk:** *Mitigation:* Restrict Framer Motion strictly to functional clarity (timeline scroll progress, smooth filter layout, lightbox, reaction feedback) and honor `prefers-reduced-motion`.

---

## 6. Next Steps

1. Initialize the Next.js + TypeScript + Tailwind project in this repository.
2. Define the minimal PostgreSQL schema (`sql/schema.sql`) for `reactions` and `comments`.
3. Design the page wireframe & information architecture (Hero → Interactive Timeline → Evidence Gallery → Lessons & Takeaways → Visitor Reactions & Feedback).
