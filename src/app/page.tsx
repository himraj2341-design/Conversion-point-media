import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HomeSection } from "@/components/sections/HomeSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { MediaBuyingSection } from "@/components/sections/MediaBuyingSection";
import { LeadGenerationSection } from "@/components/sections/LeadGenerationSection";
import { PartnershipsSection } from "@/components/sections/PartnershipsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-black">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HomeSection />
        <AboutSection />
        <ServicesSection />
        <IndustriesSection />
        <MediaBuyingSection />
        <LeadGenerationSection />
        <PartnershipsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
