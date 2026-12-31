import { useState } from 'react';
import { Bike, Clock, Gift, Star, Wallet } from 'lucide-react';

const BENEFITS = [
  {
    title: 'Weekly Payment',
    description: 'Get paid every week directly to your bank account',
    icon: Wallet,
  },
  {
    title: 'Flexible Timing',
    description: 'Work 4-12 hours as per your schedule',
    icon: Clock,
  },
  {
    title: 'Bike • Cycle • EV',
    description: 'Choose your vehicle — bike, cycle or electric vehicle',
    icon: Bike,
  },
  {
    title: 'Great Benefits',
    description: 'Fuel incentive, insurance cover & bonuses',
    icon: Gift,
  },
] as const;

const RIDER_AVATARS = [
  {
    src: '/src/assets/images/rider_avatar_one_1798718298005.jpg',
    alt: 'VynzoFleet delivery rider',
    initials: 'RK',
  },
  {
    src: '/src/assets/images/rider_avatar_two_1798718298357.jpg',
    alt: 'VynzoFleet delivery partner',
    initials: 'AS',
  },
  {
    src: '/src/assets/images/rider_avatar_three_1798718298022.jpg',
    alt: 'VynzoFleet fleet rider',
    initials: 'VP',
  },
] as const;

function AvatarDot({ src, alt, initials }: { src: string; alt: string; initials: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="w-9 h-9 rounded-full ring-2 ring-white bg-brand-red text-white text-xs font-bold flex items-center justify-center shrink-0">
        {initials}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-9 h-9 rounded-full ring-2 ring-white object-cover object-top shrink-0 bg-neutral-200"
    />
  );
}

export function BenefitsSection() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="space-y-6 scroll-mt-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2
            id="benefits-heading"
            className="font-display font-bold text-2xl sm:text-[26px] tracking-tight text-brand-ink"
          >
            Partner Benefits
          </h2>
          <p className="text-sm text-brand-muted mt-1">
            Transparent payouts and flexible hours built for everyday riders.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {BENEFITS.map(({ title, description, icon: Icon }) => (
          <article
            key={title}
            className="bg-white rounded-2xl border border-brand-border p-5 flex items-start gap-3.5 transition-shadow hover:shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-blush text-brand-red flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1 min-w-0">
              <h3 className="font-display font-bold text-[15px] text-brand-ink leading-snug">
                {title}
              </h3>
              <p className="text-[13px] text-brand-muted leading-relaxed">
                {description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Social Proof Row */}
      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3.5 pt-2">
        <div className="flex -space-x-2.5" aria-hidden="true">
          {RIDER_AVATARS.map((avatar) => (
            <AvatarDot key={avatar.src} {...avatar} />
          ))}
        </div>
        <div className="space-y-0.5">
          <div className="flex items-center gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            ))}
          </div>
          <p className="text-xs sm:text-[13px] text-brand-muted">
            Trusted by{' '}
            <strong className="font-bold text-brand-ink tabular-nums">
              2,500+
            </strong>{' '}
            riders joined via VynzoFleet
          </p>
        </div>
      </div>
    </section>
  );
}
