import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { BentoServices } from "@/components/BentoServices";
import { PricingSection } from "@/components/PricingSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ProcessTestimonialsFaq } from "@/components/ProcessTestimonialsFaq";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#0c0d10]">
      <Navbar />
      <main>
        <HeroSection />
        <BentoServices />
        <PricingSection />
        <PortfolioSection />
        <ProcessTestimonialsFaq />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
