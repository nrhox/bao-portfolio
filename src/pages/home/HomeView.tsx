import HeroSection from "./HeroSection";
import AbilitySection from "./AbilitySection";
import WorkflowSection from "./WorkflowSection";
import ProjectSection from "./ProjectSection";
import ContactSection from "./ContactSection";

export default function HomeView() {
  return (
    <div>
      <HeroSection />
      <AbilitySection />
      <WorkflowSection />
      <ProjectSection />
      <ContactSection />
    </div>
  );
}
