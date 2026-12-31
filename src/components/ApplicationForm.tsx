import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Lock,
  MessageCircle,
  RotateCcw,
  Smartphone,
  User,
} from 'lucide-react';

export const WHATSAPP_NUMBER = '919019659417';

const VEHICLE_OPTIONS = ['Bike', 'Cycle', 'EV Scooter', 'No Vehicle'] as const;
type VehicleOption = (typeof VEHICLE_OPTIONS)[number];

interface SubmittedApplication {
  name: string;
  mobile: string;
  vehicle: VehicleOption;
  whatsappUrl: string;
}

function buildWhatsAppUrl(name: string, mobile: string, vehicle: VehicleOption) {
  const message = [
    'New Rider Application - VynzoFleet',
    `Name: ${name}`,
    `Mobile: ${mobile}`,
    `Vehicle: ${vehicle}`,
    'I want to join Zomato through VynzoFleet. Please call me.',
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function ApplicationForm() {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [vehicle, setVehicle] = useState<VehicleOption>('Bike');
  const [errors, setErrors] = useState<{ name?: string; mobile?: string; vehicle?: string }>({});
  const [submitted, setSubmitted] = useState<SubmittedApplication | null>(null);

  const handleMobileChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
    setMobile(digitsOnly);
    if (errors.mobile && digitsOnly.length === 10) {
      setErrors((prev) => ({ ...prev, mobile: undefined }));
    }
  };

  const handleNameChange = (value: string) => {
    setFullName(value);
    if (errors.name && value.trim().length >= 2) {
      setErrors((prev) => ({ ...prev, name: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const nextErrors: { name?: string; mobile?: string; vehicle?: string } = {};

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    if (!/^\d{10}$/.test(mobile)) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }

    if (!VEHICLE_OPTIONS.includes(vehicle)) {
      nextErrors.vehicle = 'Please select a vehicle option.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const whatsappUrl = buildWhatsAppUrl(trimmedName, mobile, vehicle);

    setSubmitted({
      name: trimmedName,
      mobile,
      vehicle,
      whatsappUrl,
    });

    // Open WhatsApp safely in a new tab via anchor click (avoids window.alert/popup blockers)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setSubmitted(null);
    setFullName('');
    setMobile('');
    setVehicle('Bike');
    setErrors({});
  };

  return (
    <section
      id="apply"
      aria-labelledby="application-form-title"
      className="bg-white rounded-2xl border border-brand-border shadow-sm p-5 sm:p-6 scroll-mt-20"
    >
      <div className="flex items-start justify-between gap-3 pb-4 mb-5 border-b border-brand-border">
        <div>
          <h2
            id="application-form-title"
            className="font-display font-bold text-xl sm:text-[22px] tracking-tight text-brand-ink"
          >
            Delivery Partner Application
          </h2>
          <p className="text-xs sm:text-[13px] text-brand-muted mt-1">
            Takes less than 2 minutes · Instant WhatsApp connect
          </p>
        </div>
      </div>

      {submitted ? (
        <div className="space-y-5 py-2" role="status" aria-live="polite">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
            <CheckCircle2
              className="w-5 h-5 text-earn-green shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-display font-bold text-sm sm:text-[15px] text-emerald-950">
                Application ready for WhatsApp!
              </p>
              <p className="text-xs sm:text-[13px] text-emerald-900/90 leading-relaxed">
                If WhatsApp didn&apos;t open automatically, tap the button below
                to send your details directly to our fleet team.
              </p>
            </div>
          </div>

          <dl className="divide-y divide-brand-border rounded-xl border border-brand-border bg-neutral-50/70 text-sm">
            <div className="flex items-center justify-between gap-3 px-4 py-2.5">
              <dt className="text-brand-muted">Name</dt>
              <dd className="font-semibold text-brand-ink text-right truncate">
                {submitted.name}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 px-4 py-2.5">
              <dt className="text-brand-muted">Mobile</dt>
              <dd className="font-semibold text-brand-ink tabular-nums">
                +91 {submitted.mobile}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 px-4 py-2.5">
              <dt className="text-brand-muted">Vehicle</dt>
              <dd className="font-semibold text-brand-ink">{submitted.vehicle}</dd>
            </div>
          </dl>

          <div className="space-y-2.5">
            <a
              href={submitted.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp hover:bg-green-700 active:scale-[0.98] text-white font-display font-bold text-[15px] transition-all shadow-sm"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Open WhatsApp to Send</span>
            </a>

            <button
              type="button"
              onClick={handleReset}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-brand-border text-sm font-medium text-brand-muted hover:text-brand-ink hover:bg-neutral-50 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Submit another application</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Field 1: Full Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="fullName"
              className="block text-sm font-semibold text-brand-ink"
            >
              Full Name <span className="text-brand-red" aria-hidden="true">*</span>
            </label>
            <div className="relative">
              <User
                className="w-4 h-4 text-brand-muted/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Enter your full name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'fullName-error' : undefined}
                className={`w-full min-h-[48px] pl-10 pr-4 rounded-xl border text-[15px] text-brand-ink placeholder:text-brand-muted/60 bg-white transition-colors focus:outline-none focus:ring-2 ${
                  errors.name
                    ? 'border-red-500 focus:ring-red-200'
                    : 'border-brand-border focus:border-brand-red focus:ring-brand-red/15'
                }`}
              />
            </div>
            {errors.name && (
              <p
                id="fullName-error"
                role="alert"
                className="flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          {/* Field 2: Mobile Number */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="mobile"
                className="block text-sm font-semibold text-brand-ink"
              >
                Mobile Number{' '}
                <span className="text-brand-red" aria-hidden="true">*</span>
              </label>
              <span className="text-xs text-brand-muted tabular-nums">
                {mobile.length}/10 digits
              </span>
            </div>
            <div
              className={`flex items-center w-full min-h-[48px] rounded-xl border bg-white overflow-hidden transition-colors focus-within:ring-2 ${
                errors.mobile
                  ? 'border-red-500 focus-within:ring-red-200'
                  : 'border-brand-border focus-within:border-brand-red focus-within:ring-brand-red/15'
              }`}
            >
              <div className="flex items-center gap-1.5 pl-3.5 pr-3 h-full border-r border-brand-border text-brand-muted shrink-0 select-none">
                <Smartphone className="w-4 h-4 text-brand-muted/80 shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold">+91</span>
              </div>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                required
                value={mobile}
                onChange={(e) => handleMobileChange(e.target.value)}
                placeholder="10-digit mobile number"
                aria-invalid={Boolean(errors.mobile)}
                aria-describedby={errors.mobile ? 'mobile-error' : undefined}
                className="flex-1 min-w-0 h-[46px] px-3.5 text-[15px] text-brand-ink tabular-nums placeholder:text-brand-muted/60 bg-transparent focus:outline-none"
              />
            </div>
            {errors.mobile && (
              <p
                id="mobile-error"
                role="alert"
                className="flex items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.mobile}</span>
              </p>
            )}
          </div>

          {/* Field 3: Vehicle Dropdown */}
          <div className="space-y-1.5">
            <label
              htmlFor="vehicle"
              className="block text-sm font-semibold text-brand-ink"
            >
              Vehicle <span className="text-brand-red" aria-hidden="true">*</span>
            </label>
            <div className="relative">
              <select
                id="vehicle"
                name="vehicle"
                required
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value as VehicleOption)}
                aria-invalid={Boolean(errors.vehicle)}
                className={`w-full min-h-[48px] appearance-none pl-4 pr-10 rounded-xl border text-[15px] font-medium text-brand-ink bg-white transition-colors cursor-pointer focus:outline-none focus:ring-2 ${
                  errors.vehicle
                    ? 'border-red-500 focus:ring-red-200'
                    : 'border-brand-border focus:border-brand-red focus:ring-brand-red/15'
                }`}
              >
                {VEHICLE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-brand-muted absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Primary Submit CTA */}
          <div className="pt-2 space-y-3">
            <button
              type="submit"
              className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red hover:bg-brand-red-dark active:scale-[0.98] text-white font-display font-bold text-[16px] tracking-tight shadow-md shadow-brand-red/25 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-red"
            >
              <span>Submit Application</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>

            <p className="flex items-center justify-center gap-1.5 text-center text-xs text-brand-muted leading-snug">
              <Lock className="w-3.5 h-3.5 text-earn-green shrink-0" aria-hidden="true" />
              <span>Your details are safe &amp; used only for joining.</span>
            </p>
          </div>
        </form>
      )}
    </section>
  );
}
