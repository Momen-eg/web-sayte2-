import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../types/catalog';

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="border-b border-white/8 bg-[#0D0F14] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center sm:text-right">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            الأسئلة الشائعة
          </h2>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">
            إجابات سريعة على أكثر الاستفسارات شيوعاً قبل إرسال طلبك.
          </p>
        </div>

        <div className="mt-7 divide-y divide-white/8 overflow-hidden rounded-2xl border border-white/8 bg-[#161A22]">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(faq.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-right text-sm font-bold text-white transition-colors hover:bg-white/[0.03] sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F5B400]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#F5B400] transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 pb-4 text-sm leading-relaxed text-slate-300"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
