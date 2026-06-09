import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import { Hero, TrustBar, SymptomHook, Benefits, SocialProof, Certifications, Offer, FAQ } from './_sections';

export default function Design4Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <SymptomHook />
        <Benefits />
        <SocialProof />
        <Certifications />
        <Offer />
        <FAQ />
      </main>
      <Footer />
      <StickyCTA designVariant="design-4" />
    </>
  );
}
