import { HeroOverlay } from "@/components/hero/HeroOverlay";
import { ScrollProgressRail } from "@/components/hero/ScrollProgressRail";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { RecognitionSection } from "@/components/sections/RecognitionSection";
import { CodingSection } from "@/components/sections/CodingSection";

export default function Home() {
  return (
    <main className="relative z-10 w-full">
      <HeroOverlay />
      <AboutSection />
      <ExpertiseSection />
      <ProjectsSection />
      <JourneySection />
      <RecognitionSection />
      <CodingSection />
      <ScrollProgressRail />
    </main>
  );
}
