import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import { Hero, TrustBar, ProblemAgitate, Solve, Benefits, Testimonials, Offer, FAQ } from './_sections';

export default function Design1Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <ProblemAgitate />
        <Solve />
        <Benefits />
        <Testimonials />
        <Offer />
        <FAQ />
      </main>
      <Footer />
      <StickyCTA designVariant="design-1" />
    </>
  );
}
