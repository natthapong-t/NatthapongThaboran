import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import StackSection from "@/components/StackSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <div className="container-page">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <StackSection />
        <TestimonialsSection />
      </div>
      <ContactSection />
    </>
  );
}
