import { ASSETS } from "@/data/repRepublic";
import { OrangeTicker } from "@/components/Ticker";
import { HeroSection } from "@/components/sections/HeroSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { StatsMarqueeSection } from "@/components/sections/StatsMarqueeSection";
import { VisualBreakImage, VisualBreakVideo } from "@/components/sections/VisualBreak";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { GymClubsSection } from "@/components/sections/GymClubsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { BlogSection } from "@/components/sections/BlogSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OrangeTicker />
      <ExperienceSection />
      <StatsMarqueeSection />
      <VisualBreakImage image={ASSETS.breakFighter} />
      <ProgramsSection />
      <VisualBreakImage image={ASSETS.breakBoxer} />
      <ProcessSection />
      <GymClubsSection />
      <VisualBreakImage image={ASSETS.breakSled} />
      <OrangeTicker />
      <TestimonialsSection />
      <VisualBreakImage image={ASSETS.breakHuddle} />
      <FaqSection />
      <OrangeTicker />
      <BlogSection />
      <VisualBreakVideo
        src={ASSETS.videos.preFooter}
        label="Rep Republic high-intensity training video"
      />
    </>
  );
}
