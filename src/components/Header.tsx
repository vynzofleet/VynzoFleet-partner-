import { Phone } from 'lucide-react';

export const PHONE_DISPLAY = '9019659417';
export const PHONE_TEL = 'tel:9019659417';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="font-display italic font-extrabold text-[1.45rem] sm:text-[1.65rem] tracking-tight text-brand-red whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red rounded-md"
          aria-label="VynzoFleet Home"
        >
          Vynzo<span className="text-brand-ink">Fleet</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-brand-muted"
        >
          <a
            href="#calculator"
            className="hover:text-brand-ink transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Calculator
          </a>
          <a
            href="#apply"
            className="hover:text-brand-ink transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Apply Now
          </a>
          <a
            href="#benefits"
            className="hover:text-brand-ink transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Benefits
          </a>
          <a
            href="#support"
            className="hover:text-brand-ink transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Support
          </a>
        </nav>

        <a
          href={PHONE_TEL}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 sm:px-4 rounded-full bg-brand-red hover:bg-brand-red-dark active:scale-[0.98] text-white text-sm font-semibold tabular-nums whitespace-nowrap shrink-0 transition-all shadow-sm shadow-brand-red/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-red"
          aria-label={`Call VynzoFleet at ${PHONE_DISPLAY}`}
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{PHONE_DISPLAY}</span>
        </a>
      </div>
    </header>
  );
}
