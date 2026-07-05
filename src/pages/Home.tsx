import Hero from '../components/sections/Hero';
import MetricsSection from '../components/sections/MetricsSection';
import ExpertiseSection from '../components/sections/ExpertiseSection';
import FeaturedProjects from '../components/sections/FeaturedProjects';
import CertificationsSection from '../components/sections/CertificationsSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import BlogPreviewSection from '../components/sections/BlogPreviewSection';
import ContactCTA from '../components/sections/ContactCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <MetricsSection />
      <ExpertiseSection />
      <FeaturedProjects />
      <BlogPreviewSection />
      <CertificationsSection />
      <TestimonialsSection />
      <ContactCTA />
    </>
  );
}
