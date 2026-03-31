import Navbar from "@/components/Navbar";
import {
  HeroSection,
  AboutSection,
  FilmsSection,
  CareerSection,
  ContactSection,
} from "@/components/sections";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FilmsSection />
      <CareerSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
