import { HeroSection } from "@/components/home/HeroSection";
import { WelcomeSection } from "@/components/welcome/WelcomeSection";
import { FourPillarsSection } from "@/components/home/FourPillarsSection";
import { ForestSection } from "@/components/home/ForestSection";
import { PracticesSection } from "@/components/home/PracticesSection";
import { FounderSection } from "@/components/founder/FounderSection";
import { JournalSection } from "@/components/journal/JournalSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <WelcomeSection />
      <FourPillarsSection />
      <ForestSection />
      <PracticesSection />
      <FounderSection isHomepage />
      <JournalSection />
    </main>
  );
}
