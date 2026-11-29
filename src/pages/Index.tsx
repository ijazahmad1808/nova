import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { RocketScienceSection } from "@/components/RocketScienceSection";

export function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <RocketScienceSection />
    </main>
  );
}
