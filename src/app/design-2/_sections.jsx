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
