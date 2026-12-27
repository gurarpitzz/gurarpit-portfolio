import HeroAbout from "@/components/sections/HeroAbout";
import TechStack from "@/components/sections/TechStack";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import ResearchSection from "@/components/sections/ResearchSection";
import MomentsGallery from "@/components/sections/MomentsGallery";
import ExperienceRoadmap from "@/components/sections/ExperienceRoadmap";
import ContactSection from "@/components/sections/ContactSection";
import AskAIDrawer from "@/components/ui/AskAIDrawer";

export default function Home() {
  return (
    <>
      <HeroAbout />
      <TechStack />
      <FeaturedProjects />
      <ResearchSection />
      <MomentsGallery />
      <ExperienceRoadmap />
      <ContactSection />
      <AskAIDrawer />
    </>
  );
}
