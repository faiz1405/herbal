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
