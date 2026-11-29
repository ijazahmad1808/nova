import { ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      aria-label="NOVA — Space Launch Systems"
      className="relative h-[calc(100vh-theme(spacing.16))] w-full overflow-hidden bg-background"
    >
      {/* Background video — fully visible, no overlay/gradient */}
      <video
        className="absolute inset-0 h-full w-full object-cover object-[85%_50%] md:object-[75%_50%] lg:object-center"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/assets/nova-hero-poster.jpg"
        aria-hidden="true"
      >
        <source src="/assets/nova-hero.mp4" type="video/mp4" />
      </video>

      {/* Content overlay */}
      <div className="relative z-10 flex h-full flex-col px-8 pb-24 pt-12">
        <h1 className="font-display text-[4.5rem] font-black leading-[0.85] tracking-tighter text-foreground md:text-[10rem] lg:text-[12rem]">
          ROCKETS
        </h1>

        <div className="mt-4 flex justify-end">
          <div className="flex max-w-3xl flex-col items-end">
            <p className="text-right font-body text-base leading-relaxed text-foreground/90 md:text-lg">
              From precise orbital insertions to deep space trajectories, NOVA&apos;s launch
              systems deliver unmatched performance and dependability, backed by over five
              decades of proven spaceflight excellence.
            </p>
            <a
              href="#launch-vehicles"
              className="mt-6 inline-flex items-center gap-4 rounded-none bg-foreground py-1.5 pl-5 pr-1.5 font-body text-sm tracking-wide text-background transition-opacity hover:opacity-90"
            >
              View Our Fleet
              <span className="flex h-10 w-10 items-center justify-center bg-background">
                <ArrowUpRight className="h-5 w-5 text-foreground" strokeWidth={1.5} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
