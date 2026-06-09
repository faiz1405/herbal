# Copywriting Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace all 4 design variant `_sections.jsx` files with PAS-framework copy aligned to the spec in `docs/superpowers/specs/2026-06-09-copywriting-design.md`, and update each `page.jsx` to match new exported section names.

**Architecture:** Each `_sections.jsx` is a self-contained file of named JSX exports consumed by its sibling `page.jsx`. No shared components need changing. Section names are renamed or added per variant — `page.jsx` imports must mirror the new exports exactly.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind CSS v4, JSX (no TypeScript). No test suite exists — verification is visual (dev server) + static build check.

---

## File Map

| Task | Modify | Section changes |
|------|--------|----------------|
| 1 | `src/app/design-1/_sections.jsx` | Rename: Composition→Solve, Testimonial→Testimonials; Add: ProblemAgitate; Remove: Certifications |
| 1 | `src/app/design-1/page.jsx` | Update imports to match above |
| 2 | `src/app/design-2/_sections.jsx` | Rename: Story→TransformationStory; Add: ProblemRecognition, UrgencyClose; update copy throughout |
| 2 | `src/app/design-2/page.jsx` | Update imports + order |
| 3 | `src/app/design-3/_sections.jsx` | Add: SolutionBridge, Testimonials; Remove: TrustBar; Hero CTA → anchor scroll |
| 3 | `src/app/design-3/page.jsx` | Update imports + order |
| 4 | `src/app/design-4/_sections.jsx` | Rename: SocialProof→Testimonials; Add: StatsBar, ProblemAgitate |
| 4 | `src/app/design-4/page.jsx` | Update imports + order |
| 5 | — | `npm run build` final verification |

---

## Task 1: Design-1 — Authority Variant

**Files:**
- Modify: `src/app/design-1/_sections.jsx`
- Modify: `src/app/design-1/page.jsx`

- [ ] **Step 1: Replace `src/app/design-1/_sections.jsx`**

```jsx
import { PRODUCT } from '@/data/product';
import WhatsAppButton from '@/components/Shared/WhatsAppButton';
import TrustBadges from '@/components/Shared/TrustBadges';

const V = 'design-1';

export function Hero() {
  return (
    <section className="bg-amber-50 px-4 py-10 text-center">
      <p className="font-semibold text-emerald-700">
        Terdaftar BPOM RI · Bersertifikat Halal MUI
      </p>
      <h1 className="mt-2 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
        Akhirnya, Propolis yang Bisa Bapak/Ibu Buktikan Sendiri Keasliannya
      </h1>
      <p className="mt-4 text-xl text-slate-700">
        Di tengah ratusan produk herbal yang beredar, {PRODUCT.brand} hadir dengan bukti nyata
        yang bisa Bapak/Ibu periksa sendiri — bukan sekadar klaim.
      </p>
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

export function ProblemAgitate() {
  return (
    <section className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Jujur — Berapa Produk Herbal yang Sudah Bapak/Ibu Coba Tapi Hasilnya Mengecewakan?
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-700">
        Produk herbal makin mudah ditemukan — di marketplace, di media sosial, di warung sebelah
        rumah. Tampilannya meyakinkan, klaimnya luar biasa.
      </p>
      <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-slate-700">
        Tapi saat dicoba? Hasilnya tidak sesuai harapan. Atau lebih mengkhawatirkan: tidak jelas
        apa kandungannya, tidak ada nomor BPOM yang bisa dicek.
      </p>
      <p className="mx-auto mt-3 max-w-2xl text-center text-lg font-semibold text-slate-800">
        Bapak/Ibu berhak mendapat produk yang benar-benar bisa dipercaya — bukan hanya diklaim
        aman, tapi bisa dibuktikan.
      </p>
    </section>
  );
}

export function Solve() {
  return (
    <section className="bg-emerald-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Inilah yang Membedakan {PRODUCT.brand}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-700">
        {/* TODO: replace with real composition and concentration */}
        {PRODUCT.brand} dibuat dari ekstrak propolis murni yang melewati proses standarisasi ketat
        sebelum sampai ke tangan Bapak/Ibu.
      </p>
      <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-slate-700">
        {/* TODO: replace with real composition list */}
        Kandungannya: ekstrak propolis murni, madu alami, dan bahan herbal pilihan tanpa pengawet
        berbahaya.
      </p>
      <p className="mx-auto mt-4 max-w-2xl text-center text-base font-semibold text-emerald-700">
        Setiap produksi diuji di laboratorium tersertifikasi. Nomor registrasi BPOM{' '}
        {PRODUCT.bpom} bisa dicek langsung di cekbpom.go.id.
      </p>
    </section>
  );
}

export function Benefits() {
  const items = [
    'Daya tahan tubuh terasa lebih terjaga',
    'Energi harian lebih stabil — tidak mudah lelah di tengah aktivitas',
    'Perlindungan antioksidan alami untuk sel-sel tubuh',
    'Aman dikonsumsi jangka panjang — diformulasikan untuk usia 50+',
  ];
  return (
    <section className="bg-amber-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Manfaat yang Bisa Bapak/Ibu Rasakan
      </h2>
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

export function Testimonials() {
  const items = [
    {
      // TODO: replace with real testimonial — sebutkan perubahan konkret + durasi
      q: 'Setelah rutin konsumsi, badan terasa lebih bugar dan tidak mudah sakit.',
      name: '[NAMA_1]',
      detail: '[USIA_1] th · [KOTA_1]',
    },
    {
      // TODO: replace with real testimonial
      q: 'Stamina membaik, aktivitas sehari-hari terasa lebih ringan.',
      name: '[NAMA_2]',
      detail: '[USIA_2] th · [KOTA_2]',
    },
  ];
  return (
    <section className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Kata Mereka yang Sudah Merasakan
      </h2>
      <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
        {items.map((t) => (
          <figure key={t.name} className="rounded-2xl border border-slate-200 bg-white p-5">
            <blockquote className="text-lg italic text-slate-700">"{t.q}"</blockquote>
            <figcaption className="mt-3 font-semibold text-slate-900">
              — {t.name}, {t.detail}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Offer() {
  return (
    <section className="px-4 py-10 text-center">
      <h2 className="text-2xl font-bold text-slate-900">Penawaran Khusus Hari Ini</h2>
      <p className="mt-3 text-lg text-slate-500">
        <span className="line-through">{PRODUCT.priceStrikethrough}</span>{' '}
        <span className="text-3xl font-extrabold text-emerald-700">{PRODUCT.price}</span>
      </p>
      <p className="mt-1 text-slate-500">Harga promo berlaku selama stok masih tersedia.</p>
      <div className="mx-auto mt-6 max-w-md">
        <WhatsAppButton text="Pesan Sekarang via WhatsApp" designVariant={V} />
      </div>
    </section>
  );
}

export function FAQ() {
  const qa = [
    {
      q: 'Nomor BPOM-nya asli? Bisa dicek sendiri?',
      a: `Bisa. Nomor registrasi kami ${PRODUCT.bpom} — cek langsung di cekbpom.go.id. Halal MUI: ${PRODUCT.halal}.`,
    },
    {
      q: 'Aman untuk penderita kondisi tertentu seperti diabetes atau hipertensi?',
      a: 'Umumnya aman. Namun jika Bapak/Ibu sedang dalam pengobatan dokter, sebaiknya konsultasikan terlebih dahulu.',
    },
    {
      q: 'Berapa lama sampai terasa manfaatnya?',
      a: 'Bervariasi tiap orang. Sebagian pelanggan merasakan perubahan dalam 2–4 minggu konsumsi rutin.',
    },
    {
      q: 'Bagaimana cara memesan?',
      a: 'Klik tombol WhatsApp — CS kami akan konfirmasi stok dan membantu proses pesanan Bapak/Ibu.',
    },
  ];
  return (
    <section className="bg-amber-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Pertanyaan yang Sering Ditanyakan
      </h2>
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
import { Hero, TrustBar, ProblemAgitate, Solve, Benefits, Testimonials, Offer, FAQ } from './_sections';

export default function Design1Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <ProblemAgitate />
        <Solve />
        <Benefits />
        <Testimonials />
        <Offer />
        <FAQ />
      </main>
      <Footer />
      <StickyCTA designVariant="design-1" />
    </>
  );
}
```

- [ ] **Step 3: Verify visually**

Run: `npm run dev`  
Open: `http://localhost:3000/design-1`

Check:
- Hero headline reads "Akhirnya, Propolis yang Bisa Bapak/Ibu Buktikan Sendiri Keasliannya"
- ProblemAgitate section appears (not the old Certifications 4-grid)
- Solve section shows BPOM number from PRODUCT
- 2 testimonial cards render (placeholder names visible)
- 4 FAQ items expand correctly
- No console errors

- [ ] **Step 4: Commit**

```bash
git add src/app/design-1/_sections.jsx src/app/design-1/page.jsx
git commit -m "copy(design-1): apply PAS authority framework — problem-agitate-solve structure"
```

---

## Task 2: Design-2 — Social Proof Variant

**Files:**
- Modify: `src/app/design-2/_sections.jsx`
- Modify: `src/app/design-2/page.jsx`

- [ ] **Step 1: Replace `src/app/design-2/_sections.jsx`**

```jsx
import { PRODUCT } from '@/data/product';
import WhatsAppButton from '@/components/Shared/WhatsAppButton';

const V = 'design-2';

export function Hero() {
  return (
    <section className="bg-amber-50 px-4 py-10 text-center">
      <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
        10.000+ Keluarga Indonesia Sudah Membuktikan.{' '}
        <span className="text-emerald-700">Kapan Giliran Bapak/Ibu?</span>
      </h1>
      <p className="mt-4 text-xl text-slate-700">
        Bergabunglah dengan mereka yang sudah merasakan bedanya — lebih bugar, lebih aktif, lebih
        menikmati setiap hari di usia emas.
      </p>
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

export function ProblemRecognition() {
  const symptoms = [
    'Mudah lelah meski aktivitas tidak berlebihan',
    'Lebih sering tidak enak badan belakangan ini',
    'Stamina terasa jauh berbeda dibanding 10 tahun lalu',
    'Pemulihan terasa makin lama dari biasanya',
  ];
  return (
    <section className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Apakah Bapak/Ibu Juga Merasakan Ini?
      </h2>
      <ul className="mx-auto mt-6 max-w-2xl space-y-3">
        {symptoms.map((s) => (
          <li
            key={s}
            className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-lg text-slate-700"
          >
            <span aria-hidden className="text-amber-600">☑</span>
            {s}
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-6 max-w-2xl text-center text-lg font-semibold text-slate-800">
        Kalau iya — Bapak/Ibu tidak sendiri. Dan 10.000+ orang sudah menemukan jawabannya.
      </p>
    </section>
  );
}

export function StatsBar() {
  const stats = [
    { n: '10.000+', l: 'Pelanggan Aktif' },
    { n: '4,9/5 ⭐', l: 'Rating Rata-rata' },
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
    {
      // TODO: replace — kutipan harus spesifik: durasi + perubahan konkret
      q: '[KUTIPAN_1] — sebutkan perubahan konkret yang dirasakan.',
      name: '[NAMA_1]',
      detail: '[USIA_1] th — [KOTA_1]',
    },
    {
      q: '[KUTIPAN_2] — sebutkan perubahan konkret yang dirasakan.',
      name: '[NAMA_2]',
      detail: '[USIA_2] th — [KOTA_2]',
    },
    {
      q: '[KUTIPAN_3] — sebutkan perubahan konkret yang dirasakan.',
      name: '[NAMA_3]',
      detail: '[USIA_3] th — [KOTA_3]',
    },
    {
      q: '[KUTIPAN_4] — sebutkan perubahan konkret yang dirasakan.',
      name: '[NAMA_4]',
      detail: '[USIA_4] th — [KOTA_4]',
    },
  ];
  return (
    <section className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Apa Kata Mereka</h2>
      <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
        {items.map((t) => (
          <figure key={t.name} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-amber-500" aria-hidden>⭐⭐⭐⭐⭐</p>
            <blockquote className="mt-2 text-lg italic text-slate-700">"{t.q}"</blockquote>
            <figcaption className="mt-3 font-semibold text-slate-900">
              — {t.name}, {t.detail}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function TransformationStory() {
  return (
    <section className="bg-emerald-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Dari Mudah Lelah ke Aktif Kembali</h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-700">
        {/* TODO: replace placeholders — nama nyata, durasi, aktivitas spesifik */}
        [NAMA_1] tadinya ragu. Di usia [USIA_1], ia sudah mencoba beberapa suplemen herbal tapi
        hasilnya tidak konsisten. Setelah rutin mengonsumsi {PRODUCT.brand} selama [DURASI], ia
        mulai merasakan perbedaan nyata — aktivitas sehari-hari terasa lebih ringan, dan ia bisa
        kembali [AKTIVITAS_SPESIFIK] bersama keluarga.
      </p>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg italic font-medium text-emerald-800">
        {/* TODO: kutipan asli dari pelanggan yang sama */}
        "[KUTIPAN_1]"
      </p>
    </section>
  );
}

export function Benefits() {
  const items = [
    'Daya tahan tubuh terasa lebih terjaga',
    'Energi harian lebih stabil dan konsisten',
    'Antioksidan alami dari propolis murni',
    'Aman untuk konsumsi jangka panjang',
  ];
  return (
    <section className="bg-amber-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Ini yang Mereka Rasakan — dan Bisa Bapak/Ibu Rasakan Juga
      </h2>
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

export function Offer() {
  return (
    <section className="px-4 py-10 text-center">
      <h2 className="text-2xl font-bold text-slate-900">Gabung 10.000+ Pelanggan yang Sudah Puas</h2>
      <p className="mt-3 text-lg text-slate-500">
        <span className="line-through">{PRODUCT.priceStrikethrough}</span>{' '}
        <span className="text-3xl font-extrabold text-emerald-700">{PRODUCT.price}</span>
      </p>
      <div className="mx-auto mt-6 max-w-md">
        <WhatsAppButton text="Ya, Saya Mau Bergabung →" designVariant={V} />
      </div>
    </section>
  );
}

export function UrgencyClose() {
  return (
    <section className="bg-amber-50 px-4 py-10 text-center">
      <figure className="mx-auto max-w-2xl rounded-2xl bg-white p-6">
        <p className="text-lg text-amber-500" aria-hidden>⭐⭐⭐⭐⭐</p>
        <blockquote className="mt-2 text-lg italic text-slate-700">
          {/* TODO: real closing testimonial */}
          "[KUTIPAN_4]"
        </blockquote>
        <figcaption className="mt-3 font-semibold text-slate-900">
          — [NAMA_4], [USIA_4] th · [KOTA_4]
        </figcaption>
      </figure>
      <p className="mt-6 font-semibold text-amber-700">
        {/* TODO: update with real stock count if tracked, or remove if not */}
        Stok promo terbatas — pesan sekarang sebelum harga kembali normal.
      </p>
      <div className="mx-auto mt-4 max-w-md">
        <WhatsAppButton text="Pesan Sekarang via WhatsApp" designVariant={V} />
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Replace `src/app/design-2/page.jsx`**

```jsx
import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import {
  Hero,
  ProblemRecognition,
  StatsBar,
  Testimonials,
  TransformationStory,
  Benefits,
  Offer,
  UrgencyClose,
} from './_sections';

export default function Design2Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProblemRecognition />
        <StatsBar />
        <Testimonials />
        <TransformationStory />
        <Benefits />
        <Offer />
        <UrgencyClose />
      </main>
      <Footer />
      <StickyCTA designVariant="design-2" />
    </>
  );
}
```

- [ ] **Step 3: Verify visually**

Open: `http://localhost:3000/design-2`

Check:
- Hero headline ends with "Kapan Giliran Bapak/Ibu?" in emerald
- ProblemRecognition shows 4 symptom checkboxes ABOVE the stats bar
- StatsBar shows "Pelanggan Aktif" (not just "Pelanggan") and "Rating Rata-rata"
- Testimonials have ⭐⭐⭐⭐⭐ stars above each quote
- Offer CTA reads "Ya, Saya Mau Bergabung →"
- UrgencyClose section appears at the bottom with a second CTA
- No console errors

- [ ] **Step 4: Commit**

```bash
git add src/app/design-2/_sections.jsx src/app/design-2/page.jsx
git commit -m "copy(design-2): apply PAS social proof framework — FOMO entry + urgency close"
```

---

## Task 3: Design-3 — Education Variant

**Files:**
- Modify: `src/app/design-3/_sections.jsx`
- Modify: `src/app/design-3/page.jsx`

**Note:** Hero CTA is an anchor scroll (`<a href="#symptom-checklist">`), NOT WhatsApp. TrustBar is removed. WhatsApp CTA first appears in `Offer` (Section 8).

- [ ] **Step 1: Replace `src/app/design-3/_sections.jsx`**

```jsx
import { PRODUCT } from '@/data/product';
import WhatsAppButton from '@/components/Shared/WhatsAppButton';

const V = 'design-3';

export function Hero() {
  return (
    <section className="bg-amber-50 px-4 py-10 text-center">
      <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
        Kenapa Tubuh di Atas 50 Makin Mudah Lelah?
        <br />
        <span className="text-emerald-700">Ini Penjelasannya — dan Solusi Alaminya.</span>
      </h1>
      <p className="mt-4 text-xl text-slate-700">
        Pahami dulu apa yang terjadi pada tubuh Bapak/Ibu. Solusinya ternyata sudah ada di alam
        sejak ribuan tahun.
      </p>
      <div className="mx-auto mt-6 max-w-md">
        <a
          href="#symptom-checklist"
          className="block w-full rounded-2xl bg-emerald-600 px-8 py-5 text-center text-xl font-bold text-white transition-colors hover:bg-emerald-700"
        >
          Pelajari Lebih Lanjut ↓
        </a>
      </div>
    </section>
  );
}

export function SymptomChecklist() {
  const items = [
    'Mudah lelah meski sudah cukup istirahat',
    'Sering merasa kurang fit atau mudah masuk angin',
    'Pemulihan terasa lebih lama dari biasanya',
    'Stamina tidak seperti dulu lagi',
  ];
  return (
    <section id="symptom-checklist" className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Apakah Bapak/Ibu Mengalami Ini?
      </h2>
      <ul className="mx-auto mt-6 max-w-2xl space-y-3">
        {items.map((s) => (
          <li
            key={s}
            className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-lg text-slate-700"
          >
            <span aria-hidden className="text-amber-600">☑</span>
            {s}
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-6 max-w-2xl text-center text-lg font-semibold text-slate-800">
        Ini bukan sekadar "efek penuaan yang harus diterima". Ada penjelasannya — dan ada yang
        bisa dilakukan.
      </p>
    </section>
  );
}

export function Education() {
  return (
    <section className="bg-emerald-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Kenapa Ini Terjadi di Usia 50+?</h2>
      <div className="mx-auto mt-4 max-w-2xl space-y-4 text-lg text-slate-700">
        <p>
          Seiring bertambahnya usia, sistem imun tubuh mulai bekerja kurang optimal. Produksi
          antioksidan alami menurun, membuat sel-sel tubuh lebih rentan terhadap radikal bebas dan
          infeksi.
        </p>
        <p>
          Akibatnya: tubuh lebih mudah lelah, pemulihan lebih lambat, dan daya tahan tubuh melemah
          — bahkan tanpa aktivitas yang berlebihan.
        </p>
        <div className="rounded-2xl bg-white p-6">
          <h3 className="text-xl font-bold text-emerald-800">Apa itu Propolis?</h3>
          <p className="mt-2">
            {/* TODO: verify health claims with a qualified source before launch */}
            Propolis adalah zat pelindung alami yang dihasilkan lebah untuk menjaga kesehatan
            sarangnya. Kaya flavonoid dan senyawa fenolik — antioksidan alami yang membantu tubuh
            melindungi dirinya sendiri.
          </p>
          <p className="mt-3">
            Propolis telah digunakan dalam tradisi pengobatan alami selama ribuan tahun, dan kini
            tersedia dalam bentuk yang terstandarisasi dan terdaftar resmi.
          </p>
        </div>
      </div>
    </section>
  );
}

export function SolutionBridge() {
  return (
    <section className="px-4 py-10 text-center">
      <h2 className="text-2xl font-bold text-slate-900">Di Sinilah {PRODUCT.brand} Bekerja</h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-700">
        {/* TODO: add real concentration value */}
        {PRODUCT.brand} mengandung ekstrak propolis murni yang membantu mengisi kembali "tameng
        alami" tubuh Bapak/Ibu — diformulasikan khusus untuk mendukung kesehatan di usia emas.
      </p>
      <p className="mx-auto mt-4 max-w-2xl text-base font-semibold text-emerald-700">
        Terdaftar BPOM RI ({PRODUCT.bpom}) · Halal MUI ({PRODUCT.halal})
      </p>
    </section>
  );
}

export function BenefitsBySymptom() {
  const items = [
    { s: 'Mudah lelah', b: 'Mendukung produksi energi di tingkat sel' },
    { s: 'Sering tidak fit', b: 'Membantu sistem imun bekerja lebih optimal' },
    { s: 'Pemulihan lambat', b: 'Antioksidan alami mempercepat pemulihan sel tubuh' },
  ];
  return (
    <section className="bg-amber-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Bagaimana {PRODUCT.brand} Menjawab Setiap Gejala
      </h2>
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
  const steps = [
    // TODO: replace with exact usage instructions from product label
    '[CARA_PAKAI_STEP_1]',
    '[CARA_PAKAI_STEP_2]',
    'Konsumsi rutin setiap hari untuk hasil yang konsisten',
  ];
  return (
    <section className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">Mudah Dikonsumsi Setiap Hari</h2>
      <p className="mt-2 text-center text-slate-600">
        Tidak perlu perubahan gaya hidup besar — cukup jadikan bagian dari rutinitas Bapak/Ibu.
      </p>
      <ol className="mx-auto mt-6 max-w-xl space-y-3">
        {steps.map((s, i) => (
          <li
            key={s}
            className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4 text-lg text-slate-700"
          >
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

export function Testimonials() {
  const items = [
    {
      // TODO: replace — kutipan harus spesifik: durasi + perubahan konkret
      q: '[KUTIPAN_1] — sebutkan perubahan konkret dan durasinya.',
      name: '[NAMA_1]',
      detail: '[USIA_1] th · [KOTA_1]',
    },
    {
      q: '[KUTIPAN_2] — sebutkan perubahan konkret dan durasinya.',
      name: '[NAMA_2]',
      detail: '[USIA_2] th · [KOTA_2]',
    },
  ];
  return (
    <section className="bg-emerald-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Mereka yang Sudah Mencoba dan Merasakan
      </h2>
      <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
        {items.map((t) => (
          <figure key={t.name} className="rounded-2xl border border-slate-200 bg-white p-5">
            <blockquote className="text-lg italic text-slate-700">"{t.q}"</blockquote>
            <figcaption className="mt-3 font-semibold text-slate-900">
              — {t.name}, {t.detail}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Offer() {
  return (
    <section className="px-4 py-10 text-center">
      <h2 className="text-2xl font-bold text-slate-900">
        Mulai Perjalanan Menuju Usia Emas yang Lebih Bugar
      </h2>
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
    {
      q: 'Apakah ada efek samping?',
      a: 'Umumnya tidak ada efek samping. Jika Bapak/Ibu memiliki alergi terhadap produk lebah (madu, lilin), konsultasikan dengan dokter sebelum mengonsumsi.',
    },
    {
      q: 'Berapa lama harus dikonsumsi untuk merasakan manfaatnya?',
      // TODO: replace [DURASI_ANJURAN] with real recommended duration from product label
      a: 'Untuk hasil optimal, konsumsi rutin selama minimal [DURASI_ANJURAN]. Banyak pelanggan menjadikannya bagian tetap dari rutinitas harian.',
    },
    {
      q: 'Sudah terdaftar BPOM dan Halal?',
      a: `Ya — BPOM RI ${PRODUCT.bpom} · Halal MUI ${PRODUCT.halal}.`,
    },
    {
      q: 'Bagaimana cara memesan?',
      a: 'Klik tombol WhatsApp — CS kami akan bantu proses pesanan Bapak/Ibu.',
    },
  ];
  return (
    <section className="bg-amber-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Pertanyaan yang Sering Ditanyakan
      </h2>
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

- [ ] **Step 2: Replace `src/app/design-3/page.jsx`**

```jsx
import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import {
  Hero,
  SymptomChecklist,
  Education,
  SolutionBridge,
  BenefitsBySymptom,
  HowToUse,
  Testimonials,
  Offer,
  FAQ,
} from './_sections';

export default function Design3Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SymptomChecklist />
        <Education />
        <SolutionBridge />
        <BenefitsBySymptom />
        <HowToUse />
        <Testimonials />
        <Offer />
        <FAQ />
      </main>
      <Footer />
      <StickyCTA designVariant="design-3" />
    </>
  );
}
```

- [ ] **Step 3: Verify visually**

Open: `http://localhost:3000/design-3`

Check:
- Hero CTA reads "Pelajari Lebih Lanjut ↓" — clicking it scrolls down to the symptom checklist (no WhatsApp opens)
- No TrustBadges bar visible anywhere on this page
- Education section has two paragraphs + a white card with "Apa itu Propolis?"
- SolutionBridge section shows BPOM + Halal numbers
- BenefitsBySymptom title includes PRODUCT.brand name
- HowToUse shows steps with [CARA_PAKAI_STEP_1/2] placeholders (expected)
- Testimonials section (emerald-50 bg) has 2 placeholder cards
- First WhatsApp button appears at the Offer section (Section 8)
- No console errors

- [ ] **Step 4: Commit**

```bash
git add src/app/design-3/_sections.jsx src/app/design-3/page.jsx
git commit -m "copy(design-3): apply PAS education framework — curiosity entry + solution bridge"
```

---

## Task 4: Design-4 — Consolidated Variant

**Files:**
- Modify: `src/app/design-4/_sections.jsx`
- Modify: `src/app/design-4/page.jsx`

- [ ] **Step 1: Replace `src/app/design-4/_sections.jsx`**

```jsx
import { PRODUCT } from '@/data/product';
import WhatsAppButton from '@/components/Shared/WhatsAppButton';

const V = 'design-4';

export function Hero() {
  return (
    <section className="bg-amber-50 px-4 py-10 text-center">
      <p className="font-semibold text-emerald-700">
        Terdaftar BPOM RI · Halal MUI
      </p>
      <h1 className="mt-2 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
        Jaga Daya Tahan Tubuh di Usia Emas —{' '}
        <span className="text-emerald-700">
          Dengan Propolis yang Sudah Dibuktikan 10.000+ Keluarga Indonesia
        </span>
      </h1>
      <p className="mt-4 text-xl text-slate-700">
        Solusi alami yang aman, terverifikasi, dan mudah dikonsumsi setiap hari.
      </p>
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

export function SymptomHook() {
  const items = ['Mudah lelah', 'Daya tahan menurun', 'Stamina berkurang'];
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

export function StatsBar() {
  const stats = [
    { n: '10.000+', l: 'Pelanggan Aktif' },
    { n: '4,9/5 ⭐', l: 'Rating Rata-rata' },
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

export function ProblemAgitate() {
  return (
    <section className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Menua Itu Wajar. Tapi Terus-Terusan Lelah dan Tidak Fit — Bukan.
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-700">
        Di usia 50+, tubuh membutuhkan dukungan ekstra. Sistem imun tidak lagi seoptimal dulu,
        produksi antioksidan alami menurun.
      </p>
      <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-slate-700">
        Kalau dibiarkan, kualitas hidup yang Bapak/Ibu inginkan — aktif bersama keluarga,
        menikmati hari tanpa hambatan — perlahan tergerus.
      </p>
      <p className="mx-auto mt-3 max-w-2xl text-center text-lg font-semibold text-slate-800">
        {PRODUCT.brand} hadir untuk membantu tubuh Bapak/Ibu bekerja lebih baik, secara alami,
        setiap hari.
      </p>
    </section>
  );
}

export function Benefits() {
  const items = [
    'Daya tahan tubuh terasa lebih terjaga',
    'Energi harian lebih stabil — tidak mudah lelah',
    'Antioksidan alami melindungi sel-sel tubuh',
    'Aman dikonsumsi jangka panjang untuk usia 50+',
  ];
  return (
    <section className="bg-amber-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Manfaat yang Dirasakan Pelanggan Kami
      </h2>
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

export function Testimonials() {
  const items = [
    {
      // TODO: replace — kutipan harus spesifik: durasi + perubahan konkret
      q: '[KUTIPAN_1] — sebutkan perubahan konkret yang dirasakan.',
      name: '[NAMA_1]',
      detail: '[USIA_1] th · [KOTA_1]',
    },
    {
      q: '[KUTIPAN_2] — sebutkan perubahan konkret yang dirasakan.',
      name: '[NAMA_2]',
      detail: '[USIA_2] th · [KOTA_2]',
    },
    {
      q: '[KUTIPAN_3] — sebutkan perubahan konkret yang dirasakan.',
      name: '[NAMA_3]',
      detail: '[USIA_3] th · [KOTA_3]',
    },
  ];
  return (
    <section className="px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Dipercaya Ribuan Keluarga Indonesia
      </h2>
      <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-3">
        {items.map((t) => (
          <figure key={t.name} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-amber-500" aria-hidden>⭐⭐⭐⭐⭐</p>
            <blockquote className="mt-2 text-lg italic text-slate-700">"{t.q}"</blockquote>
            <figcaption className="mt-3 font-semibold text-slate-900">
              — {t.name}, {t.detail}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Certifications() {
  const items = [
    `Terdaftar BPOM RI (${PRODUCT.bpom})`,
    `Bersertifikat Halal MUI (${PRODUCT.halal})`,
    'Diproduksi di Fasilitas GMP Tersertifikasi',
    'Diuji Laboratorium Independen',
  ];
  return (
    <section className="bg-emerald-50 px-4 py-10 text-center">
      <h2 className="text-2xl font-bold text-slate-900">
        Aman. Legal. Bisa Bapak/Ibu Buktikan Sendiri.
      </h2>
      <div className="mx-auto mt-6 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-2 rounded-xl bg-white p-4 text-slate-700">
            <span aria-hidden className="text-emerald-600">✔</span>
            {item}
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-500">
        Nomor BPOM bisa dicek langsung di cekbpom.go.id
      </p>
    </section>
  );
}

export function Offer() {
  return (
    <section className="px-4 py-10 text-center">
      <h2 className="text-2xl font-bold text-slate-900">
        Penawaran Terbatas — Harga Promo Hari Ini
      </h2>
      <p className="mt-3 text-lg text-slate-500">
        <span className="line-through">{PRODUCT.priceStrikethrough}</span>{' '}
        <span className="text-3xl font-extrabold text-emerald-700">{PRODUCT.price}</span>
      </p>
      <p className="mt-1 font-semibold text-amber-700">
        Stok promo terbatas — pesan sekarang sebelum harga kembali normal.
      </p>
      <div className="mx-auto mt-6 max-w-md">
        <WhatsAppButton text="Pesan Sekarang via WhatsApp" designVariant={V} />
      </div>
    </section>
  );
}

export function FAQ() {
  const qa = [
    {
      q: 'Nomor BPOM-nya bisa dicek sendiri?',
      a: `Bisa. Cek ${PRODUCT.bpom} di cekbpom.go.id. Halal MUI: ${PRODUCT.halal}.`,
    },
    {
      q: 'Aman untuk kondisi medis tertentu (diabetes, hipertensi)?',
      a: 'Umumnya aman. Konsultasikan dengan dokter jika sedang dalam pengobatan.',
    },
    {
      q: 'Berapa lama sampai terasa manfaatnya?',
      a: 'Sebagian pelanggan merasakan perubahan dalam 2–4 minggu konsumsi rutin.',
    },
    {
      q: 'Pengiriman ke mana saja?',
      a: 'Ke seluruh Indonesia. Estimasi 2–4 hari kerja.',
    },
    {
      q: 'Bagaimana cara memesan?',
      a: 'Klik tombol WhatsApp — CS kami siap membantu konfirmasi stok dan pesanan.',
    },
  ];
  return (
    <section className="bg-amber-50 px-4 py-10">
      <h2 className="text-center text-2xl font-bold text-slate-900">
        Pertanyaan yang Sering Ditanyakan
      </h2>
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

- [ ] **Step 2: Replace `src/app/design-4/page.jsx`**

```jsx
import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import {
  Hero,
  SymptomHook,
  StatsBar,
  ProblemAgitate,
  Benefits,
  Testimonials,
  Certifications,
  Offer,
  FAQ,
} from './_sections';

export default function Design4Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SymptomHook />
        <StatsBar />
        <ProblemAgitate />
        <Benefits />
        <Testimonials />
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

- [ ] **Step 3: Verify visually**

Open: `http://localhost:3000/design-4`

Check:
- Hero badge reads "Terdaftar BPOM RI · Halal MUI" (dot separator, not &)
- Hero headline has emerald span on second line
- SymptomHook pills show "Daya tahan menurun" (updated from "Kurang fit")
- StatsBar (emerald bg) appears after symptom pills
- ProblemAgitate section appears with "Menua Itu Wajar" headline
- Testimonials render in a 3-column grid (sm:grid-cols-3)
- Certifications shows 4 items in 2-column grid with cekbpom note
- FAQ has 5 items (not 3)
- No console errors

- [ ] **Step 4: Commit**

```bash
git add src/app/design-4/_sections.jsx src/app/design-4/page.jsx
git commit -m "copy(design-4): apply consolidated PAS framework — symptom + social proof + authority"
```

---

## Task 5: Final Build Verification

**Files:** None modified

- [ ] **Step 1: Run production build**

```bash
npm run build
```

Expected output — all 4 routes must show `○` (static):
```
Route (app)                    Size
○ /                            ...
○ /design-1                    ...
○ /design-2                    ...
○ /design-3                    ...
○ /design-4                    ...
```

If any route shows `λ` (server) or `ƒ` (dynamic), check for `async` data fetching or `revalidate` accidentally introduced.

- [ ] **Step 2: Spot-check built output**

```bash
npm run start
```

Open each route in browser and verify no hydration errors in console:
- `http://localhost:3000/design-1` — Hero headline correct
- `http://localhost:3000/design-2` — ProblemRecognition above StatsBar
- `http://localhost:3000/design-3` — anchor scroll works, no WA button in hero
- `http://localhost:3000/design-4` — 3-column testimonial grid renders

- [ ] **Step 3: Commit build confirmation**

```bash
git add -A
git commit -m "copy: all 4 variants pass static build — PAS copywriting rollout complete"
```
