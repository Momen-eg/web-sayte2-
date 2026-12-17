import { useState } from 'react';
import { Menu, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';

interface HeaderProps {
  storeName: string;
}

const NAV_LINKS = [
  { href: '#packages', label: 'الباقات' },
  { href: '#how-to-order', label: 'طريقة الطلب' },
  { href: '#features', label: 'المميزات' },
  { href: '#faq', label: 'الأسئلة الشائعة' },
];

export function Header({ storeName }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const directWhatsappUrl = buildDirectWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#0D0F14]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-extrabold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B400] rounded-md"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5B400]/15 text-[#F5B400]">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>{storeName}</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-7 text-sm font-semibold text-slate-300 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-[#F5B400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B400] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-bold text-[#041B0D] transition-transform duration-150 hover:bg-[#2be06f] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>تواصل واتساب</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#161A22] text-slate-200 transition-colors hover:border-[#F5B400]/50 hover:text-[#F5B400] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B400] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="قائمة الجوال"
          className="border-t border-white/8 bg-[#12151C] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5 hover:text-[#F5B400]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
