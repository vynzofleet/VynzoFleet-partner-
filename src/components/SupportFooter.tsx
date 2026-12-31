import { Headphones, MessageCircle, Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL } from './Header';
import { WHATSAPP_NUMBER } from './ApplicationForm';

const QUICK_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello VynzoFleet, I want to know more about joining Zomato as a Delivery Partner.'
)}`;

export function SupportBanner() {
  return (
    <section
      id="support"
      aria-labelledby="support-heading"
      className="scroll-mt-20"
    >
      <div className="rounded-2xl bg-brand-blush border border-[#F7D4D7] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-white text-brand-red border border-[#F7D4D7] flex items-center justify-center shrink-0">
            <Headphones className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="support-heading"
              className="font-display font-bold text-base sm:text-lg text-brand-ink leading-snug"
            >
              Fleet Partner Support
            </h2>
            <p className="text-sm text-brand-muted mt-0.5">
              We help with documents, vehicle &amp; joining.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={PHONE_TEL}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-full bg-white border border-[#F2C3C7] text-brand-red hover:bg-brand-red hover:text-white hover:border-brand-red text-sm font-bold tabular-nums whitespace-nowrap transition-colors"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>+91 {PHONE_DISPLAY}</span>
          </a>
          <a
            href={QUICK_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-full bg-whatsapp hover:bg-green-700 text-white text-sm font-semibold whitespace-nowrap transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-brand-ink text-white/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
        <p className="text-xs sm:text-sm font-medium text-white/90 tabular-nums">
          <span className="font-display italic font-extrabold text-brand-red">Vynzo<span className="text-white">Fleet</span></span>
          <span className="mx-2 text-white/35" aria-hidden="true">|</span>
          <span>Zomato Delivery Partner Hiring</span>
          <span className="mx-2 text-white/35" aria-hidden="true">|</span>
          <span>
            Support:{' '}
            <a
              href={PHONE_TEL}
              className="font-semibold text-white underline underline-offset-2 hover:text-red-300 transition-colors"
            >
              {PHONE_DISPLAY}
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
}
