import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroSection from "../components/home/HeroSection";
import NoticeTicker from "../components/home/NoticeTicker";
import VillageSection from "../components/home/VillageSection";
import MembersSection from "../components/home/MembersSection";
import QuickServicesSection from "../components/home/QuickServicesSection";
import GovLinksSection from "../components/home/GovLinksSection";
import NewsSection from "../components/home/NewsSection";
import TourismSection from "../components/home/TourismSection";
import EmergencyContactsSection from "../components/home/EmergencyContactsSection";

/**
 * Home Page - Main Component
 * 
 * Clean, modular architecture with all sections imported as separate components.
 * All static data is stored in src/data/homeData.js for easy CMS integration.
 * Uses Framer Motion for smooth animations and scroll reveals.
 */
const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <NoticeTicker />
      <HeroSection />
      <VillageSection />
      <QuickServicesSection />
      <GovLinksSection />
      <MembersSection />
      <NewsSection />
      <TourismSection />
      <EmergencyContactsSection />
      <Footer />
    </div>
  );
};

export default Home;
