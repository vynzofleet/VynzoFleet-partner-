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
        <EarningCalculator />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <HeroSection />
          </div>
          <div className="lg:col-span-5 lg:sticky lg:top-24">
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
