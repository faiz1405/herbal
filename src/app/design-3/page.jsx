import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import {
  Hero,
  SymptomChecklist,
  Education,
  SolutionBridge,
  BenefitsBySymptom,
  HowToUse,
  Testimonials,
  Offer,
  FAQ,
} from './_sections';

export default function Design3Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SymptomChecklist />
        <Education />
        <SolutionBridge />
        <BenefitsBySymptom />
        <HowToUse />
        <Testimonials />
        <Offer />
        <FAQ />
      </main>
      <Footer />
      <StickyCTA designVariant="design-3" />
    </>
  );
}
