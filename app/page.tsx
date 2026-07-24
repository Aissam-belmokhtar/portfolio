import GridBackground from "@/app/components/GridBackground";
import Navbar from "@/app/components/Navbar";
import HeroSection from "@/app/sections/HeroSection";
import AboutSection from "@/app/sections/AboutSection";
import SkillsSection from "@/app/sections/SkillsSection";
import ProjectsSection from "@/app/sections/ProjectsSection";
import ContactSection from "@/app/sections/ContactSection";
import FooterSection from "@/app/sections/FooterSection";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <GridBackground />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
