import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ApplicationForm } from './components/ApplicationForm';
import { BenefitsSection } from './components/BenefitsSection';
import { EarningCalculator } from './components/EarningCalculator';
import { SupportBanner, Footer } from './components/SupportFooter';

export default function App() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF8F8] text-brand-ink">
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-14 space-y-10 sm:space-y-14">
        <div className="space-y-3.5">
          <h2 className="font-display font-extrabold text-xl sm:text-2xl lg:text-[1.75rem] tracking-tight text-brand-ink text-center [text-wrap:balance]">
            <span className="text-brand-red">VynzoFleet</span> ke saath Zomato Delivery Partner bano
          </h2>

          <EarningCalculator />

          <p className="text-center text-sm sm:text-[15px] font-medium text-brand-muted">
            Aap <span className="font-semibold text-brand-ink">VynzoFleet</span> ke through{' '}
            <span className="font-semibold text-brand-red">Zomato</span> orders deliver karoge
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <HeroSection />
          </div>
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-2.5">
            <p className="font-display font-bold text-base sm:text-lg tracking-tight text-brand-ink text-center lg:text-left">
              Join <span className="text-brand-red">VynzoFleet</span> as Zomato Delivery Partner
            </p>
            <ApplicationForm />
          </div>
        </div>

        <BenefitsSection />

        <SupportBanner />
      </main>

      <Footer />
    </div>
  );
}
