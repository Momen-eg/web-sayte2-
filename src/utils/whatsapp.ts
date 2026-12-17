import catalogData from '../data/catalog.json';
import type { UcPackage } from '../types/catalog';

const WHATSAPP_INTL = catalogData.store.whatsappIntl;
const CLICK_STORAGE_KEY = 'royal_uc_package_clicks';

export function buildPackageWhatsAppUrl(
  pkg: UcPackage,
  playerId: string = '',
  paymentMethod: string = ''
): string {
  const cleanId = playerId.trim();
  const cleanPayment = paymentMethod.trim();

  const lines = [
    'مرحباً، أرغب في طلب باقة شدات ببجي:',
    `• الباقة: ${pkg.title}`,
    `• السعر المعروض: ${pkg.priceEgp} ج.م`,
    `• رقم الآي دي (Player ID): ${cleanId || '(أكتبه هنا)'}`,
    `• طريقة الدفع المفضلة: ${cleanPayment || '(اكتبها هنا)'}`,
  ];

  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildCustomWhatsAppUrl(
  customAmount: string,
  playerId: string = '',
  paymentMethod: string = '',
  notes: string = ''
): string {
  const cleanAmount = customAmount.trim();
  const cleanId = playerId.trim();
  const cleanPayment = paymentMethod.trim();
  const cleanNotes = notes.trim();

  const lines = [
    'مرحباً، لدي طلب مخصص / استفسار لشحن شدات ببجي:',
    `• الكمية المطلوبة: ${cleanAmount || 'غير محددة'}`,
    `• رقم الآي دي (Player ID): ${cleanId || '(أكتبه هنا)'}`,
    `• طريقة الدفع المفضلة: ${cleanPayment || '(اكتبها هنا)'}`,
  ];

  if (cleanNotes) {
    lines.push(`• تفاصيل إضافية: ${cleanNotes}`);
  }

  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildDirectWhatsAppUrl(
  initialText: string = 'مرحباً، أرغب في الاستفسار عن شحن شدات ببجي موبايل.'
): string {
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(initialText)}`;
}

export function trackPackageClick(packageId: string): void {
  try {
    const raw = window.localStorage.getItem(CLICK_STORAGE_KEY);
    const counts: Record<string, number> = raw ? JSON.parse(raw) : {};
    counts[packageId] = (counts[packageId] || 0) + 1;
    window.localStorage.setItem(CLICK_STORAGE_KEY, JSON.stringify(counts));
  } catch {
    // Ignore storage quota or privacy-mode errors silently
  }
}
