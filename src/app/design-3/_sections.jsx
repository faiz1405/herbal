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
