import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StorySection from "@/components/StorySection";
import MenuSection from "@/components/MenuSection";
import AmbienceSection from "@/components/AmbienceSection";
import HighlightsSection from "@/components/HighlightsSection";
import LocationSection from "@/components/LocationSection";
import ReservationCTA from "@/components/ReservationCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StorySection />
      <MenuSection />
      <AmbienceSection />
      <HighlightsSection />
      <LocationSection />
      <ReservationCTA />
      <Footer />
    </div>
  );
};

export default Index;
