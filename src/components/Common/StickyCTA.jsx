import WhatsAppButton from '@/components/Shared/WhatsAppButton';

export default function StickyCTA({ designVariant, text = 'Pesan Sekarang via WhatsApp' }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-emerald-200 bg-white/95 px-4 py-3 backdrop-blur">
      <div className="mx-auto max-w-3xl">
        <WhatsAppButton text={text} designVariant={designVariant} />
      </div>
    </div>
  );
}
