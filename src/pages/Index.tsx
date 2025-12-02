import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import FounderSection from "@/components/FounderSection";
import TimelineSection from "@/components/TimelineSection";
import AchievementsCarousel from "@/components/AchievementsCarousel";
import StudentsCarousel from "@/components/StudentsCarousel";
import ProgramsGrid from "@/components/ProgramsGrid";
import FacilitiesSection from "@/components/FacilitiesSection";
import CoachingTeam from "@/components/CoachingTeam";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>INSports Cricket Academy | Premier Cricket Training & Coaching</title>
        <meta
          name="description"
          content="Transform your cricket skills at INSports Cricket Academy. World-class coaching, state-of-the-art facilities, and proven results. Enroll today and train like a champion."
        />
        <meta
          name="keywords"
          content="cricket academy, cricket training, cricket coaching, sports academy, batting coaching, bowling training"
        />
        <link rel="canonical" href="https://insports.com" />
      </Helmet>

      <main className="min-h-screen">
        <Navbar />
        <HeroCarousel />
        <FounderSection />
        <TimelineSection />
        <AchievementsCarousel />
        <StudentsCarousel />
        <ProgramsGrid />
        <FacilitiesSection />
        <CoachingTeam />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
};

export default Index;
