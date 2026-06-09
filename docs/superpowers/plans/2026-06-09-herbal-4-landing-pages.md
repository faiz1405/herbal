# Herbal Propolis — 4 Landing Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build 4 isolated, statically-generated A/B landing-page variants (`/design-1`..`/design-4`) for a Herbal Propolis product targeting adults 50+, with a sticky-random WhatsApp CS rotator and Meta Pixel + Clarity tracking.

**Architecture:** Next.js 16 App Router under `src/`. Hybrid sharing — logic/stable components (`WhatsAppButton`, `Header`, `StickyCTA`, `Footer`, `TrustBadges`) are shared; each variant composes its own isolated sections. All copy is Bahasa Indonesia placeholder; assets are inline SVG / colored blocks. Pure JavaScript (`.js`/`.jsx`), no TypeScript.

**Tech Stack:** Next.js 16.2.7 (App Router, SSG), React 19 (Compiler enabled), Tailwind CSS v4, `next/script` for analytics, `localStorage` for CS assignment.

**Spec:** [docs/superpowers/specs/2026-06-09-herbal-4-landing-pages-design.md](../specs/2026-06-09-herbal-4-landing-pages-design.md)

---

## Testing note (read first)

This repo has **no test suite** (`npm test` does not work — confirmed in CLAUDE.md). TDD unit
tests do not apply. Each task's verification gate is therefore:

- **Lint:** `npm run lint` → 0 errors.
- **Build:** `npm run build` → succeeds; for route-bearing tasks, all 4 `/design-*` routes show
  as static (prerendered `○`), none dynamic (`ƒ`).
- **Visual:** `npm run dev` → open the route, confirm it renders and the CTA opens a `wa.me` URL.

Commit after each task. Conventional-commit messages. Append the project's Co-Authored-By trailer.

---

## File structure (decomposition)

```
src/
├── app/
│   ├── layout.jsx              # root layout: font, metadata, Pixel + Clarity scripts
│   ├── globals.css             # light-only Tailwind v4 theme, base text-lg
│   ├── design-1/{page.jsx,_sections.jsx}   # Authority
│   ├── design-2/{page.jsx,_sections.jsx}   # Social Proof
│   ├── design-3/{page.jsx,_sections.jsx}   # Symptom/Education
│   └── design-4/{page.jsx,_sections.jsx}   # Consolidated
├── components/
│   ├── Common/   Header.jsx, StickyCTA.jsx, Footer.jsx
│   └── Shared/   WhatsAppButton.jsx, TrustBadges.jsx
├── hooks/        useWARotator.js
└── data/         config.js, product.js
next.config.mjs   # + redirects() / → /design-1
jsconfig.json     # @/* → ./src/*
```

> **Deviation from spec §3.1:** sections are grouped per variant in a single co-located
> `_sections.jsx` (exports multiple section components) rather than a `_sections/` folder.
> This keeps placeholder pages manageable; split into a folder later if a variant grows. Still
> private (`_`-prefixed) and fully isolated per variant.

---

## Task 1: Migrate to `src/`, fix config, delete root `app/`

**Files:**
- Create: `src/app/layout.jsx`, `src/app/globals.css`, `src/app/design-1/page.jsx` (temporary stub)
- Modify: `jsconfig.json`, `next.config.mjs`
- Move: `app/favicon.ico` → `src/app/favicon.ico`
- Delete: `app/` (entire root directory)

- [ ] **Step 1: Update `jsconfig.json`**

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

- [ ] **Step 2: Add root redirect to `next.config.mjs`**

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  async redirects() {
    return [{ source: '/', destination: '/design-1', permanent: true }];
  },
};

export default nextConfig;
```

- [ ] **Step 3: Create `src/app/globals.css`** (light-only; removes the dark-mode block)

```css
@import "tailwindcss";

@theme inline {
  --font-sans: var(--font-geist-sans);
}

html {
  scroll-behavior: smooth;
}

body {
  background: #ffffff;
  color: var(--color-slate-900);
  font-family: var(--font-sans), system-ui, sans-serif;
  font-size: 1.125rem; /* text-lg base for senior readability */
  line-height: 1.75;
}
```

- [ ] **Step 4: Create `src/app/layout.jsx`** (minimal for now; scripts added in Task 6)

```jsx
import { Geist } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });

export const metadata = {
  title: 'Herbal Propolis Murni Alami',
  description: 'Solusi kesehatan terbaik untuk menjaga daya tahan tubuh di usia emas.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 5: Create temporary stub `src/app/design-1/page.jsx`** (replaced in Task 7)

```jsx
export default function Design1Page() {
  return <main className="p-8 text-2xl">design-1 (stub)</main>;
}
```

- [ ] **Step 6: Move favicon and DELETE the root `app/` directory**

```bash
# PowerShell
New-Item -ItemType Directory -Force src/app | Out-Null
Move-Item app/favicon.ico src/app/favicon.ico -Force
Remove-Item -Recurse -Force app
```

Expected: `app/` no longer exists; only `src/app/` remains. (If both exist, Next ignores `src/app/`.)

- [ ] **Step 7: Verify build + dev**

Run: `npm run build`
Expected: PASS. `/design-1` listed as a static route; `/` shown as a redirect.

Run: `npm run dev`, open `http://localhost:3000`
Expected: redirects to `/design-1`, shows "design-1 (stub)".

- [ ] **Step 8: Commit**

```bash
git add src jsconfig.json next.config.mjs
git commit -m "chore: migrate app to src/, add root redirect"
```

---

## Task 2: Data layer (`config.js`, `product.js`)

**Files:**
- Create: `src/data/config.js`, `src/data/product.js`

- [ ] **Step 1: Create `src/data/config.js`**

```js
// TODO: replace with real CS WhatsApp numbers before launch.
export const WHATSAPP_NUMBERS = [
  { id: 1, name: 'CS Amanda', phone: '6281234567890' },
  { id: 2, name: 'CS Budi', phone: '6289876543210' },
  { id: 3, name: 'CS Citra', phone: '6285555555555' },
];
```

- [ ] **Step 2: Create `src/data/product.js`** (placeholder facts shared across variants)

```js
// TODO: replace every value with real product data before launch.
export const PRODUCT = {
  brand: 'Propolis Emas',
  tagline: 'Propolis Murni untuk Daya Tahan Tubuh di Usia Emas',
  bpom: 'TR000000000',
  halal: 'ID00000000000000',
  price: 'Rp 150.000',
  priceStrikethrough: 'Rp 250.000',
};
```

- [ ] **Step 3: Verify + commit**

Run: `npm run lint`
Expected: PASS.

```bash
git add src/data
git commit -m "feat: add config and product data placeholders"
```

---

## Task 3: `useWARotator` — sticky random CS assignment

**Files:**
- Create: `src/hooks/useWARotator.js`

- [ ] **Step 1: Create `src/hooks/useWARotator.js`**

```js
import { WHATSAPP_NUMBERS } from '@/data/config';

// Sticky random (NOT round-robin): a localStorage counter cannot coordinate
// across browsers, so cold ad traffic would always start at index 0. Random
// per-browser distributes leads ~evenly over many visitors. Must run client-side.
export function getNextCSNumber() {
  if (typeof window === 'undefined') return WHATSAPP_NUMBERS[0].phone;

  const saved = localStorage.getItem('assigned_cs_phone');
  if (saved && WHATSAPP_NUMBERS.some((cs) => cs.phone === saved)) return saved;

  const idx = Math.floor(Math.random() * WHATSAPP_NUMBERS.length);
  const selected = WHATSAPP_NUMBERS[idx];
  localStorage.setItem('assigned_cs_phone', selected.phone);
  return selected.phone;
}
```

- [ ] **Step 2: Verify + commit**

Run: `npm run lint`
Expected: PASS.

```bash
git add src/hooks/useWARotator.js
git commit -m "feat: add sticky-random WhatsApp CS rotator"
```

---

## Task 4: `WhatsAppButton` — Lead fire + same-tab navigation

**Files:**
- Create: `src/components/Shared/WhatsAppButton.jsx`

- [ ] **Step 1: Create `src/components/Shared/WhatsAppButton.jsx`**

```jsx
'use client';
import { useRef } from 'react';
import { getNextCSNumber } from '@/hooks/useWARotator';

export default function WhatsAppButton({ text, designVariant, className = '' }) {
  const firedRef = useRef(false);

  const handleCTAClick = () => {
    const targetPhone = getNextCSNumber();
    const message = encodeURIComponent(
      `Halo, saya tertarik dengan Herbal Propolis dari halaman ${designVariant}. Mohon info selengkapnya.`,
    );
    const waUrl = `https://wa.me/${targetPhone}?text=${message}`;

    // Fire Lead once. eventID is best-effort (future CAPI dedup) and must NEVER
    // block navigation (crypto.randomUUID can be absent/throw on old Android).
    if (!firedRef.current && typeof window !== 'undefined' && window.fbq) {
      firedRef.current = true;
      let eventID;
      try {
        eventID = crypto?.randomUUID?.();
      } catch {}
      window.fbq(
        'track',
        'Lead',
        {
          content_name: `Propolis Order Button ${designVariant.toUpperCase()}`,
          content_category: 'E-commerce',
          value: 1,
          currency: 'IDR',
        },
        eventID ? { eventID } : undefined,
      );
    }

    // Navigate same-tab. fbq uses navigator.sendBeacon (survives unload), and
    // location.href reliably opens WhatsApp in the FB/IG in-app browser where
    // window.open('_blank') is flaky. Runs unconditionally.
    window.location.href = waUrl;
  };

  return (
    <button
      type="button"
      onClick={handleCTAClick}
      className={`w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xl py-5 px-8 rounded-xl shadow-lg transition-all active:scale-95 duration-150 focus:outline-none focus:ring-4 focus:ring-emerald-300 ${className}`}
    >
      {text}
    </button>
  );
}
```

- [ ] **Step 2: Verify + commit**

Run: `npm run lint`
Expected: PASS.

```bash
git add src/components/Shared/WhatsAppButton.jsx
git commit -m "feat: add WhatsAppButton with Lead tracking + same-tab nav"
```

---

## Task 5: Shared UI — `TrustBadges`, `Header`, `StickyCTA`, `Footer`

**Files:**
- Create: `src/components/Shared/TrustBadges.jsx`, `src/components/Common/Header.jsx`, `src/components/Common/StickyCTA.jsx`, `src/components/Common/Footer.jsx`

- [ ] **Step 1: Create `src/components/Shared/TrustBadges.jsx`**

```jsx
import { PRODUCT } from '@/data/product';

function Badge({ label, value }) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2">
      <span aria-hidden className="text-emerald-700 text-xl">✔</span>
      <span className="font-semibold text-slate-800">
        {label}
        {value ? <span className="block text-sm font-normal text-slate-500">{value}</span> : null}
      </span>
    </div>
  );
}

export default function TrustBadges({ className = '' }) {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
      <Badge label="Terdaftar BPOM" value={PRODUCT.bpom} />
      <Badge label="Halal MUI" value={PRODUCT.halal} />
      <Badge label="Pabrik Tersertifikasi" />
    </div>
  );
}
```

- [ ] **Step 2: Create `src/components/Common/Header.jsx`**

```jsx
import { PRODUCT } from '@/data/product';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-amber-50/95 backdrop-blur border-b border-amber-200">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <span className="text-xl font-extrabold text-emerald-800">{PRODUCT.brand}</span>
        <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
          <span className="rounded-full bg-emerald-100 px-3 py-1">BPOM</span>
          <span className="rounded-full bg-emerald-100 px-3 py-1">Halal</span>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 3: Create `src/components/Common/StickyCTA.jsx`**

```jsx
import WhatsAppButton from '@/components/Shared/WhatsAppButton';

export default function StickyCTA({ designVariant, text = 'Pesan Sekarang via WhatsApp' }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-emerald-200 bg-white/95 px-4 py-3 backdrop-blur">
      <div className="mx-auto max-w-3xl">
        <WhatsAppButton text={text} designVariant={designVariant} />
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Create `src/components/Common/Footer.jsx`**

```jsx
import { PRODUCT } from '@/data/product';

export default function Footer() {
  return (
    <footer className="bg-slate-50 px-4 py-8 pb-28 text-center text-base text-slate-500">
      <p className="font-semibold text-slate-700">{PRODUCT.brand}</p>
      <p className="mt-2 mx-auto max-w-xl">
        Produk ini adalah suplemen kesehatan dan bukan pengganti pengobatan medis.
        Konsultasikan dengan dokter bila gejala berlanjut.
      </p>
      <p className="mt-2">BPOM {PRODUCT.bpom} · Halal {PRODUCT.halal}</p>
      <p className="mt-4 text-sm">© 2026 {PRODUCT.brand}. Seluruh hak cipta dilindungi.</p>
    </footer>
  );
}
```

> Note: `Footer` adds `pb-28` so the fixed `StickyCTA` never covers footer/final-CTA content.

- [ ] **Step 5: Verify + commit**

Run: `npm run lint`
Expected: PASS.

```bash
git add src/components
git commit -m "feat: add shared Header, StickyCTA, Footer, TrustBadges"
```

---

## Task 6: Inject Meta Pixel + Microsoft Clarity in root layout

**Files:**
- Modify: `src/app/layout.jsx`

- [ ] **Step 1: Replace `src/app/layout.jsx` with the analytics-enabled version**

```jsx
import { Geist } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });

export const metadata = {
  title: 'Herbal Propolis Murni Alami',
  description: 'Solusi kesehatan terbaik untuk menjaga daya tahan tubuh di usia emas.',
};

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={geist.variable}>
      <body>
        {children}

        {CLARITY_ID ? (
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
          </Script>
        ) : null}

        {PIXEL_ID ? (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
          </Script>
        ) : null}
      </body>
    </html>
  );
}
```

> Per Next 16 docs (confirmed via context7): render `<Script>` inside the layout (Next hoists
> it) — do NOT hand-write `<head>`. Scripts are skipped entirely when the env ID is empty, so a
> missing ID never injects `init('')`.

- [ ] **Step 2: Document env vars** — create `.env.example`

```
NEXT_PUBLIC_META_PIXEL_ID=
NEXT_PUBLIC_CLARITY_PROJECT_ID=
```

- [ ] **Step 3: Verify + commit**

Run: `npm run build`
Expected: PASS (scripts compile; no errors with empty env).

```bash
git add src/app/layout.jsx .env.example
git commit -m "feat: inject Meta Pixel + Clarity via next/script (env-guarded)"
```

---

## Task 7: design-1 — Authority / Legitimacy variant

**Files:**
- Create: `src/app/design-1/_sections.jsx`
- Replace: `src/app/design-1/page.jsx`

- [ ] **Step 1: Create `src/app/design-1/_sections.jsx`**

```jsx
import { PRODUCT } from '@/data/product';
import WhatsAppButton from '@/components/Shared/WhatsAppButton';
import TrustBadges from '@/components/Shared/TrustBadges';

const V = 'design-1';

export function Hero() {
  return (
    <section className="bg-amber-50 px-4 py-10 text-center">
      <p className="font-semibold text-emerald-700">Resmi & Terpercaya</p>
      <h1 className="mt-2 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
        {PRODUCT.brand}: Terdaftar BPOM & Halal MUI
      </h1>
      <p className="mt-4 text-xl text-slate-700">{PRODUCT.tagline}</p>
      <div
        aria-hidden
        className="mx-auto my-6 flex h-56 w-56 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700"
      >
        {/* TODO: replace with real product photo */}
        <span className="text-lg font-semibold">Foto Produk</span>
      </div>
      <WhatsAppButton text="Pesan Sekarang via WhatsApp" designVariant={V} />
    </section>
  );
}

export function TrustBar() {
  return (
    <section className="border-y border-emerald-100 bg-white px-4 py-6">
      <TrustBadges />
    </section>
  );
}

export function Certifications() {
  const items = [
    { t: 'Terdaftar BPOM RI', d: `Nomor registrasi ${PRODUCT.bpom}, legal & aman dikonsumsi.` },
    { t: 'Sertifikat Halal MUI', d: `Nomor ${PRODUCT.halal}, terjamin kehalalannya.` },
    { t: 'Uji Laboratorium', d: 'Diuji di laboratorium tersertifikasi untuk kemurnian.' },
    { t: 'Diproduksi Pabrik GMP', d: 'Standar produksi Good Manufacturing Practice.' },
  ];
  return (
    <section className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Mengapa Aman Dipercaya?</h2>
      <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
        {items.map((i) => (
          <div key={i.t} className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="text-xl font-semibold text-emerald-800">{i.t}</h3>
            <p className="mt-1 text-slate-600">{i.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Benefits() {
  const items = [
    'Membantu menjaga daya tahan tubuh',
    'Mendukung pemulihan & energi harian',
    'Antioksidan alami dari propolis murni',
    'Cocok untuk kebutuhan usia 50+',
  ];
  return (
    <section className="bg-amber-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Manfaat Utama</h2>
      <ul className="mx-auto mt-6 max-w-2xl space-y-3">
        {items.map((b) => (
          <li key={b} className="flex items-start gap-3 rounded-xl bg-white p-4 text-lg text-slate-700">
            <span aria-hidden className="text-emerald-600">✔</span>
            {b}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Composition() {
  return (
    <section className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Komposisi</h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-700">
        {/* TODO: real composition */}
        Ekstrak propolis murni, madu alami, dan bahan herbal pilihan tanpa bahan pengawet
        berbahaya.
      </p>
    </section>
  );
}

export function Testimonial() {
  return (
    <section className="bg-emerald-50 px-4 py-10">
      <figure className="mx-auto max-w-2xl rounded-2xl bg-white p-6 text-center">
        <blockquote className="text-lg italic text-slate-700">
          {/* TODO: real testimonial */}
          “Setelah rutin konsumsi, badan terasa lebih bugar dan jarang sakit.”
        </blockquote>
        <figcaption className="mt-3 font-semibold text-slate-900">— Bapak Hartono, 58 th</figcaption>
      </figure>
    </section>
  );
}

export function Offer() {
  return (
    <section className="px-4 py-10 text-center">
      <h2 className="text-2xl font-bold text-slate-900">Penawaran Spesial Hari Ini</h2>
      <p className="mt-3 text-lg text-slate-500">
        <span className="line-through">{PRODUCT.priceStrikethrough}</span>{' '}
        <span className="text-3xl font-extrabold text-emerald-700">{PRODUCT.price}</span>
      </p>
      <div className="mx-auto mt-6 max-w-md">
        <WhatsAppButton text="Pesan Sekarang via WhatsApp" designVariant={V} />
      </div>
    </section>
  );
}

export function FAQ() {
  const qa = [
    { q: 'Apakah produk ini aman?', a: `Ya, terdaftar BPOM (${PRODUCT.bpom}) dan Halal MUI.` },
    { q: 'Bagaimana cara pemesanan?', a: 'Klik tombol WhatsApp, CS kami akan membantu Anda.' },
    { q: 'Berapa lama pengiriman?', a: 'Umumnya 2–4 hari kerja ke seluruh Indonesia.' },
  ];
  return (
    <section className="bg-amber-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Pertanyaan Umum</h2>
      <div className="mx-auto mt-6 max-w-2xl space-y-3">
        {qa.map((i) => (
          <details key={i.q} className="rounded-xl bg-white p-4">
            <summary className="cursor-pointer text-lg font-semibold text-slate-800">{i.q}</summary>
            <p className="mt-2 text-slate-600">{i.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Replace `src/app/design-1/page.jsx`**

```jsx
import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import { Hero, TrustBar, Certifications, Benefits, Composition, Testimonial, Offer, FAQ } from './_sections';

export default function Design1Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Certifications />
        <Benefits />
        <Composition />
        <Testimonial />
        <Offer />
        <FAQ />
      </main>
      <Footer />
      <StickyCTA designVariant="design-1" />
    </>
  );
}
```

- [ ] **Step 3: Verify + commit**

Run: `npm run lint && npm run build`
Expected: PASS; `/design-1` static.

Run: `npm run dev`, open `/design-1`. Confirm linear layout, large text, sticky CTA, CTA opens `wa.me`.

```bash
git add src/app/design-1
git commit -m "feat: build design-1 authority variant"
```

---

## Task 8: design-2 — Social Proof variant

**Files:**
- Create: `src/app/design-2/_sections.jsx`
- Create: `src/app/design-2/page.jsx`

- [ ] **Step 1: Create `src/app/design-2/_sections.jsx`**

```jsx
import { PRODUCT } from '@/data/product';
import WhatsAppButton from '@/components/Shared/WhatsAppButton';
import TrustBadges from '@/components/Shared/TrustBadges';

const V = 'design-2';

export function Hero() {
  return (
    <section className="bg-amber-50 px-4 py-10 text-center">
      <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
        Dipercaya 10.000+ Keluarga Indonesia
      </h1>
      <p className="mt-4 text-xl text-slate-700">{PRODUCT.tagline}</p>
      <div
        aria-hidden
        className="mx-auto my-6 flex h-56 w-56 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700"
      >
        <span className="text-lg font-semibold">Foto Produk</span>
      </div>
      <WhatsAppButton text="Pesan Sekarang via WhatsApp" designVariant={V} />
    </section>
  );
}

export function StatsBar() {
  const stats = [
    { n: '10.000+', l: 'Pelanggan' },
    { n: '4,9/5', l: 'Rating ⭐' },
    { n: '98%', l: 'Pesan Ulang' },
  ];
  return (
    <section className="bg-emerald-700 px-4 py-6 text-white">
      <div className="mx-auto grid max-w-2xl grid-cols-3 gap-4 text-center">
        {stats.map((s) => (
          <div key={s.l}>
            <p className="text-2xl font-extrabold sm:text-3xl">{s.n}</p>
            <p className="text-sm">{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  const items = [
    { name: 'Ibu Sri, 61 th — Surabaya', q: 'Daya tahan tubuh saya jauh lebih baik sekarang.' },
    { name: 'Bapak Joko, 55 th — Bandung', q: 'Tidak gampang capek lagi saat beraktivitas.' },
    { name: 'Ibu Wati, 57 th — Medan', q: 'Pengiriman cepat dan CS-nya ramah sekali.' },
    { name: 'Bapak Hadi, 63 th — Semarang', q: 'Sudah pesan berkali-kali, hasilnya memuaskan.' },
  ];
  return (
    <section className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Apa Kata Mereka</h2>
      <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
        {items.map((t) => (
          <figure key={t.name} className="rounded-2xl border border-slate-200 bg-white p-5">
            <blockquote className="text-lg italic text-slate-700">“{t.q}”</blockquote>
            <figcaption className="mt-3 font-semibold text-slate-900">— {t.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Benefits() {
  const items = [
    'Membantu menjaga daya tahan tubuh',
    'Mendukung energi & stamina harian',
    'Antioksidan alami dari propolis murni',
    'Aman untuk konsumsi jangka panjang',
  ];
  return (
    <section className="bg-amber-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Manfaat yang Dirasakan</h2>
      <ul className="mx-auto mt-6 max-w-2xl space-y-3">
        {items.map((b) => (
          <li key={b} className="flex items-start gap-3 rounded-xl bg-white p-4 text-lg text-slate-700">
            <span aria-hidden className="text-emerald-600">✔</span>
            {b}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TrustBar() {
  return (
    <section className="border-y border-emerald-100 bg-white px-4 py-6">
      <TrustBadges />
    </section>
  );
}

export function Story() {
  return (
    <section className="bg-emerald-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Kisah Pelanggan</h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-700">
        {/* TODO: real before/after story */}
        Dulu mudah lelah dan sering tidak enak badan. Setelah rutin mengonsumsi {PRODUCT.brand}{' '}
        selama sebulan, aktivitas harian terasa lebih ringan dan bertenaga.
      </p>
    </section>
  );
}

export function Offer() {
  return (
    <section className="px-4 py-10 text-center">
      <h2 className="text-2xl font-bold text-slate-900">Gabung Ribuan Pelanggan Puas</h2>
      <p className="mt-3 text-lg text-slate-500">
        <span className="line-through">{PRODUCT.priceStrikethrough}</span>{' '}
        <span className="text-3xl font-extrabold text-emerald-700">{PRODUCT.price}</span>
      </p>
      <div className="mx-auto mt-6 max-w-md">
        <WhatsAppButton text="Pesan Sekarang via WhatsApp" designVariant={V} />
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create `src/app/design-2/page.jsx`**

```jsx
import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import { Hero, StatsBar, Testimonials, Benefits, TrustBar, Story, Offer } from './_sections';

export default function Design2Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <Testimonials />
        <Benefits />
        <TrustBar />
        <Story />
        <Offer />
      </main>
      <Footer />
      <StickyCTA designVariant="design-2" />
    </>
  );
}
```

- [ ] **Step 3: Verify + commit**

Run: `npm run lint && npm run build`
Expected: PASS; `/design-2` static.

```bash
git add src/app/design-2
git commit -m "feat: build design-2 social proof variant"
```

---

## Task 9: design-3 — Symptom / Education variant

**Files:**
- Create: `src/app/design-3/_sections.jsx`
- Create: `src/app/design-3/page.jsx`

- [ ] **Step 1: Create `src/app/design-3/_sections.jsx`**

```jsx
import { PRODUCT } from '@/data/product';
import WhatsAppButton from '@/components/Shared/WhatsAppButton';
import TrustBadges from '@/components/Shared/TrustBadges';

const V = 'design-3';

export function Hero() {
  return (
    <section className="bg-amber-50 px-4 py-10 text-center">
      <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
        Sering Lelah & Daya Tahan Menurun di Usia 50+?
      </h1>
      <p className="mt-4 text-xl text-slate-700">
        Kenali penyebabnya dan solusi alami dari propolis murni.
      </p>
      <div className="mx-auto mt-6 max-w-md">
        <WhatsAppButton text="Konsultasi Gratis via WhatsApp" designVariant={V} />
      </div>
    </section>
  );
}

export function SymptomChecklist() {
  const items = [
    'Mudah lelah meski aktivitas ringan',
    'Sering pilek atau kurang fit',
    'Pemulihan terasa lebih lama',
    'Stamina menurun dibanding dulu',
  ];
  return (
    <section className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Apakah Anda Mengalami Ini?
      </h2>
      <ul className="mx-auto mt-6 max-w-2xl space-y-3">
        {items.map((s) => (
          <li key={s} className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-lg text-slate-700">
            <span aria-hidden className="text-amber-600">⚠️</span>
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Education() {
  return (
    <section className="bg-emerald-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Apa Itu Propolis?</h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-700">
        {/* TODO: educational copy verified by source */}
        Propolis adalah zat alami yang dihasilkan lebah untuk melindungi sarangnya. Kaya
        antioksidan, propolis dipercaya membantu menjaga daya tahan tubuh — terutama penting di
        usia emas.
      </p>
    </section>
  );
}

export function BenefitsBySymptom() {
  const items = [
    { s: 'Mudah lelah', b: 'Mendukung energi & stamina harian' },
    { s: 'Kurang fit', b: 'Membantu menjaga daya tahan tubuh' },
    { s: 'Pemulihan lambat', b: 'Antioksidan alami mendukung pemulihan' },
  ];
  return (
    <section className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Bagaimana Propolis Membantu</h2>
      <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-3">
        {items.map((i) => (
          <div key={i.s} className="rounded-xl border border-slate-200 bg-white p-5 text-center">
            <p className="font-semibold text-amber-700">{i.s}</p>
            <p className="mt-2 text-slate-700">→ {i.b}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HowToUse() {
  const steps = ['Teteskan sesuai anjuran ke dalam air', 'Minum 1–2 kali sehari', 'Konsumsi rutin setiap hari'];
  return (
    <section className="bg-amber-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Cara Pakai</h2>
      <ol className="mx-auto mt-6 max-w-xl space-y-3">
        {steps.map((s, i) => (
          <li key={s} className="flex items-start gap-3 rounded-xl bg-white p-4 text-lg text-slate-700">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 font-bold text-white">
              {i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function TrustBar() {
  return (
    <section className="border-y border-emerald-100 bg-white px-4 py-6">
      <TrustBadges />
    </section>
  );
}

export function Offer() {
  return (
    <section className="px-4 py-10 text-center">
      <h2 className="text-2xl font-bold text-slate-900">Mulai Jaga Kesehatan Anda</h2>
      <p className="mt-3 text-lg text-slate-500">
        <span className="line-through">{PRODUCT.priceStrikethrough}</span>{' '}
        <span className="text-3xl font-extrabold text-emerald-700">{PRODUCT.price}</span>
      </p>
      <div className="mx-auto mt-6 max-w-md">
        <WhatsAppButton text="Pesan Sekarang via WhatsApp" designVariant={V} />
      </div>
    </section>
  );
}

export function FAQ() {
  const qa = [
    { q: 'Apakah aman untuk usia 50+?', a: 'Ya, diformulasikan aman; konsultasikan bila ada kondisi khusus.' },
    { q: 'Berapa lama terasa manfaatnya?', a: 'Bervariasi tiap orang; konsumsi rutin dianjurkan.' },
    { q: 'Sudah terdaftar BPOM?', a: `Ya, ${PRODUCT.bpom}, dan Halal MUI.` },
  ];
  return (
    <section className="bg-emerald-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Pertanyaan Umum</h2>
      <div className="mx-auto mt-6 max-w-2xl space-y-3">
        {qa.map((i) => (
          <details key={i.q} className="rounded-xl bg-white p-4">
            <summary className="cursor-pointer text-lg font-semibold text-slate-800">{i.q}</summary>
            <p className="mt-2 text-slate-600">{i.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create `src/app/design-3/page.jsx`**

```jsx
import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import { Hero, SymptomChecklist, Education, BenefitsBySymptom, HowToUse, TrustBar, Offer, FAQ } from './_sections';

export default function Design3Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SymptomChecklist />
        <Education />
        <BenefitsBySymptom />
        <HowToUse />
        <TrustBar />
        <Offer />
        <FAQ />
      </main>
      <Footer />
      <StickyCTA designVariant="design-3" />
    </>
  );
}
```

- [ ] **Step 3: Verify + commit**

Run: `npm run lint && npm run build`
Expected: PASS; `/design-3` static.

```bash
git add src/app/design-3
git commit -m "feat: build design-3 symptom/education variant"
```

---

## Task 10: design-4 — Consolidated variant

**Files:**
- Create: `src/app/design-4/_sections.jsx`
- Create: `src/app/design-4/page.jsx`

- [ ] **Step 1: Create `src/app/design-4/_sections.jsx`**

```jsx
import { PRODUCT } from '@/data/product';
import WhatsAppButton from '@/components/Shared/WhatsAppButton';
import TrustBadges from '@/components/Shared/TrustBadges';

const V = 'design-4';

export function Hero() {
  return (
    <section className="bg-amber-50 px-4 py-10 text-center">
      <p className="font-semibold text-emerald-700">Terdaftar BPOM & Halal MUI</p>
      <h1 className="mt-2 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
        Jaga Daya Tahan Tubuh di Usia Emas
      </h1>
      <p className="mt-4 text-xl text-slate-700">{PRODUCT.tagline}</p>
      <div
        aria-hidden
        className="mx-auto my-6 flex h-56 w-56 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700"
      >
        <span className="text-lg font-semibold">Foto Produk</span>
      </div>
      <WhatsAppButton text="Pesan Sekarang via WhatsApp" designVariant={V} />
    </section>
  );
}

export function TrustBar() {
  return (
    <section className="border-y border-emerald-100 bg-white px-4 py-6">
      <TrustBadges />
    </section>
  );
}

export function SymptomHook() {
  const items = ['Mudah lelah', 'Kurang fit', 'Stamina menurun'];
  return (
    <section className="px-4 py-8 text-center">
      <h2 className="text-2xl font-bold text-slate-900">Sering Mengalami Ini di Usia 50+?</h2>
      <div className="mx-auto mt-4 flex max-w-2xl flex-wrap justify-center gap-3">
        {items.map((i) => (
          <span key={i} className="rounded-full bg-amber-100 px-4 py-2 text-lg text-amber-800">
            {i}
          </span>
        ))}
      </div>
    </section>
  );
}

export function Benefits() {
  const items = [
    'Membantu menjaga daya tahan tubuh',
    'Mendukung energi & stamina harian',
    'Antioksidan alami dari propolis murni',
    'Aman untuk konsumsi jangka panjang',
  ];
  return (
    <section className="bg-amber-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Manfaat Utama</h2>
      <ul className="mx-auto mt-6 max-w-2xl space-y-3">
        {items.map((b) => (
          <li key={b} className="flex items-start gap-3 rounded-xl bg-white p-4 text-lg text-slate-700">
            <span aria-hidden className="text-emerald-600">✔</span>
            {b}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SocialProof() {
  const items = [
    { name: 'Ibu Sri, 61 th', q: 'Badan lebih bugar, jarang sakit.' },
    { name: 'Bapak Joko, 55 th', q: 'Tidak gampang capek lagi.' },
  ];
  return (
    <section className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Dipercaya 10.000+ Keluarga</h2>
      <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
        {items.map((t) => (
          <figure key={t.name} className="rounded-2xl border border-slate-200 bg-white p-5">
            <blockquote className="text-lg italic text-slate-700">“{t.q}”</blockquote>
            <figcaption className="mt-3 font-semibold text-slate-900">— {t.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Certifications() {
  return (
    <section className="bg-emerald-50 px-4 py-10 text-center">
      <h2 className="text-2xl font-bold text-slate-900">Aman & Legal</h2>
      <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-700">
        Terdaftar BPOM ({PRODUCT.bpom}), bersertifikat Halal MUI ({PRODUCT.halal}), dan diproduksi
        di pabrik tersertifikasi.
      </p>
    </section>
  );
}

export function Offer() {
  return (
    <section className="px-4 py-10 text-center">
      <h2 className="text-2xl font-bold text-slate-900">Penawaran Terbatas Hari Ini</h2>
      <p className="mt-3 text-lg text-slate-500">
        <span className="line-through">{PRODUCT.priceStrikethrough}</span>{' '}
        <span className="text-3xl font-extrabold text-emerald-700">{PRODUCT.price}</span>
      </p>
      <p className="mt-1 text-amber-700">Stok promo terbatas — pesan sebelum kehabisan.</p>
      <div className="mx-auto mt-6 max-w-md">
        <WhatsAppButton text="Pesan Sekarang via WhatsApp" designVariant={V} />
      </div>
    </section>
  );
}

export function FAQ() {
  const qa = [
    { q: 'Apakah produk ini aman?', a: `Ya, terdaftar BPOM (${PRODUCT.bpom}) dan Halal MUI.` },
    { q: 'Bagaimana cara pesan?', a: 'Klik tombol WhatsApp, CS kami siap membantu.' },
    { q: 'Pengiriman ke mana saja?', a: 'Ke seluruh Indonesia, 2–4 hari kerja.' },
  ];
  return (
    <section className="bg-amber-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Pertanyaan Umum</h2>
      <div className="mx-auto mt-6 max-w-2xl space-y-3">
        {qa.map((i) => (
          <details key={i.q} className="rounded-xl bg-white p-4">
            <summary className="cursor-pointer text-lg font-semibold text-slate-800">{i.q}</summary>
            <p className="mt-2 text-slate-600">{i.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create `src/app/design-4/page.jsx`**

```jsx
import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import { Hero, TrustBar, SymptomHook, Benefits, SocialProof, Certifications, Offer, FAQ } from './_sections';

export default function Design4Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <SymptomHook />
        <Benefits />
        <SocialProof />
        <Certifications />
        <Offer />
        <FAQ />
      </main>
      <Footer />
      <StickyCTA designVariant="design-4" />
    </>
  );
}
```

- [ ] **Step 3: Verify + commit**

Run: `npm run lint && npm run build`
Expected: PASS; `/design-4` static.

```bash
git add src/app/design-4
git commit -m "feat: build design-4 consolidated variant"
```

---

## Task 11: Final verification

**Files:** none (verification only)

- [ ] **Step 1: Full lint + build**

Run: `npm run lint`
Expected: 0 errors.

Run: `npm run build`
Expected: PASS. Confirm in the route table that `/design-1`, `/design-2`, `/design-3`,
`/design-4` are all **static** (prerendered `○`), `/` is a redirect, and NO route is dynamic (`ƒ`).

- [ ] **Step 2: Production smoke test**

Run: `npm run start`, then open each route:
- `http://localhost:3000/` → redirects to `/design-1`
- `/design-1`..`/design-4` each render with Header, sticky CTA, Footer.

Verify per page:
- Body text is large (`text-lg`+), high contrast, linear (no carousel/popup).
- Clicking any CTA navigates to a `https://wa.me/...` URL with the variant in the message.
- With `localStorage` cleared, repeated first-clicks across fresh sessions vary the CS number.

- [ ] **Step 3: Confirm no leftover root `app/`**

Run (PowerShell): `Test-Path app`
Expected: `False`.

- [ ] **Step 4: Final commit (if any cleanup made)**

```bash
git add -A
git commit -m "chore: final verification pass for 4 landing pages"
```

---

## Self-review checklist (completed by plan author)

- **Spec coverage:** migration+delete `app/` (T1) ✓ · redirect (T1) ✓ · SSG/no export (T1,T11) ✓ ·
  config+product (T2) ✓ · sticky-random rotator (T3) ✓ · WhatsAppButton location.href + best-effort
  eventID + guard (T4) ✓ · Header/StickyCTA/Footer/TrustBadges (T5) ✓ · Pixel+Clarity env-guarded (T6) ✓ ·
  4 variant blueprints (T7–T10) ✓ · accessibility tokens (T1 globals, used throughout) ✓.
- **Placeholders:** product/copy `TODO`s are intentional per the "placeholder content" decision, not
  plan gaps; every code step is complete and runnable.
- **Type/name consistency:** `getNextCSNumber`, `WhatsAppButton({text,designVariant})`,
  `StickyCTA({designVariant,text})`, `TrustBadges`, `PRODUCT.*`, `WHATSAPP_NUMBERS` used consistently
  across all tasks. Section export names match each `page.jsx` import list.
- **Risks (from spec §10):** in-app-browser nav (verify T11 step 2), root `app/` deletion (T1 step 6,
  T11 step 3), `crypto.randomUUID` guard (T4 code), static build (T11 step 1).
