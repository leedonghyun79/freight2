import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MiddleSection from "@/components/MiddleSection";
import ServiceSection from "@/components/ServiceSection";
import FleetSection from "@/components/FleetSection";
import ServiceProcess from "@/components/ServiceProcess";
import PortfolioCarousel from "@/components/PortfolioCarousel";
import ContactSection from "@/components/ContactSection";
import FloatingAction from "@/components/FloatingAction";
import StickyCtaBar from "@/components/StickyCtaBar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col overflow-x-clip antialiased selection:bg-primary-orange selection:text-white">
      <Navbar />
      <Hero />
      
      <div className="relative z-10 bg-white">
        <MiddleSection />
        <ServiceSection />
        <FleetSection />
        <ServiceProcess />
        <PortfolioCarousel />
        <ContactSection />
        <FloatingAction />
        <Footer />
      </div>

      <StickyCtaBar />
    </main>
  );
}
