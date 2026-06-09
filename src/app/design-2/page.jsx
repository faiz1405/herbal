import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import { Hero, StatsBar, Testimonials, Benefits, TrustBar, Story, Offer } from './_sections';

export default function Design2Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <Testimonials />
        <Benefits />
        <TrustBar />
        <Story />
        <Offer />
      </main>
      <Footer />
      <StickyCTA designVariant="design-2" />
    </>
  );
}
