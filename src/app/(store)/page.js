import Hero from '../../components/home/Hero';
import CategoriesSection from '../../components/home/CategoriesSection';
import FeaturedProducts from '../../components/home/FeaturedProducts';
import PromoBanner from '../../components/home/PromoBanner';
import WhyChooseUs from '../../components/home/WhyChooseUs';
import BestSellersAndTestimonials from '../../components/home/BestSellersAndTestimonials';
import NewsletterSection from '../../components/home/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoriesSection />
      <FeaturedProducts />
      <PromoBanner />
      <WhyChooseUs />
      <BestSellersAndTestimonials />
      <NewsletterSection />
    </>
  );
}
