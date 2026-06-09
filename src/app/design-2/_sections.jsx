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
