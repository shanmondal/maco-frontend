import AboutSection from '../components/AboutSection';
import BlogSection from '../components/BlogSection';
import BusinessModelsSection from '../components/BusinessModelsSection';
import ContactSection from '../components/ContactSection';
import HeroSection from '../components/HeroSection';
import OrganizationSection from '../components/OrganizationSection';
import OurReach from '../components/Ourreach';
import ProductsSolutionsSection from '../components/ProductsSolutionsSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductsSolutionsSection />
      <AboutSection />
      <BusinessModelsSection />
      <OrganizationSection/>
      <OurReach/>
      <BlogSection/>
      <ContactSection/>
    </>
  );
}
