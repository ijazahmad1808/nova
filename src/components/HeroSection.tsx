import { ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section
      aria-label="NOVA - Space Launch Systems"
      className="relative h-[calc(100vh-theme(spacing.16))] w-full overflow-hidden bg-background"
    >
      {/* Background poster — full-bleed ken-burns, star upper-right; no overlay/gradient */}
      <img
        src="/assets/nova-hero.jpg"
        alt=""
        role="presentation"
        decoding="async"
        width="1584"
        height="672"
        className="ken-burns absolute inset-0 h-full w-full object-cover object-[78%_35%] lg:object-center"
      />

      {/* Content overlay */}
      <div className="relative z-10 flex h-full flex-col px-8 pb-24 pt-12">
        <p className="font-body text-[10px] uppercase tracking-[0.45em] text-foreground/60 md:text-xs">
          Space Launch Systems
        </p>
        <h1 className="mt-3 font-display text-[3.4rem] font-black sm:text-[4.5rem] leading-[0.85] tracking-tighter text-foreground md:text-[10rem] lg:text-[12rem]">
          ROCKETS
        </h1>

        <div className="mt-4 flex justify-end">
          <div className="flex max-w-3xl flex-col items-end">
            <p
              className="ghost-stroke text-right font-body text-base font-medium leading-relaxed text-foreground/90 md:text-lg"
            >
              From precise orbital insertions to deep space trajectories, NOVA&apos;s launch
              systems deliver unmatched performance and dependability, backed by over five
              decades of proven spaceflight excellence.
            </p>
            <a
              href="#fleet"
              className="group mt-6 inline-flex items-center gap-4 border border-foreground bg-foreground py-1.5 pl-5 pr-1.5 font-body text-sm tracking-wide text-background transition-colors duration-300 hover:bg-transparent hover:text-foreground"
            >
              View Our Fleet
              <span className="flex h-10 w-10 items-center justify-center bg-background transition-colors duration-300 group-hover:bg-foreground">
                <ArrowUpRight
                  className="h-5 w-5 text-foreground transition-colors duration-300 group-hover:text-background"
                  strokeWidth={1.5}
                />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
