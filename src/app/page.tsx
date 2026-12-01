import { ChapterMarkers } from "@/components/chapters/ChapterMarkers";
import { HeroOverlay } from "@/components/hero/HeroOverlay";
import { ScrollProgressRail } from "@/components/hero/ScrollProgressRail";

export default function HomePage() {
  return (
    <main className="relative z-10 w-full">
      <HeroOverlay />
      <ChapterMarkers />
      <ScrollProgressRail />
    </main>
  );
}
