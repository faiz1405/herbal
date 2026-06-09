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
