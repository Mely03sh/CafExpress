import { useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RoiSimulator } from './components/RoiSimulator';
import { ProductCatalog } from './components/ProductCatalog';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { ColombiaCoverage } from './components/ColombiaCoverage';
import { TestimonialsAndSchedule } from './components/TestimonialsAndSchedule';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedSolution, setSelectedSolution] = useState<string>(
    'Kiosco Barista Smart 24/7'
  );
  const leadFormRef = useRef<HTMLDivElement | null>(null);

  const scrollToLeadForm = (solutionName?: string) => {
    if (solutionName) {
      setSelectedSolution(solutionName);
    }
    leadFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen bg-white text-stone-900">
      <Navbar onRequestQuote={() => scrollToLeadForm()} />
      <main>
        <HeroSection
          selectedSolution={selectedSolution}
          onSelectSolution={setSelectedSolution}
          formRef={leadFormRef}
        />
        <RoiSimulator onSelectScenario={(modelName) => scrollToLeadForm(modelName)} />
        <ProductCatalog onQuoteProduct={(productName) => scrollToLeadForm(productName)} />
        <CapabilitiesBento />
        <ColombiaCoverage />
        <TestimonialsAndSchedule />
        <FaqSection onContactClick={() => scrollToLeadForm()} />
      </main>
      <Footer />
    </div>
  );
}
