# Product Requirements Document (PRD) v4 - Path-Based Landing Page Propolis (Pure JavaScript Version)

## 1. Project Overview & Metadata
* **Project Name:** Herbal Propolis Landing Page Optimization (JavaScript Version)
* **Target Audience:** Adults aged 50+ (Seniors/Elderly looking for health solutions)
* **Primary Goal:** Drive Meta Ads traffic to 4 isolated sub-paths to test different layouts and consolidate the winning design.
* **Tech Stack:** Next.js (App Router, JavaScript/JSX, Static Site Generation - SSG), Tailwind CSS, Vercel Hosting.
* **URL Paths:** * `domain.com/design-1` (Variant 1: Authority/Security Focus)
  * `domain.com/design-2` (Variant 2: Social Proof/Testimonial Focus)
  * `domain.com/design-3` (Variant 3: Symptom/Education Focus)
  * `domain.com/design-4` (Variant 4: Final Consolidated Winner Design)

---

## 2. Tech Stack & Architecture Design (JavaScript)
The Code Agent must generate isolated route directories under the App Router using pure JavaScript (`.js` and `.jsx`).

### 2.1 Directory Layout
```text
src/
├── app/
│   ├── layout.jsx             # Shared global root layout (Injects Meta Pixel & Clarity Heatmap)
│   ├── page.jsx               # Root domain redirect
│   ├── design-1/
│   │   └── page.jsx           # Entry for Variant 1 (Authority Focus)
│   ├── design-2/
│   │   └── page.jsx           # Entry for Variant 2 (Social Proof Focus)
│   ├── design-3/
│   │   └── page.jsx           # Entry for Variant 3 (Symptom Focus)
│   └── design-4/
│       └── page.jsx           # Entry for Variant 4 (Final Optimized Winner)
├── components/
│   ├── Common/
│   │   ├── Header.jsx         # Clean header with BPOM / Halal badges
│   │   └── StickyCTA.jsx      # Accessible full-width bottom sticky button
│   └── Shared/
│       └── WhatsAppButton.jsx # Component handling rotator logic & Pixel event per route
├── hooks/
│   └── useWARotator.js        # Custom React hook for client-side round-robin
└── data/
    └── config.js              # Static configuration for CS numbers
```

### 2.2 Configuration (`src/data/config.js`)
```javascript
export const WHATSAPP_NUMBERS = [
  { id: 1, name: 'CS Amanda', phone: '6281234567890' },
  { id: 2, name: 'CS Budi', phone: '6289876543210' },
  { id: 3, name: 'CS Citra', phone: '6285555555555' }
];
```

---

## 3. UX/UI Accessibility Requirements (Senior-Friendly)
The Code Agent must adhere to strict **Web Accessibility (WCAG 2.1 AA)** across all 4 design variants:

* **Typography:** Minimum body text size `text-lg` (18px) for readability. Headings should be `text-2xl` to `text-4xl`. Use clear line height (`leading-relaxed`).
* **Color Contrast:** Maintain high contrast ratios. Use pure white (`bg-white`) or light cream (`bg-amber-50/30`) backgrounds with dark slate text (`text-slate-900`). Avoid light-gray body texts.
* **Navigation:** Strictly linear layout. **NO** horizontal carousels, complex slide menus, or random pop-ups that cause cognitive load or confusion.
* **Touch Targets:** Call-To-Action (CTA) buttons must be exceptionally large (`py-5 px-8`, `text-xl` to `text-2xl`) and spanning full width on mobile viewports.

---

## 4. Functional Specifications & Core Logic (JavaScript)

### 4.1 Custom Client-Side WhatsApp Assignment (`src/hooks/useWARotator.js`)
Implement **sticky random assignment** in pure JavaScript that persists the selected CS via `localStorage` to avoid lead disruption upon refresh.

> **Why not true round-robin?** A `localStorage` counter is per-browser, not shared. Meta Ads traffic is mostly *new* browsers, so a counter-based "round-robin" always starts at index 0 → ~100% of leads land on the first CS. Random assignment distributes leads ~evenly across CS over many visitors (law of large numbers) without any server. Use a shared server counter (e.g. Upstash Redis) ONLY if exactly-even distribution is a hard business requirement — that breaks the no-server/SSG constraint.

```javascript
import { WHATSAPP_NUMBERS } from '@/data/config';

export function getNextCSNumber() {
  if (typeof window === 'undefined') return WHATSAPP_NUMBERS[0].phone;

  // 1. Sticky: reuse the CS already assigned to this browser — but only if it
  //    still exists in config (a CS may have been removed/changed).
  const saved = localStorage.getItem('assigned_cs_phone');
  if (saved && WHATSAPP_NUMBERS.some((cs) => cs.phone === saved)) return saved;

  // 2. First touch (or stale assignment): pick a random CS for even spread.
  //    MUST run client-side only (click handler / useEffect) to avoid
  //    React hydration mismatch — never during render.
  const idx = Math.floor(Math.random() * WHATSAPP_NUMBERS.length);
  const selected = WHATSAPP_NUMBERS[idx];

  // 3. Persist the sticky assignment.
  localStorage.setItem('assigned_cs_phone', selected.phone);

  return selected.phone;
}
```

### 4.2 Advanced Event Tracking Configuration (`src/components/Shared/WhatsAppButton.jsx`)
Track conversions at the moment of interaction. Fire the Pixel `Lead` then navigate **same-tab** via `window.location.href` — `fbq` sends events with `navigator.sendBeacon`, which survives page unload, so the event still lands without a `setTimeout` race. Same-tab navigation is the most reliable way to open WhatsApp inside the **Facebook/Instagram in-app browser** (the dominant Meta Ads landing environment), where `window.open('_blank')` is flaky. Attach a *best-effort* `eventID` for future Conversions API (CAPI) dedup — it must never block navigation. Guard against duplicate Lead events on double-tap.

> **Reliability note:** Browser-side Pixel events lose 30–50% of conversions to ad-blockers / iOS ITP, which also degrades Meta's ad-delivery optimization (→ higher cost per lead). The fix is the **Conversions API (CAPI)**: a single Vercel Function (`/api/track`) re-sends the `Lead` server-to-server with the *same* `eventID`, and Meta dedupes the browser + server event into one conversion. An API route does NOT break SSG of the `/design-*` pages, but it adds a server component (explicit trade-off against the "pure SSG / no-server" rule). See the tracking roadmap below for timing.

```javascript
'use client';
import { useRef } from 'react';
import { getNextCSNumber } from '@/hooks/useWARotator';

export default function WhatsAppButton({ text, designVariant }) {
  const firedRef = useRef(false);

  const handleCTAClick = () => {
    const targetPhone = getNextCSNumber();
    const message = encodeURIComponent(`Halo, saya tertarik dengan Herbal Propolis dari halaman ${designVariant}. Mohon info selengkapnya.`);
    const waUrl = `https://wa.me/${targetPhone}?text=${message}`;

    // 1. Fire Lead once. eventID is best-effort (future CAPI dedup) and must
    //    NEVER block navigation — crypto.randomUUID may be absent/throw on old
    //    Android or non-secure contexts.
    if (!firedRef.current && typeof window !== 'undefined' && window.fbq) {
      firedRef.current = true;
      let eventID;
      try { eventID = crypto?.randomUUID?.(); } catch {}
      window.fbq('track', 'Lead', {
        content_name: `Propolis Order Button ${designVariant.toUpperCase()}`,
        content_category: 'E-commerce',
        value: 1,
        currency: 'IDR'
      }, eventID ? { eventID } : undefined);
    }

    // 2. Navigate same-tab. fbq uses navigator.sendBeacon (survives unload), and
    //    location.href reliably opens WhatsApp inside the FB/IG in-app browser
    //    where window.open('_blank') is flaky. Runs unconditionally.
    window.location.href = waUrl;
  };

  return (
    <button 
      onClick={handleCTAClick}
      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xl py-5 rounded-xl shadow-lg transition-all transform active:scale-95 duration-150 focus:outline-none focus:ring-4 focus:ring-emerald-300"
    >
      {text}
    </button>
  );
}
```

### 4.3 Explicit Analytical Layer Injection (`src/app/layout.jsx`)
Inject both **Meta Pixel** and **Microsoft Clarity (Heatmap & Scrollmap)** script tags within the Root Layout safely using Next.js `next/script`.

```javascript
import Script from 'next/script';
import '@/app/globals.css';

export const metadata = {
  title: 'Herbal Propolis Murni Alami',
  description: 'Solusi kesehatan terbaik untuk menjaga daya tahan tubuh di usia emas.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        {/* Microsoft Clarity Script Integration for Heatmap & Scrollmap Tracking */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window,document,"clarity","script","YOUR_CLARITY_PROJECT_ID");
          `}
        </Script>

        {/* Meta Pixel Base Tracking Code Script */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'YOUR_META_PIXEL_ID');
            fbq('track', 'PageView');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
```

### 4.4 Tracking Roadmap (phased)
Ship browser tracking first; add server-side CAPI only once ad spend justifies it. The `eventID` foundation is built in from day one so CAPI can be added later with **no changes to `WhatsAppButton`** — just a new API route.

| Phase | What ships | When |
|-------|-----------|------|
| **MVP / launch** | Pixel browser event + `eventID` + new-tab open | Now. Enough to run the A/B test and see which variant wins — the ~30–50% loss is uniform across variants, so comparison stays fair. |
| **Scale** | Add Meta CAPI via `/api/track` Vercel Function re-sending `Lead` with the same `eventID` | Once ad spend is significant. CAPI's value is highest at scale, where lost events directly inflate cost per lead. |

---

## 5. Route Content Blueprints
*(Same as previous variants, written in senior-accessible linear sections)*

---

## 6. Non-Functional Performance Parameters
* **Compilation Strategy:** Execute Static Site Generation (SSG) for all 4 paths during `next build` to output light HTML pages.