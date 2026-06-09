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
