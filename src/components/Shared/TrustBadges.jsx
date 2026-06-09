import { PRODUCT } from '@/data/product';

function Badge({ label, value }) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2">
      <span aria-hidden className="text-emerald-700 text-xl">✔</span>
      <span className="font-semibold text-slate-800">
        {label}
        {value ? <span className="block text-sm font-normal text-slate-500">{value}</span> : null}
      </span>
    </div>
  );
}

export default function TrustBadges({ className = '' }) {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
      <Badge label="Terdaftar BPOM" value={PRODUCT.bpom} />
      <Badge label="Halal MUI" value={PRODUCT.halal} />
      <Badge label="Pabrik Tersertifikasi" />
    </div>
  );
}
