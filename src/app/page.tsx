import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import SpecialistsSection from "@/components/SpecialistsSection";
import PortfolioSection from "@/components/PortfolioSection";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <Navbar />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <SpecialistsSection />
      <PortfolioSection />
      <BookingSection />
      <Footer />
    </main>
  );
}