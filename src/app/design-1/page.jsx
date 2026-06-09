import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import { Hero, TrustBar, Certifications, Benefits, Composition, Testimonial, Offer, FAQ } from './_sections';

export default function Design1Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Certifications />
        <Benefits />
        <Composition />
        <Testimonial />
        <Offer />
        <FAQ />
      </main>
      <Footer />
      <StickyCTA designVariant="design-1" />
    </>
  );
}
