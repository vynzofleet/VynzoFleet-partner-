import { useState } from 'react';
import { Bike, IndianRupee, MapPin, ShieldCheck } from 'lucide-react';

const HERO_IMAGE = '/src/assets/images/rider_hero_zomato_branded_1798720278620.jpg';

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section aria-labelledby="hero-heading" className="space-y-5">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-red">
          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Official Fleet Partner</span>
          <span className="text-brand-muted/50" aria-hidden="true">·</span>
          <span className="text-brand-muted font-medium">Quick Onboarding</span>
        </div>

        <h1
          id="hero-heading"
          className="font-display font-extrabold text-[clamp(1.9rem,4.2vw,3.15rem)] leading-[1.12] tracking-tight text-brand-ink [text-wrap:balance]"
        >
          Join Zomato as{' '}
          <span className="text-brand-red">Delivery Partner</span>{' '}
          through VynzoFleet
        </h1>

        <p className="text-[15px] sm:text-base text-brand-muted leading-relaxed max-w-[54ch]">
          Fill the application and our fleet team will call you to start earning
          with Zomato. No joining fee. Full joining support in your city.
        </p>
      </div>

      {/* Rider delivery photo with overlaid Hiring Open badge */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-blush via-white to-red-100 border border-brand-border aspect-[4/3] w-full shadow-sm">
        {!imgFailed ? (
          <img
            src={HERO_IMAGE}
            alt="Smiling delivery rider on a scooter with a red insulated delivery bag"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-red-50 to-red-100/70">
            <div className="w-16 h-16 rounded-2xl bg-brand-red text-white flex items-center justify-center shadow-sm">
              <Bike className="w-8 h-8" aria-hidden="true" />
            </div>
            <p className="font-display font-bold text-brand-ink text-lg">
              VynzoFleet Rider Onboarding
            </p>
            <p className="text-sm text-brand-muted">
              Fast activation for Bike, Cycle &amp; EV riders
            </p>
          </div>
        )}

        {/* Measured top-right badge: Hiring Open in Your City */}
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-brand-border shadow-md text-xs sm:text-[13px] font-semibold text-brand-ink whitespace-nowrap">
          <MapPin className="w-3.5 h-3.5 text-brand-red shrink-0" aria-hidden="true" />
          <span>Hiring Open in Your City</span>
        </div>
      </div>

      {/* Earnings highlight badge */}
      <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-brand-border shadow-xs">
        <div className="w-11 h-11 rounded-full bg-earn-green text-white flex items-center justify-center shrink-0">
          <IndianRupee className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="font-display font-bold text-[16px] sm:text-[18px] leading-snug text-brand-ink tabular-nums">
            Earn up to ₹28,000 – ₹45,000{' '}
            <span className="text-brand-muted font-medium text-sm sm:text-[15px]">
              /month*
            </span>
          </p>
          <p className="text-xs sm:text-[13px] text-brand-muted mt-0.5">
            *Based on orders completed &amp; weekly incentives
          </p>
        </div>
      </div>
    </section>
  );
}
