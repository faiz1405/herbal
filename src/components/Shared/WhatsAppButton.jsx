'use client';
import { useRef } from 'react';
import { getNextCSNumber } from '@/hooks/useWARotator';

export default function WhatsAppButton({ text, designVariant, className = '' }) {
  const firedRef = useRef(false);

  const handleCTAClick = () => {
    const targetPhone = getNextCSNumber();
    const message = encodeURIComponent(
      `Halo, saya tertarik dengan Herbal Propolis dari halaman ${designVariant}. Mohon info selengkapnya.`,
    );
    const waUrl = `https://wa.me/${targetPhone}?text=${message}`;

    // Fire Lead once. eventID is best-effort (future CAPI dedup) and must NEVER
    // block navigation (crypto.randomUUID can be absent/throw on old Android).
    if (!firedRef.current && typeof window !== 'undefined' && window.fbq) {
      firedRef.current = true;
      let eventID;
      try {
        eventID = crypto?.randomUUID?.();
      } catch {}
      window.fbq(
        'track',
        'Lead',
        {
          content_name: `Propolis Order Button ${designVariant.toUpperCase()}`,
          content_category: 'E-commerce',
          value: 1,
          currency: 'IDR',
        },
        eventID ? { eventID } : undefined,
      );
    }

    // Navigate same-tab. fbq uses navigator.sendBeacon (survives unload), and
    // location.href reliably opens WhatsApp in the FB/IG in-app browser where
    // window.open('_blank') is flaky. Runs unconditionally.
    window.location.href = waUrl;
  };

  return (
    <button
      type="button"
      onClick={handleCTAClick}
      className={`w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xl py-5 px-8 rounded-xl shadow-lg transition-all active:scale-95 duration-150 focus:outline-none focus:ring-4 focus:ring-emerald-300 ${className}`}
    >
      {text}
    </button>
  );
}
