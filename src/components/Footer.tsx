import { MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import type { StoreInfo } from '../types/catalog';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  store: StoreInfo;
}

export function Footer({ store }: FooterProps) {
  const directUrl = buildDirectWhatsAppUrl();

  return (
    <footer className="bg-[#0A0C10] pb-20 pt-10 text-slate-300 sm:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 border-b border-white/8 pb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2 text-base font-extrabold text-white">
              <ShieldCheck className="h-5 w-5 text-[#F5B400]" aria-hidden="true" />
              <span>{store.name}</span>
            </div>
            <p className="mt-1.5 text-sm text-slate-400">{store.tagline}</p>
            <p className="mt-1 text-xs text-slate-400">ساعات العمل: {store.workingHours}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${store.phoneDisplay}`}
              className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-xl border border-white/10 bg-[#161A22] px-4 py-2 text-xs font-bold text-slate-200 transition-colors hover:border-[#F5B400]/50 hover:text-white tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#F5B400]" aria-hidden="true" />
              <span>اتصال: {store.phoneDisplay}</span>
            </a>

            <a
              href={directUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#25D366] px-4 py-2 text-xs font-extrabold text-[#041B0D] transition-colors hover:bg-[#2be06f]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>مراسلة واتساب</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs leading-relaxed text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            تنويه: هذا المتجر خدمة شحن مستقلة للاعبين في مصر وغير تابع رسمياً لشركة PUBG Mobile
            أو Krafton أو Tencent.
          </p>
          <p className="shrink-0">© {new Date().getFullYear()} {store.name}</p>
        </div>
      </div>
    </footer>
  );
}
