import { useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  IndianRupee,
  Minus,
  Package,
  Plus,
  Wallet,
} from 'lucide-react';

const MIN_ORDERS_DAY = 10;
const MAX_ORDERS_DAY = 40;
const DEFAULT_ORDERS_DAY = 24;

const MIN_WORKING_DAYS = 20;
const MAX_WORKING_DAYS = 30;
const DEFAULT_WORKING_DAYS = 26;

const FIXED_PER_ORDER_EARNING = 50;

const inrNumber = new Intl.NumberFormat('en-IN');

export function EarningCalculator() {
  const [ordersPerDay, setOrdersPerDay] = useState<number>(DEFAULT_ORDERS_DAY);
  const [workingDays, setWorkingDays] = useState<number>(DEFAULT_WORKING_DAYS);

  const totalMonthlyOrders = ordersPerDay * workingDays;
  const monthlyEarning = totalMonthlyOrders * FIXED_PER_ORDER_EARNING;
  const weeklyEarning = Math.round(monthlyEarning / 4);

  const ordersPercent =
    ((ordersPerDay - MIN_ORDERS_DAY) / (MAX_ORDERS_DAY - MIN_ORDERS_DAY)) * 100;
  const daysPercent =
    ((workingDays - MIN_WORKING_DAYS) / (MAX_WORKING_DAYS - MIN_WORKING_DAYS)) * 100;

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="scroll-mt-20"
    >
      <div className="bg-white rounded-2xl border border-brand-border shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Heading + 2 Sliders */}
          <div className="lg:col-span-7 p-5 sm:p-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-brand-border">
              <div className="space-y-1">
                <h2
                  id="calculator-heading"
                  className="font-display font-extrabold text-[1.4rem] sm:text-[1.75rem] tracking-tight text-brand-ink leading-tight [text-wrap:balance]"
                >
                  Kitna Kamaoge?{' '}
                  <span className="text-brand-red">Earning Calculator</span>
                </h2>
                <p className="text-xs sm:text-sm text-brand-muted">
                  Apne roz ke orders aur working days choose karo aur turant dekho
                  mahine ki kamai.
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-blush text-brand-red text-xs sm:text-[13px] font-bold tabular-nums self-start shrink-0 whitespace-nowrap">
                <IndianRupee className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>₹{FIXED_PER_ORDER_EARNING} Per Order</span>
              </div>
            </div>

            {/* Slider 1: Orders per day */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="orders-per-day-slider"
                  className="flex items-center gap-2 text-sm sm:text-[15px] font-semibold text-brand-ink"
                >
                  <Package className="w-4 h-4 text-brand-red shrink-0" aria-hidden="true" />
                  <span>Orders per day</span>
                </label>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setOrdersPerDay((p) => Math.max(MIN_ORDERS_DAY, p - 1))}
                    disabled={ordersPerDay <= MIN_ORDERS_DAY}
                    aria-label="Decrease orders per day"
                    className="w-9 h-9 rounded-lg border border-brand-border bg-white text-brand-ink hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <output
                    htmlFor="orders-per-day-slider"
                    className="min-w-[54px] h-9 px-2.5 rounded-lg bg-brand-blush text-brand-red font-display font-extrabold text-base tabular-nums inline-flex items-center justify-center"
                  >
                    {ordersPerDay}
                  </output>

                  <button
                    type="button"
                    onClick={() => setOrdersPerDay((p) => Math.min(MAX_ORDERS_DAY, p + 1))}
                    disabled={ordersPerDay >= MAX_ORDERS_DAY}
                    aria-label="Increase orders per day"
                    className="w-9 h-9 rounded-lg border border-brand-border bg-white text-brand-ink hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative flex items-center h-10">
                <input
                  id="orders-per-day-slider"
                  type="range"
                  min={MIN_ORDERS_DAY}
                  max={MAX_ORDERS_DAY}
                  step={1}
                  value={ordersPerDay}
                  onChange={(e) => setOrdersPerDay(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #E23744 0%, #E23744 ${ordersPercent}%, #EDE6E6 ${ordersPercent}%, #EDE6E6 100%)`,
                  }}
                  className="w-full h-2.5 rounded-full appearance-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-red [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand-red [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-brand-red [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between text-xs font-medium text-brand-muted tabular-nums">
                <span>{MIN_ORDERS_DAY} orders</span>
                <span>25 orders</span>
                <span>{MAX_ORDERS_DAY} orders</span>
              </div>
            </div>

            {/* Slider 2: Working days in a month */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="working-days-slider"
                  className="flex items-center gap-2 text-sm sm:text-[15px] font-semibold text-brand-ink"
                >
                  <CalendarDays className="w-4 h-4 text-brand-red shrink-0" aria-hidden="true" />
                  <span>Working days in a month</span>
                </label>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setWorkingDays((d) => Math.max(MIN_WORKING_DAYS, d - 1))}
                    disabled={workingDays <= MIN_WORKING_DAYS}
                    aria-label="Decrease working days in a month"
                    className="w-9 h-9 rounded-lg border border-brand-border bg-white text-brand-ink hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <output
                    htmlFor="working-days-slider"
                    className="min-w-[54px] h-9 px-2.5 rounded-lg bg-brand-blush text-brand-red font-display font-extrabold text-base tabular-nums inline-flex items-center justify-center"
                  >
                    {workingDays}
                  </output>

                  <button
                    type="button"
                    onClick={() => setWorkingDays((d) => Math.min(MAX_WORKING_DAYS, d + 1))}
                    disabled={workingDays >= MAX_WORKING_DAYS}
                    aria-label="Increase working days in a month"
                    className="w-9 h-9 rounded-lg border border-brand-border bg-white text-brand-ink hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative flex items-center h-10">
                <input
                  id="working-days-slider"
                  type="range"
                  min={MIN_WORKING_DAYS}
                  max={MAX_WORKING_DAYS}
                  step={1}
                  value={workingDays}
                  onChange={(e) => setWorkingDays(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #E23744 0%, #E23744 ${daysPercent}%, #EDE6E6 ${daysPercent}%, #EDE6E6 100%)`,
                  }}
                  className="w-full h-2.5 rounded-full appearance-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-red [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand-red [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-brand-red [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:shadow-md [&::-moz-range-thumb]:cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between text-xs font-medium text-brand-muted tabular-nums">
                <span>{MIN_WORKING_DAYS} days</span>
                <span>25 days</span>
                <span>{MAX_WORKING_DAYS} days</span>
              </div>
            </div>
          </div>

          {/* Right: Live Rider Earning Result Panel */}
          <div
            className="lg:col-span-5 bg-gradient-to-br from-[#FFF5F5] via-emerald-50/60 to-emerald-50 border-t lg:border-t-0 lg:border-l border-brand-border p-5 sm:p-7 flex flex-col justify-between gap-5"
            aria-live="polite"
          >
            <div className="space-y-4">
              {/* Primary Monthly Result */}
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-semibold text-earn-green flex items-center gap-1.5">
                  <Wallet className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Your Monthly Earning</span>
                </p>
                <p className="font-display font-extrabold text-[2.45rem] sm:text-[3rem] leading-none tracking-tight text-brand-ink tabular-nums">
                  ₹{inrNumber.format(monthlyEarning)}
                </p>
                <p className="text-xs sm:text-[13px] text-brand-muted tabular-nums pt-1">
                  {ordersPerDay} orders × {workingDays} days × ₹{FIXED_PER_ORDER_EARNING}{' '}
                  <span className="text-brand-muted/70">
                    ({inrNumber.format(totalMonthlyOrders)} orders/month)
                  </span>
                </p>
              </div>

              {/* Weekly Earning Highlight */}
              <div className="pt-4 border-t border-brand-border/80 flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-brand-muted">
                  Weekly Earning
                </span>
                <span className="font-display font-extrabold text-xl sm:text-2xl text-earn-green tabular-nums">
                  approx ₹{inrNumber.format(weeklyEarning)}
                </span>
              </div>
            </div>

            <a
              href="#apply"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red hover:bg-brand-red-dark active:scale-[0.98] text-white font-display font-bold text-[15px] shadow-sm shadow-brand-red/20 transition-all whitespace-nowrap"
            >
              <span>Join Now &amp; Start Earning</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
