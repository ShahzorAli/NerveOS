# NerveOS Architecture

> Version 1.1 · Last updated August 2026

NerveOS is a multi-industry B2B field service operating system. This document is the authoritative reference for the codebase structure, data flow, and development rules.

---

## Folder Structure

```
src/
├── app/                         # Next.js App Router — routes ONLY. No business logic here.
│   ├── (auth)/                  # Auth route group — login, register, forgot-password
│   │   ├── layout.tsx           # Centered card shell for all auth pages
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── forgot-password/page.tsx
│   ├── (app)/                   # Authenticated app route group
│   │   ├── layout.tsx           # Sidebar + Topbar shell
│   │   ├── dashboard/page.tsx
│   │   ├── leads/page.tsx
│   │   ├── jobs/page.tsx
│   │   ├── inbox/page.tsx
│   │   ├── inventory/page.tsx
│   │   ├── analytics/page.tsx
│   │   └── settings/page.tsx
│   ├── layout.tsx               # Root layout — font, metadata
│   ├── page.tsx                 # Redirect → /login
│   └── globals.css              # Design tokens + utility classes
│
├── components/
│   ├── ui/                      # Dumb, reusable atoms
│   │   ├── Sidebar.tsx
│   │   ├── Topbar.tsx
│   │   └── Toast.tsx
│   ├── jobs/                    # Scheduling & Jobs feature components
│   │   ├── MyJobsStrip.tsx      # Blue personalized strip — today's jobs, one-tap Start/Complete
│   │   ├── JobCalendarView.tsx  # Week calendar, staff rows, drag-to-assign
│   │   ├── JobListView.tsx      # Filterable table, overdue highlight, bulk-assign
│   │   ├── JobDetailPanel.tsx   # Slide-in drawer — 4 tabs, milestone checklist
│   │   └── NewJobModal.tsx      # Create job — milestone toggle + editable list, staff slider
│   └── inventory/               # Assets & Inventory feature components
│       ├── ReceiveStockModal.tsx # Receive stock + serial number entry
│       ├── NewItemTypeModal.tsx  # Define item type (bulk vs serialized toggle)
│       ├── StockTable.tsx        # Bulk stock list view (On hand, reserved, available, threshold, price)
│       ├── SerializedTable.tsx   # Serialized asset list view with total warranty
│       └── ItemDetailPanel.tsx  # Slide-in detail: bulk history / serialized unit lifecycle & warranty
│
├── hooks/                       # Custom React hooks — components call hooks, not fetch directly
│   ├── useLeads.ts
│   ├── useJobs.ts
│   ├── useInventory.ts          # Exports: useInventory(), CATEGORIES, SERIAL_STATUS_CONFIG, fmtWarranty, fmtSerialWarranty
│   └── useAuth.ts
│
├── lib/
│   ├── api/
│   │   ├── client.ts            # ONE fetch wrapper — auth headers, error handling
│   │   ├── leads.ts             # Thin wrappers per resource
│   │   ├── jobs.ts
│   │   └── inventory.ts         # receive, serials, PO, movements endpoints
│   └── supabase.ts              # Single Supabase client stub
│
├── store/
│   └── useAppStore.ts           # Zustand — sidebar, toasts, active workspace
│
├── types/
│   └── index.ts                 # All TypeScript interfaces
│
├── constants/
│   └── index.ts                 # Nav items, stage configs, roles — no magic strings in components
│
└── config/
    └── config.ts                # ONLY place process.env is accessed

business_metadata.json           # Multi-industry metadata (Solar, Generic, HVAC, Roofing)
```

---

## Data Flow

```
User interaction
    ↓
Component (page.tsx or component file)
    ↓
Hook (useLeads, useJobs, etc.) — loading/error/data always explicit
    ↓
lib/api/[resource].ts — typed, thin wrapper
    ↓
lib/api/client.ts — base URL, auth headers, error normalization
    ↓
Backend / Supabase
```

**Rules (enforced, never bypass):**
1. Components **never** call `fetch` or Supabase directly.
2. All env vars come from `config/config.ts` only.
3. No hardcoded strings in components — use `constants/index.ts`.
4. One API client (`lib/api/client.ts`) — all resource files are thin wrappers.
5. Default to Server Components; use `'use client'` only when you need state or browser APIs.

---

## Pages (Blueprint mapping)

| Route | Blueprint Section | Description |
|---|---|---|
| `/dashboard` | §2 | Flagged items + KPIs + today's jobs |
| `/leads` | §3 | Kanban pipeline + list view, draggable cards, detail side panel |
| `/jobs` | §4 | Calendar (week, drag-to-assign) + List view (filter/sort/bulk-assign) + My Jobs strip + milestone tracking + job detail panel |
| `/inbox` | §5 | Unified thread + Knowledge Base |
| `/inventory` | §6 | Dual-mode Stock (bulk qty) / Serialized Assets view; receive stock modal; item detail panel with lifecycle & total warranty |
| `/analytics` | §7 | Pre-built reports + custom |
| `/settings` | §8 | Tabbed admin area |

---

## Design System

All tokens are CSS variables defined in `globals.css`. Never use raw hex values in component files — always reference a token.

Key tokens:
- `--bg-sidebar: #0F172A` — dark navy sidebar
- `--primary: #2563EB` — brand blue
- `--bg-base: #F8FAFC` — page background
- `--border: #E2E8F0` — default border

Utility classes in `globals.css`: `.btn`, `.btn-primary`, `.input`, `.badge`, `.card`, `.table`, `.kpi-card`, `.page-header`, etc.

### UI Pattern Rules

**Alert Strip Pattern**  
Highlighted banners (`MyJobsStrip` blue, `LowStockStrip` orange) share the same structure: gradient background, glassmorphic cards, pulsing dot, `::before`/`::after` decorative circles. Use this for any page-level priority callout.

**Toggle Switches**  
Never use CSS `:checked + sibling` selectors inside CSS Modules — class name hashing breaks compound selectors across DOM levels. All toggles must be `<button role="switch" aria-checked={state}>` with inline styles driven by React state:
```tsx
<button role="switch" aria-checked={on} onClick={() => setOn(v => !v)}>
  <span style={{ background: on ? 'var(--primary)' : 'var(--border-strong)' }}>
    <span style={{ transform: on ? 'translateX(18px)' : 'translateX(0)' }} />
  </span>
</button>
```

**Horizontal Sliders (staff/user pickers)**  
Use a flex row with `overflow-x: auto` and `scroll-snap-type: x mandatory`. Each card uses `scroll-snap-align: start`. Selection state is driven by React (not CSS `:checked`) with inline style overrides for border/shadow.

**Modal Centering**  
Use `position: fixed; inset: 0; margin: auto; height: fit-content` instead of `top/left 50% + transform` — avoids animation jitter and works correctly with `max-height`.

### Multi-Industry Metadata System (`business_metadata.json`)

`business_metadata.json` at the project root provides central, structured configuration for all industry templates across the app:
- **`leads`**: Page subtitles, modal placeholders, lead sources, industry custom fields, suggested tags, and pipeline stages.
- **`jobs`**: Job types, default durations, milestone templates, custom fields, and required proof rules.
- **`inventory`**: Item categories, units of measure, bulk vs serialized tracking defaults, placeholder SKU/supplier formats, and supplier directories.

Available vertical definitions include: `generic` (Standard B2B Field Service), `solar` (Solar & Energy Storage), `hvac` (Mechanical & HVAC), and `roofing` (Roofing & Restoration).

### Performance Architecture & Code Splitting

1. **Lazy Modal & Drawer Loading**: All heavy modals and slide-in panels (e.g. `LeadDetailPanel`, `NewLeadModal`, `JobDetailPanel`, `NewJobModal`, `ReceiveStockModal`, `ItemDetailPanel`) are dynamically loaded via `next/dynamic` (`ssr: false`) to keep initial route bundles ultra-lightweight.
2. **Zero-Blocking Self-Hosted Fonts**: Fonts are managed exclusively through `next/font/google` with `display: 'swap'` and `preload: true`. No external `@import url('https://fonts.googleapis.com/...')` is permitted in CSS files.
3. **Route Prefetching**: Sidebar & Topbar navigation links use `prefetch={true}` so route chunks are loaded into browser cache prior to user interaction.
4. **App Route Suspense**: `src/app/(app)/loading.tsx` provides an immediate skeleton fallback during route transitions.

---

## Supabase Integration (when ready)

1. Add to `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-project-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
2. In each hook file, find the comment `// Swap:` and replace the dummy data with the real Supabase call.
3. In `useAuth.ts`, swap the stub `login`/`logout` functions for `supabase.auth.signInWithPassword`.

No architectural changes needed — the pattern is already wired.

---

## Adding a New Page

1. Create `src/app/(app)/[pagename]/page.tsx`
2. Create `src/lib/api/[pagename].ts` with resource calls
3. Create `src/hooks/use[Pagename].ts`
4. Add the nav item to `src/constants/index.ts` NAV_ITEMS
5. Done — the sidebar picks it up automatically

---

## Environment Variables

See `.env.local.example`. Copy to `.env.local` for local dev, add to Vercel dashboard for production.
