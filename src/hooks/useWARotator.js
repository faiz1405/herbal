import { WHATSAPP_NUMBERS } from '@/data/config';

// Sticky random (NOT round-robin): a localStorage counter cannot coordinate
// across browsers, so cold ad traffic would always start at index 0. Random
// per-browser distributes leads ~evenly over many visitors. Must run client-side.
export function getNextCSNumber() {
  if (typeof window === 'undefined') return WHATSAPP_NUMBERS[0].phone;

  const saved = localStorage.getItem('assigned_cs_phone');
  if (saved && WHATSAPP_NUMBERS.some((cs) => cs.phone === saved)) return saved;

  const idx = Math.floor(Math.random() * WHATSAPP_NUMBERS.length);
  const selected = WHATSAPP_NUMBERS[idx];
  localStorage.setItem('assigned_cs_phone', selected.phone);
  return selected.phone;
}
