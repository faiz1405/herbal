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
