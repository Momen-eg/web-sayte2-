import { useState, type MouseEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildCustomWhatsAppUrl } from '../utils/whatsapp';

interface CustomOrderBoxProps {
  playerId: string;
  preferredPayment: string;
}

export function CustomOrderBox({ playerId, preferredPayment }: CustomOrderBoxProps) {
  const [customAmount, setCustomAmount] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const hasInput = customAmount.trim().length > 0 || notes.trim().length > 0;
  const whatsappUrl = buildCustomWhatsAppUrl(
    customAmount,
    playerId,
    preferredPayment,
    notes
  );

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!hasInput) {
      event.preventDefault();
      setErrorMsg('اكتب عدد الشدات المطلوبة أو تفاصيل استفسارك أولاً.');
      return;
    }
    setErrorMsg('');
  };

  return (
    <section className="border-b border-white/8 bg-[#0D0F14] py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-white/10 bg-[#161A22] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <h2 className="text-xl font-extrabold text-white sm:text-2xl">
                هل تحتاج كمية مخصصة؟
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                تريد شحن كمية شدات أكبر أو باقة غير موجودة في القائمة؟ اكتب الكمية أو
                استفسارك هنا ليتم تحويلك مباشرة إلى واتساب برسالة جاهزة.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              <div>
                <label
                  htmlFor="custom-uc-amount"
                  className="mb-1.5 block text-xs font-bold text-slate-300"
                >
                  عدد الشدات المطلوبة
                </label>
                <input
                  id="custom-uc-amount"
                  type="text"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="مثال: 16200 UC"
                  className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#0D0F14] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5B400] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-uc-notes"
                  className="mb-1.5 block text-xs font-bold text-slate-300"
                >
                  استفسار أو ملاحظة (اختياري)
                </label>
                <input
                  id="custom-uc-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => {
                    setNotes(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="مثال: هل يوجد خصم على الكمية؟"
                  className="min-h-[44px] w-full rounded-xl border border-white/10 bg-[#0D0F14] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5B400] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p
                  role="alert"
                  className="min-h-[20px] text-xs font-semibold text-amber-400"
                >
                  {errorMsg}
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleAnchorClick}
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#25D366] px-6 py-2.5 text-sm font-extrabold text-[#041B0D] transition-transform duration-150 hover:bg-[#2be06f] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>إرسال الطلب الخاص عبر واتساب</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
