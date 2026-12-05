import Hero from '../components/Hero';
import NewYearDeals from '../components/NewYearDeals';
import CategoryStrip from '../components/CategoryStrip';
import DestinationsSection from '../components/DestinationsSection';
import FeaturedTours from '../components/FeaturedTours';
import OfferBanner from '../components/OfferBanner';
import WhyChooseUs from '../components/WhyChooseUs';
import HowItWorks from '../components/HowItWorks';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import BlogPreview from '../components/BlogPreview';
import FAQ from '../components/FAQ';
import CTA from '../components/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <NewYearDeals />
      <CategoryStrip />
      <DestinationsSection />
      <FeaturedTours />
      <OfferBanner />
      <WhyChooseUs />
      <Stats />
      <HowItWorks />
      <Testimonials />
      <BlogPreview />
      <FAQ />
      <CTA />
    </>
  );
}
