import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustLogos from "@/components/TrustLogos";
import HighIntentSection from "@/components/HighIntentSection";
import WhyDigitalRevon from "@/components/WhyDigitalRevon";
import ProcessSection from "@/components/ProcessSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import PricingSection from "@/components/PricingSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <TrustLogos />
      <HighIntentSection />
      <ServicesSection />
      <WhyDigitalRevon />
      <ProcessSection />
      <WhyChooseUs />
      <PricingSection />
      <ContactSection />
      <FAQSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}