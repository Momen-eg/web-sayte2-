import { useState } from 'react';
import { ArrowDown, MessageCircle, Shield } from 'lucide-react';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';

interface HeroProps {
  phoneDisplay: string;
}

export function Hero({ phoneDisplay }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const directWhatsappUrl = buildDirectWhatsAppUrl();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/8 bg-[#0D0F14] py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Copy & Actions Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-3 text-sm font-bold text-[#F5B400]">
              شحن شدات ببجي موبايل في مصر
            </p>

            <h1
              className="text-balance font-extrabold leading-[1.2] text-white"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
            >
              اشحن شدات ببجي موبايل بأسرع وقت وأفضل سعر
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              شحن فوري بالـ ID فقط بدون الحاجة لكلمة السر أو الإيميل — أسعار واضحة
              بالجنيه المصري وتنفيذ مباشر عبر واتساب.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#packages"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#F5B400] px-6 py-3 text-base font-extrabold text-[#0D0F14] transition-transform duration-150 hover:bg-[#ffca2c] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B400]"
              >
                <span>تصفح الباقات والأسعار</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#25D366] px-6 py-3 text-base font-extrabold text-[#041B0D] transition-transform duration-150 hover:bg-[#2be06f] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>اطلب مباشرة عبر واتساب</span>
              </a>
            </div>

            {/* Clean Unboxed Metadata / Trust Line (Zero-Pill Discipline) */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-400 sm:text-sm">
              <span>شحن بالـ ID فقط</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>تنفيذ خلال دقائق</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="tabular-nums">واتساب مباشر: {phoneDisplay}</span>
            </div>
          </div>

          {/* Visual Showcase Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[240px] overflow-hidden rounded-2xl border border-white/10 bg-[#161A22] sm:min-h-[320px]">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/hero_pubg_uc_banner_1797519212212.jpg"
                  alt="صندوق شدات ببجي الذهبي وعملات الشحن"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-[#161A22] via-[#1B202B] to-[#0D0F14] p-8 text-center">
                  <Shield className="mb-3 h-14 w-14 text-[#F5B400]" aria-hidden="true" />
                  <p className="text-lg font-bold text-white">شحن شدات ببجي الرسمي بالـ ID</p>
                  <p className="mt-1 text-sm text-slate-400">تسليم سريع وآمن لحسابك</p>
                </div>
              )}

              {/* Measured Scrim Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0F14]/80 via-[#0D0F14]/15 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-4 sm:p-5">
                <div>
                  <p className="text-xs font-semibold text-[#F5B400]">تسليم مباشر</p>
                  <p className="text-sm font-bold text-white sm:text-base">
                    أدخل رقم الـ ID في واتساب واستلم شداتك فوراً
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
