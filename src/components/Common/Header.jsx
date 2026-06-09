import { PRODUCT } from '@/data/product';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-amber-50/95 backdrop-blur border-b border-amber-200">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <span className="text-xl font-extrabold text-emerald-800">{PRODUCT.brand}</span>
        <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
          <span className="rounded-full bg-emerald-100 px-3 py-1">BPOM</span>
          <span className="rounded-full bg-emerald-100 px-3 py-1">Halal</span>
        </div>
      </div>
    </header>
  );
}
