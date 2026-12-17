import { BadgeCheck, Clock, Headphones, ShieldCheck, Wallet } from 'lucide-react';
import type { PaymentMethod } from '../types/catalog';

interface TrustAndPaymentsProps {
  paymentMethods: PaymentMethod[];
  deliveryWindow: string;
}

const TRUST_FEATURES = [
  {
    id: 'safe-id',
    icon: ShieldCheck,
    title: 'شحن آمن 100%',
    description: 'نحتاج رقم الآي دي (Player ID) فقط دون كلمة سر أو بريد إلكتروني.',
  },
  {
    id: 'fast-exec',
    icon: Clock,
    title: 'سرعة في التنفيذ',
    description: 'رد فوري وتنفيذ للشحن فور تأكيد الدفع خلال دقائق.',
  },
  {
    id: 'clear-price',
    icon: BadgeCheck,
    title: 'أسعار واضحة وتنافسية',
    description: 'السعر المعروض هو السعر النهائي بالجنيه المصري دون أي رسوم مخفية.',
  },
  {
    id: 'live-support',
    icon: Headphones,
    title: 'دعم فني متواصل',
    description: 'تواصل مباشر مع فريق خدمة العملاء عبر واتساب طوال ساعات العمل.',
  },
];

export function TrustAndPayments({
  paymentMethods,
  deliveryWindow,
}: TrustAndPaymentsProps) {
  return (
    <section id="features" className="border-b border-white/8 bg-[#0D0F14] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Trust Pillars */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              لماذا يشحن اللاعبون معنا؟
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              أمان كامل لحسابك، تسليم خلال {deliveryWindow}، وتواصل إنساني مباشر.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-white/8 bg-[#161A22] p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5B400]/15 text-[#F5B400]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-extrabold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Accepted Payment Methods Strip */}
        <div className="mt-10 rounded-2xl border border-white/8 bg-[#161A22] p-5 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <Wallet className="h-5 w-5 text-[#F5B400]" aria-hidden="true" />
              <h3 className="text-lg font-extrabold text-white">طرق الدفع المتاحة في مصر</h3>
            </div>
            <p className="text-xs text-slate-400 sm:text-sm">
              يتم تزويدك ببيانات التحويل الدقيقة داخل محادثة واتساب
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className="rounded-xl border border-white/8 bg-[#0D0F14] px-4 py-3"
              >
                <p className="text-sm font-bold text-white">{method.name}</p>
                <p className="mt-0.5 text-xs text-slate-400">{method.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
