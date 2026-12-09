
import HeroSection from "../components/home/HeroSection";
import TrustSection from "../components/home/TrustSection";
import ServicesSection from "../components/home/ServicesSection";
import AboutSection from "../components/home/AboutSection";
import ProcessSection from "../components/home/ProcessSection";
import SpecialistsSection from "../components/home/SpecialistsSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import FAQSection from "../components/home/FAQSection";
import BookingCTA from "../components/home/BookingCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <ServicesSection />
      <AboutSection />
      <ProcessSection />
      <SpecialistsSection />
      <TestimonialsSection />
      <FAQSection />
      <BookingCTA />
    </>
  );
}
