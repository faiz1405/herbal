import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import {
  Hero,
  SymptomHook,
  StatsBar,
  ProblemAgitate,
  Benefits,
  Testimonials,
  Certifications,
  Offer,
  FAQ,
} from './_sections';

export default function Design4Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SymptomHook />
        <StatsBar />
        <ProblemAgitate />
        <Benefits />
        <Testimonials />
        <Certifications />
        <Offer />
        <FAQ />
      </main>
      <Footer />
      <StickyCTA designVariant="design-4" />
    </>
  );
}
