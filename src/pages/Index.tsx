import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { RocketScienceSection } from "@/components/RocketScienceSection";
import { FleetSection } from "@/components/FleetSection";
import { ProgramsSection } from "@/components/ProgramsSection";
import { DiscoverSection } from "@/components/DiscoverSection";
import { MissionLogMarquee } from "@/components/MissionLogMarquee";
import { Footer } from "@/components/Footer";

export function Index() {
  // Scroll reveals — elements tagged [data-reveal] fade + rise once when
  // they enter the viewport. Amplitudes stay small and durations calm;
  // ambient motion is intentionally never suppressed on this site.
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (targets.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Ambient filmic grain — fixed, non-interactive, opacity ≤ 0.05 */}
      <div aria-hidden="true" className="grain" />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <main id="main" className="min-h-screen bg-background text-foreground">
        <Navbar />
        <HeroSection />
        <RocketScienceSection />
        <FleetSection />
        <ProgramsSection />
        <DiscoverSection />
        <MissionLogMarquee />
        <Footer />
      </main>
    </>
  );
}
