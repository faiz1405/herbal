import { PRODUCT } from '@/data/product';

export default function Footer() {
  return (
    <footer className="bg-slate-50 px-4 py-8 pb-28 text-center text-base text-slate-500">
      <p className="font-semibold text-slate-700">{PRODUCT.brand}</p>
      <p className="mt-2 mx-auto max-w-xl">
        Produk ini adalah suplemen kesehatan dan bukan pengganti pengobatan medis.
        Konsultasikan dengan dokter bila gejala berlanjut.
      </p>
      <p className="mt-2">BPOM {PRODUCT.bpom} · Halal {PRODUCT.halal}</p>
      <p className="mt-4 text-sm">© 2026 {PRODUCT.brand}. Seluruh hak cipta dilindungi.</p>
    </footer>
  );
}
