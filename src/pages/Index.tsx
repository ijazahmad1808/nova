import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { RocketScienceSection } from "@/components/RocketScienceSection";
import { FleetSection } from "@/components/FleetSection";
import { ProgramsSection } from "@/components/ProgramsSection";
import { DiscoverSection } from "@/components/DiscoverSection";
import { Footer } from "@/components/Footer";

export function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <RocketScienceSection />
      <FleetSection />
      <ProgramsSection />
      <DiscoverSection />
      <Footer />
    </main>
  );
}
