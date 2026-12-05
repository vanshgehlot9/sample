import { HeroSection } from "@/components/home/HeroSection";
import { SanctuarySection } from "@/components/home/SanctuarySection";
import { PracticesSection } from "@/components/home/PracticesSection";
import { LivingJawaiSection } from "@/components/home/LivingJawaiSection";
import { VisitConnectSection } from "@/components/home/VisitConnectSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <SanctuarySection />
      <PracticesSection />
      <LivingJawaiSection />
      <VisitConnectSection />
    </main>
  );
}
