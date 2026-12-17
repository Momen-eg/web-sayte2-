import { useState } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';

interface FloatingWhatsAppProps {
  phoneDisplay: string;
}

export function FloatingWhatsApp({ phoneDisplay }: FloatingWhatsAppProps) {
  const [copied, setCopied] = useState(false);
  const directUrl = buildDirectWhatsAppUrl();

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const textArea = document.createElement('textarea');
      textArea.value = phoneDisplay;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textArea);
      }
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopyPhone}
        aria-label={`نسخ رقم الواتساب ${phoneDisplay}`}
        className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 bg-[#161A22]/95 px-3 py-2 text-xs font-bold text-slate-200 shadow-lg backdrop-blur-md transition-colors hover:border-[#F5B400]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B400]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
            <span className="text-[#25D366]">تم النسخ</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-[#F5B400]" aria-hidden="true" />
            <span className="tabular-nums">{phoneDisplay}</span>
          </>
        )}
      </button>

      <a
        href={directUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل مباشر عبر واتساب"
        className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#25D366] px-3.5 py-2 text-xs font-extrabold text-[#041B0D] shadow-lg transition-transform duration-150 hover:bg-[#2be06f] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] sm:text-sm"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>واتساب</span>
      </a>
    </div>
  );
}
