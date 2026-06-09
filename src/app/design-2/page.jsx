import Header from '@/components/Common/Header';
import StickyCTA from '@/components/Common/StickyCTA';
import Footer from '@/components/Common/Footer';
import {
  Hero,
  ProblemRecognition,
  StatsBar,
  Testimonials,
  TransformationStory,
  Benefits,
  Offer,
  UrgencyClose,
} from './_sections';

export default function Design2Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProblemRecognition />
        <StatsBar />
        <Testimonials />
        <TransformationStory />
        <Benefits />
        <Offer />
        <UrgencyClose />
      </main>
      <Footer />
      <StickyCTA designVariant="design-2" />
    </>
  );
}
