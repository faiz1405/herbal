# Design Spec — Herbal Propolis 4 Landing Pages

**Date:** 2026-06-09
**Status:** Approved direction, pending spec review
**Source PRD:** [.claude/doc/PRD.md](../../../.claude/doc/PRD.md)

## 1. Goal

Build 4 fully-isolated A/B landing-page variants (`/design-1`..`/design-4`) for a Herbal
Propolis product targeting adults 50+. Traffic comes from Meta Ads (mostly inside the
Facebook/Instagram in-app browser). Each page drives a WhatsApp CS conversation and fires a
Meta Pixel `Lead`. Microsoft Clarity captures heatmaps/scrollmaps. All pages are statically
generated (SSG).

## 2. Decisions locked during brainstorming

- **Content:** realistic Indonesian placeholder copy + placeholder assets (colored blocks /
  inline SVG). All real data (brand, BPOM/Halal no., price, testimonials, photos, Pixel ID,
  Clarity ID, CS numbers) is stubbed and clearly marked `TODO` for later fill-in.
- **Visual direction:** warm & natural ("herbal") — cream/`amber-50` backgrounds, emerald
  accents, dark slate text. Friendly, legible for seniors.
- **Code sharing:** **hybrid** — share only logic-bearing / stable components
  (`WhatsAppButton`, `StickyCTA`, `Header`, `TrustBadges`). Each variant composes its own page
  sections (isolated under the route folder) so layout/CSS can diverge freely without leaking
  across variants.
- **Language:** all UI copy in Bahasa Indonesia.

## 3. Architecture

### 3.1 Target file layout

```
src/
├── app/
│   ├── layout.jsx              # root SHARED layout: fonts + Meta Pixel + Clarity (next/script)
│   ├── globals.css             # light-only theme, base text-lg, amber/white bg
│   ├── design-1/
│   │   ├── page.jsx            # composes variant-1 sections
│   │   └── _sections/*.jsx     # private (underscore) variant-1 section components
│   ├── design-2/{page.jsx,_sections/}
│   ├── design-3/{page.jsx,_sections/}
│   └── design-4/{page.jsx,_sections/}
├── components/
│   ├── Common/
│   │   ├── Header.jsx          # logo + BPOM/Halal badges, minimal top bar
│   │   ├── StickyCTA.jsx       # fixed bottom full-width bar wrapping WhatsAppButton
│   │   └── Footer.jsx          # shared footer: company line + BPOM disclaimer
│   └── Shared/
│       ├── WhatsAppButton.jsx  # rotator + Pixel Lead + navigation
│       └── TrustBadges.jsx     # reusable certification badge row
├── hooks/
│   └── useWARotator.js         # sticky-random CS assignment
└── data/
    ├── config.js               # WHATSAPP_NUMBERS (CS phone list)
    └── product.js              # shared product facts (brand, BPOM no., price) — placeholder
```

> `_sections/` uses the `_`-prefix so Next.js treats it as a private folder (not routable).
> This keeps each `page.jsx` small while preserving per-variant isolation.

### 3.2 Migration from current state (IMPORTANT — ordered)

The repo currently has a placeholder `app/` at the **repo root** (not `src/`).

1. Create `src/app/` with the new files.
2. **Delete the root `app/` directory.** If both `app/` and `src/app/` exist, Next.js uses
   root `app/` and silently ignores `src/app/` — the variants would never render.
3. Move `globals.css` and `favicon.ico` into `src/app/`.
4. Update `jsconfig.json`: `@/*` → `./src/*`.
5. Verify `next.config.mjs` keeps `reactCompiler: true`; add `redirects()` (below).

### 3.3 Root redirect

Root `/` → `/design-1` via `next.config.mjs` `redirects()` (308 permanent). No
`src/app/page.jsx` — the config redirect fires first, so a page file there would be dead code.

```js
async redirects() {
  return [{ source: '/', destination: '/design-1', permanent: true }];
}
```

### 3.4 Build / SSG

- **No `output: 'export'`.** Rely on Next's default static prerendering (pages without data are
  emitted as static HTML). This keeps `redirects()` working and leaves the door open for a
  future `/api/track` CAPI route without re-architecting.
- Acceptance: `npm run build` shows all 4 `/design-*` routes prerendered as static (`○`/`●`),
  no route marked dynamic (`ƒ`).

## 4. Shared components & contracts

### 4.1 `data/config.js`
```js
export const WHATSAPP_NUMBERS = [
  { id: 1, name: 'CS Amanda', phone: '6281234567890' }, // TODO: real CS numbers
  { id: 2, name: 'CS Budi',   phone: '6289876543210' },
  { id: 3, name: 'CS Citra',  phone: '6285555555555' },
];
```

### 4.2 `data/product.js` (placeholder facts, shared for consistency)
```js
export const PRODUCT = {
  brand: 'Propolis Emas',            // TODO: real brand
  bpom: 'TR000000000',               // TODO: real BPOM reg. no.
  halal: 'ID00000000000000',         // TODO: real Halal cert no.
  price: 'Rp 150.000',               // TODO
  priceStrikethrough: 'Rp 250.000',  // TODO
};
```

### 4.3 `hooks/useWARotator.js` — sticky random (PRD §4.1)
- SSR guard returns `WHATSAPP_NUMBERS[0].phone`.
- Returns `localStorage.assigned_cs_phone` if it still exists in config; else picks
  `Math.floor(Math.random()*len)`, persists, returns. Runs client-side only.

### 4.4 `components/Shared/WhatsAppButton.jsx` (revised per advisor)

`'use client'`. Props: `{ text, designVariant }`.

- On click: build `wa.me` URL, fire `fbq('track','Lead', {...}, {eventID})`, then
  **`window.location.href = waUrl`** (same-tab).
- **No `setTimeout`, no `window.open`.** `fbq` uses `navigator.sendBeacon`, which survives
  unload, so the Lead is sent even as we navigate. Same-tab `location.href` is the most reliable
  way to open WhatsApp inside the FB/IG in-app browser (where `window.open('_blank')` is flaky).
- **eventID is best-effort and must never block navigation:**
  ```js
  let eventID;
  try { eventID = crypto?.randomUUID?.(); } catch {}
  // ...fbq(..., eventID ? { eventID } : undefined)
  // navigation line runs unconditionally afterward
  ```
- A `firedRef` guard prevents duplicate Lead events on a fast double-tap; navigation still runs.

> **Open / unverified:** `window.open('_blank')` is recorded as a *possible* A/B optimization
> only after real-device testing inside the FB/IG in-app browser. Default ships `location.href`.

### 4.5 `components/Common/Header.jsx`, `StickyCTA.jsx` & `Footer.jsx`
- `Header`: brand wordmark + `TrustBadges` (BPOM/Halal), `amber-50` bar, no nav menu.
- `StickyCTA`: `fixed bottom-0`, full-width, `py-4`, wraps `WhatsAppButton` with variant-aware
  `designVariant` prop and a short CTA label. Present on all 4 variants. Add bottom padding to
  page content so the sticky bar never covers the final CTA.
- `Footer`: company line + BPOM disclaimer ("Bukan pengganti pengobatan medis…"), placeholder.
  Shared across variants (constant legal text).

### 4.6 `components/Shared/TrustBadges.jsx`
Reusable horizontal row of BPOM / Halal / "Pabrik Tersertifikasi" badges (inline SVG +
placeholder numbers from `data/product.js`).

## 5. Variant content blueprints (fills PRD §5)

All variants: `Header` (top) + section stack + `StickyCTA` (bottom) + `Footer` (BPOM
disclaimer). Each variant's sections live in its own `_sections/` and are styled independently.

### design-1 — Authority / Legitimacy
Hero (claim: "Terdaftar BPOM & Halal MUI") → **Trust bar** → Certifications & lab testing →
Benefits → Composition → 1 testimonial → Offer → FAQ → Final CTA.

### design-2 — Social Proof
Hero ("Dipercaya 10.000+ keluarga Indonesia") → **Stats + star rating bar** → Prominent
testimonials (4–5, name/age/city) → Benefits → small Trust bar → before/after story → Offer →
Final CTA.

### design-3 — Symptom / Education
Hero (problem: "Sering lelah & daya tahan menurun di usia 50+?") → **Symptom checklist** →
Education ("Apa itu propolis & bagaimana membantu") → Benefits mapped to symptoms → How to use →
light trust → Offer → FAQ → Final CTA.

### design-4 — Consolidated
Best-practice consolidation of the strongest elements (NOT a real test winner yet): Hero
(benefit+trust) → Trust bar → brief symptom hook → Benefits → social proof/testimonials →
certifications → Offer (mild urgency) → FAQ → Final CTA.

## 6. Analytics injection — `src/app/layout.jsx`

- Export `metadata` (title/description) via the Metadata API (no manual `<head>` tags).
- Render `<Script id="microsoft-clarity" strategy="afterInteractive">` and
  `<Script id="meta-pixel" strategy="afterInteractive">` **inside the layout** (Next 16 hoists
  them; do not hand-write `<head>`).
- IDs come from `process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID` and
  `process.env.NEXT_PUBLIC_META_PIXEL_ID`. If an ID is empty, skip rendering that script
  (avoids injecting `init('')`).
- `<html lang="id">`.

## 7. Accessibility & styling (WCAG 2.1 AA)

- `globals.css`: remove the create-next-app `prefers-color-scheme: dark` block (these pages are
  light-only). Base `body`: `text-lg leading-relaxed text-slate-900`, bg white / `amber-50`.
- Headings `text-2xl`–`text-4xl`. CTA buttons `w-full py-5 px-8 text-xl` on mobile.
- No carousels, slide menus, or pop-ups. High contrast throughout. `focus:ring` on interactive
  elements.

## 8. Tracking roadmap

MVP ships browser Pixel + Clarity only (this spec). Meta CAPI (`/api/track` Vercel Function
re-sending `Lead` with the same `eventID`) is a later phase — see PRD §4.4.

## 9. Out of scope (YAGNI)

- Real product data, photography, copywriting polish (placeholder only).
- CAPI / server-side tracking (later phase).
- Cookie-consent banner.
- A/B traffic-splitting logic (handled externally by Meta Ads → distinct URLs).
- Test suite (repo has none).

## 10. Risks / things to verify during/after build

1. **In-app-browser navigation** — verify `location.href` → `wa.me` opens WhatsApp inside the
   FB/IG WebView on a real device before considering `window.open`.
2. **Root `app/` deletion** — must be removed or `src/app/` is ignored.
3. **`crypto.randomUUID` absence** — confirm CTA still navigates if it's undefined/throws.
4. **Static build** — confirm all 4 routes prerender; nothing turns dynamic.
