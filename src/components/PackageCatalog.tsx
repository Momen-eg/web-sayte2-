import { useState } from 'react';
import { Coins, MessageCircle } from 'lucide-react';
import type { CategoryId, CategoryTab, PaymentMethod, UcPackage } from '../types/catalog';
import { buildPackageWhatsAppUrl, trackPackageClick } from '../utils/whatsapp';

interface PackageCatalogProps {
  categories: CategoryTab[];
  packages: UcPackage[];
  paymentMethods: PaymentMethod[];
  playerId: string;
  onPlayerIdChange: (value: string) => void;
  preferredPayment: string;
  onPreferredPaymentChange: (value: string) => void;
}

export function PackageCatalog({
  categories,
  packages,
  paymentMethods,
  playerId,
  onPlayerIdChange,
  preferredPayment,
  onPreferredPaymentChange,
}: PackageCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visiblePackages =
    activeCategory === 'all'
      ? packages
      : packages.filter((pkg) => pkg.category === activeCategory);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="packages" className="border-b border-white/8 bg-[#0D0F14] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading + Category Filter Tabs */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              باقات الشدات والأسعار
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              اختر الباقة المناسبة واضغط «اطلب الآن عبر واتساب» لفتح رسالة جاهزة بالتفاصيل.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="تصنيف الباقات"
            className="inline-flex w-full overflow-x-auto rounded-xl border border-white/10 bg-[#161A22] p-1 md:w-auto"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold transition-colors duration-150 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B400] ${
                    isActive
                      ? 'bg-[#F5B400] text-[#0D0F14]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Quick Pre-Fill Strip */}
        <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-white/8 bg-[#161A22] p-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="quick-player-id"
              className="mb-1.5 block text-xs font-bold text-slate-300"
            >
              رقم الآي دي (Player ID) — اختياري للتعبئة التلقائية
            </label>
            <input
              id="quick-player-id"
              type="text"
              inputMode="numeric"
              dir="ltr"
              value={playerId}
              onChange={(e) => onPlayerIdChange(e.target.value)}
              placeholder="مثال: 5123456789"
              className="font-mono-num min-h-[44px] w-full rounded-xl border border-white/10 bg-[#0D0F14] px-3.5 py-2 text-right text-sm text-white placeholder:text-slate-500 focus:border-[#F5B400] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="quick-payment-method"
              className="mb-1.5 block text-xs font-bold text-slate-300"
            >
              طريقة الدفع المفضلة — اختياري
            </label>
            <select
              id="quick-payment-method"
              value={preferredPayment}
              onChange={(e) => onPreferredPaymentChange(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#0D0F14] px-3.5 py-2 text-sm text-white focus:border-[#F5B400] focus:outline-none"
            >
              <option value="">اختر عند الطلب أو داخل واتساب</option>
              {paymentMethods.map((method) => (
                <option key={method.id} value={method.name}>
                  {method.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePackages.map((pkg) => {
            const whatsappUrl = buildPackageWhatsAppUrl(pkg, playerId, preferredPayment);
            const isBroken = failedImages[pkg.id];

            return (
              <article
                key={pkg.id}
                className={`flex flex-col overflow-hidden rounded-2xl border bg-[#161A22] transition-transform duration-150 hover:-translate-y-0.5 ${
                  pkg.featured
                    ? 'border-[#F5B400]/60'
                    : 'border-white/8 hover:border-white/20'
                }`}
              >
                {/* Package Artwork */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101319]">
                  {!isBroken ? (
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(pkg.id)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1B202B] to-[#0D0F14] p-4 text-center">
                      <Coins className="mb-2 h-10 w-10 text-[#F5B400]" aria-hidden="true" />
                      <span className="text-lg font-extrabold text-white">{pkg.title}</span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161A22] via-transparent to-transparent"
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  {/* Single optional unboxed highlight kicker */}
                  <div className="min-h-[20px]">
                    {pkg.highlightLabel && (
                      <p className="text-xs font-bold text-[#F5B400]">{pkg.highlightLabel}</p>
                    )}
                  </div>

                  {/* UC Amount / Title */}
                  <h3 className="mt-1 text-2xl font-extrabold text-white tabular-nums">
                    {pkg.title}
                  </h3>

                  {/* Bonus / Description */}
                  <p className="mt-1.5 min-h-[40px] text-sm leading-relaxed text-slate-300">
                    {pkg.bonusText}
                  </p>

                  {/* Price Baseline */}
                  <div className="mt-4 flex items-baseline gap-2.5 border-t border-white/8 pt-4">
                    <span className="text-2xl font-extrabold text-[#F5B400] tabular-nums">
                      {pkg.priceEgp.toLocaleString('en-US')} ج.م
                    </span>
                    {pkg.oldPriceEgp !== null && (
                      <span className="text-sm font-semibold text-slate-500 line-through tabular-nums">
                        {pkg.oldPriceEgp.toLocaleString('en-US')} ج.م
                      </span>
                    )}
                  </div>

                  {/* Direct WhatsApp Order Button */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackPackageClick(pkg.id)}
                    className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#25D366] px-4 py-3 text-sm font-extrabold text-[#041B0D] transition-transform duration-150 hover:bg-[#2be06f] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>اطلب الآن عبر واتساب</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
