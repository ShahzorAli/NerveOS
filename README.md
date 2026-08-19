# NerveOS

> The operating system for field service businesses — CRM, scheduling, AI inbox, and analytics in one platform.

---

## What it is

NerveOS is a multi-industry B2B platform covering the full field-service loop:
**New Record → Qualify → Schedule → Do the Work → Track → Bill → Follow Up**

6 top-level pages (matching how Intercom, HubSpot, and ServiceTitan structure their navigation):

1. **Dashboard** — What needs attention right now
2. **Leads & Pipeline** — Kanban CRM with custom stages
3. **Scheduling & Jobs** — Calendar + milestone tracking
4. **AI Agent Inbox** — Unified thread + Knowledge Base
5. **Assets & Inventory** — Stock, serial tracking, PO drafts
6. **Business Intelligence** — Pre-built and custom reports

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14.2.18 (App Router, TypeScript) |
| Styling | Vanilla CSS (CSS Modules + global tokens) |
| State | Zustand (global UI), React hooks (data) |
| Backend | Supabase-ready stubs (currently dummy data) |
| Deployment | Vercel |
| Node | ≥ 18.x (pinned to 14.2.18 for Node 18 compat) |

---

## Local Development

### Prerequisites

- Node.js ≥ 18.x
- npm ≥ 9.x

### Setup

```bash
# 1. Clone the repo
git clone https://github.com/your-org/nerveos
cd nerveos

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.local.example .env.local
# Edit .env.local if you have Supabase credentials (optional — app works with dummy data without them)

# 4. Start dev server
npm run dev
# → http://localhost:3000
```

### Login (demo)

Go to `http://localhost:3000/login`, enter any email + any password. You'll land directly on the Dashboard.

---

## Build

```bash
# Production build (must produce 0 errors)
npm run build

# Lint check
npm run lint

# Start production server locally
npm run start
```

---

## Vercel Deployment

1. Push to GitHub
2. Import the repo in [vercel.com/new](https://vercel.com/new)
3. Set environment variables in Vercel dashboard (copy from `.env.local.example`)
4. Deploy — Vercel auto-detects Next.js, no config needed

For custom domains, add them in **Vercel → Settings → Domains**.

---

## Project Structure

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the full folder structure, data flow diagram, design system reference, and Supabase integration guide.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server on :3000 |
| `npm run build` | Production build |
| `npm run start` | Run production build locally |
| `npm run lint` | ESLint check |

---

## Adding a New Feature

See **"Adding a New Page"** section in [ARCHITECTURE.md](./ARCHITECTURE.md).
