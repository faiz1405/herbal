# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Herbal Propolis landing page for adults 50+. Four isolated A/B test variants (`/design-1` through `/design-4`) driven by Meta Ads traffic, instrumented with Microsoft Clarity heatmaps/scrollmaps and Meta Pixel lead tracking, plus a client-side WhatsApp CS rotator. **Pure JavaScript (`.js`/`.jsx`) — no TypeScript.** See [.claude/doc/PRD.md](.claude/doc/PRD.md) for full product requirements.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # SSG build (all 4 routes must be statically generated)
npm run start    # Serve production build locally
npm run lint     # ESLint via eslint-config-next core-web-vitals
```

There is no test suite. `npm test` does not work.

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_META_PIXEL_ID` | Facebook/Meta Pixel ID — inject in root layout script |
| `NEXT_PUBLIC_CLARITY_PROJECT_ID` | Microsoft Clarity project ID — inject in root layout script |

WA phone numbers live in `src/data/config.js` (static), not env vars.

## Pre-launch setup checklist

Everything below ships as **placeholder** and must be filled before going live. Search the
codebase for `TODO` to find the exact spots.

**Analytics IDs (env vars — set in BOTH `.env.local` and the Vercel project):**
- [ ] `NEXT_PUBLIC_META_PIXEL_ID` — from Meta Events Manager. Without it the Pixel script is skipped.
- [ ] `NEXT_PUBLIC_CLARITY_PROJECT_ID` — from Microsoft Clarity. Without it the Clarity script is skipped.
- [ ] On Vercel: add both under Project → Settings → Environment Variables (Production + Preview).

**Product & CS data:**
- [ ] Real CS WhatsApp numbers → `src/data/config.js` (`WHATSAPP_NUMBERS`, format `62…`).
- [ ] Real product facts → `src/data/product.js` (`brand`, `bpom`, `halal`, `price`, `priceStrikethrough`, `tagline`).

**Per-variant content** (each `src/app/design-*/_sections.jsx`):
- [ ] Replace "Foto Produk" placeholder blocks with real product photos.
- [ ] Replace placeholder testimonials, stats (10.000+, 4,9/5…), composition, and education copy
      with real/verified content (health claims must be substantiated).

**Pre-launch verification:**
- [ ] **Test the CTA on a real phone inside the Facebook/Instagram in-app browser** — confirm
      `location.href` → `wa.me` opens WhatsApp (this is the highest-risk assumption; see PRD §4.2).
- [ ] `npm run build` → all 4 `/design-*` routes static (`○`); `/` redirects to `/design-1`.
- [ ] Fire a test click and confirm a `Lead` event in Meta Events Manager + a session in Clarity.

**Optional, later (when ad spend scales):** Meta Conversions API (CAPI) — see PRD §4.4.

## Before writing code — docs & skills

**Always check current docs before using any framework API** (Next 16 / Tailwind v4 / React 19 differ from training data):
1. **context7 MCP first** — `resolve-library-id` then `query-docs`. Confirmed IDs: Next.js → `/vercel/next.js` (use a v16.x snapshot, e.g. `/vercel/next.js/v16.2.2`); resolve Tailwind CSS and React the same way when needed.
2. **`node_modules/next/dist/docs/`** — the exact docs for the installed version (see AGENTS.md); use to verify anything context7 is unsure about.

**Skills relevant to this project** (invoke when the matching work comes up):
| Skill | When |
|-------|------|
| `frontend-design:frontend-design` | Building the 4 landing-page UIs / components |
| `vercel:nextjs` | App Router routing, layouts, SSG, `next/script` patterns |
| `vercel:env-vars` | Wiring `NEXT_PUBLIC_META_PIXEL_ID` / `NEXT_PUBLIC_CLARITY_PROJECT_ID` |
| `vercel:deploy` | Final deploy to Vercel |

> Note: `vercel:react-best-practices` targets `.tsx` files; this project is `.jsx`, so it won't auto-trigger — apply its checklist manually.

## Architecture

### Directory layout

**Current state:** Implemented under `src/` (root `app/` removed). All 4 variants built with placeholder content; `@/*` → `./src/*`.

**Target layout (per PRD):**
```
src/
├── app/
│   ├── layout.jsx          # Shared root layout — global fonts, Meta Pixel + Clarity scripts
│   ├── page.jsx            # Root redirect → /design-1
│   ├── design-1/page.jsx   # Authority/legitimacy variant
│   ├── design-2/page.jsx   # Social proof variant
│   ├── design-3/page.jsx   # Symptom/education variant
│   └── design-4/page.jsx   # Final consolidated winner
├── components/
│   ├── Common/             # Header (BPOM/Halal badges), StickyCTA
│   └── Shared/
│       └── WhatsAppButton.jsx  # Meta Pixel fire + WA redirect
├── hooks/
│   └── useWARotator.js     # localStorage-based round-robin CS assignment
└── data/
    └── config.js           # WHATSAPP_NUMBERS array
```

> **Path alias migration:** `jsconfig.json` currently maps `@/*` → `./`. When `src/` is created, change this to `./src`.

### Key design rules
- **Each design variant must be visually isolated** — no *nested* `layout.jsx` shared between `design-1..4` (prevents cross-variant CSS leaks); each `page.jsx` carries its own markup. The **root** `src/app/layout.jsx` IS shared (it injects the global Meta Pixel + Clarity scripts).
- **All 4 routes must be statically generated** (SSG). Never add `revalidate` or dynamic data fetching inside variant pages.
- **`WhatsAppButton` is a Client Component** (`'use client'`). Fire `fbq('track', 'Lead', ..., { eventID })` then navigate **same-tab** via `window.location.href` (NOT `window.open` — flaky in the FB/IG in-app browser where ads land; `fbq` uses `sendBeacon` so the event survives unload). `eventID` is *best-effort* via `crypto?.randomUUID?.()` in a `try` — it must never block navigation. Guard duplicate Lead on double-tap.
- **`useWARotator`**: **sticky random**, not round-robin. Returns `localStorage.assigned_cs_phone` if it still exists in config; otherwise picks `Math.floor(Math.random()*len)` and persists it. A localStorage counter can't do true round-robin (per-browser, not shared) — for cold ad traffic it always starts at index 0. Random must run client-side only (avoid hydration mismatch).

### Stack specifics
- **Next.js 16** — breaking changes from 15; check `node_modules/next/dist/docs/` before using any routing, caching, or metadata API.
- **Tailwind CSS v4** — uses `@import "tailwindcss"` in CSS (not `@tailwind` directives). Theme tokens via `@theme inline {}`.
- **React 19 Compiler** is enabled (`reactCompiler: true` in `next.config.mjs`). Do not add manual `useMemo`/`useCallback` for perf — the compiler handles it.
- **Pure JavaScript** — all source is `.js`/`.jsx`. Do NOT add `tsconfig.json` or TypeScript; PRD v4 mandates plain JS/JSX.

### Deployment

Target: **Vercel** with full SSG. All 4 `/design-*` routes must emit static HTML at build time. No server-side rendering or ISR.

> **Tracking roadmap:** MVP ships browser Pixel only (with `eventID`). Meta Conversions API (CAPI) is a *later, optional* phase — a single `/api/track` Vercel Function that re-sends `Lead` server-to-server with the same `eventID` for dedup. It adds a server route (the `/design-*` pages stay static) and is only worth it once ad spend scales. See PRD §4.4.

### Accessibility (WCAG 2.1 AA — non-negotiable)
- Body text minimum `text-lg` (18px); headings `text-2xl`–`text-4xl`.
- CTA buttons: `py-5 px-8 text-xl w-full` on mobile — full-width, large touch targets.
- No horizontal carousels, slide menus, or pop-ups.
- High contrast: dark slate text on white/`amber-50` backgrounds.
