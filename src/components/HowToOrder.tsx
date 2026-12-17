interface HowToOrderProps {
  phoneDisplay: string;
}

const STEPS = [
  {
    number: '01.',
    title: 'اختر الباقة المناسبة',
    description:
      'تصفح باقات الشدات واختر الكمية التي تناسب احتياجك وميزانيتك بالسعر الواضح بالجنيه المصري.',
  },
  {
    number: '02.',
    title: 'اضغط اطلب عبر واتساب',
    description:
      'تُفتح لك محادثة واتساب جاهزة تلقائياً باسم الباقة والسعر على رقم المتجر المعتمد.',
  },
  {
    number: '03.',
    title: 'أرسل الـ ID وطريقة الدفع',
    description:
      'اكتب رقم الآي دي (Player ID) الخاص بحسابك فقط واختر وسيلة التحويل المناسبة لك.',
  },
  {
    number: '04.',
    title: 'استلم شداتك فوراً',
    description:
      'بعد تأكيد التحويل يتم شحن الشدات مباشرة إلى حسابك داخل اللعبة خلال دقائق معدودة.',
  },
];

export function HowToOrder({ phoneDisplay }: HowToOrderProps) {
  return (
    <section id="how-to-order" className="border-b border-white/8 bg-[#0D0F14] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            كيف تطلب الشدات في 4 خطوات؟
          </h2>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">
            خطوات واضحة وسريعة بدون تسجيل حساب أو إدخال أي كلمات مرور — تواصل مباشر على{' '}
            <span className="font-bold text-[#F5B400] tabular-nums">{phoneDisplay}</span>.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="flex flex-col rounded-2xl border border-white/8 bg-[#161A22] p-5"
            >
              <span className="font-mono-num text-xl font-extrabold text-[#F5B400]">
                {step.number}
              </span>
              <h3 className="mt-3 text-base font-extrabold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
