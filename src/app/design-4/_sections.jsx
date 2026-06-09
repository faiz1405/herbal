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
