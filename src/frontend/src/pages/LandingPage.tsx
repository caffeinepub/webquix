import HeroSection from '../components/sections/HeroSection';
import TrustSection from '../components/sections/TrustSection';
import ServicesSection from '../components/sections/ServicesSection';
import FeaturedProjectsSection from '../components/sections/FeaturedProjectsSection';
import WhyWebquixSection from '../components/sections/WhyWebquixSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import CtaSection from '../components/sections/CtaSection';
import ContactSection from '../components/sections/ContactSection';
import FooterSection from '../components/sections/FooterSection';

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <FeaturedProjectsSection />
      <WhyWebquixSection />
      <TestimonialsSection />
      <CtaSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
}
