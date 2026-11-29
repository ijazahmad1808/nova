import { LazyVideo } from "@/components/LazyVideo";
import { cn } from "@/lib/utils";

/** Horizontal hairline divider — two equal segments with a gap. */
function HDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-4", className)} aria-hidden="true">
      <span className="h-px flex-1 bg-nav-border" />
      <span className="h-px flex-1 bg-nav-border" />
    </div>
  );
}

/** Vertical hairline divider — segmented 1px lines with gaps. */
function VDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-full flex-col gap-4 py-3", className)} aria-hidden="true">
      <span className="w-px flex-1 bg-nav-border" />
      <span className="w-px flex-1 bg-nav-border" />
      <span className="w-px flex-1 bg-nav-border" />
    </div>
  );
}

function TextCard({
  id,
  heading,
  body,
  className,
}: {
  id?: string;
  heading: string;
  body: string;
  className?: string;
}) {
  return (
    <article
      id={id}
      data-reveal
      className={cn(
        "flex scroll-mt-24 flex-col justify-center p-8 sm:p-12",
        className,
      )}
    >
      <h3 className="font-display text-2xl font-normal leading-tight tracking-tight text-foreground md:text-3xl">
        {heading}
      </h3>
      <p className="mt-6 font-body text-lg leading-relaxed text-muted-foreground">
        {body}
      </p>
    </article>
  );
}

export function RocketScienceSection() {
  return (
    <section id="science" aria-labelledby="science-heading" className="relative bg-background">
      {/* Section title */}
      <div className="flex justify-center px-8 pb-16 pt-32">
        <h2
          id="science-heading"
          data-reveal
          className="font-display text-[2.9rem] font-light uppercase leading-[0.9] tracking-tighter text-foreground sm:text-[3.5rem] md:text-[6rem] lg:text-[7rem]"
        >
          ROCKET
          <br />
          <span className="ml-[1.5em] inline-block md:ml-[3.5em]">SCIENCE</span>
        </h2>
      </div>

      {/* Grid area */}
      <div className="px-8 pb-24 md:pb-32">
        {/* Top border — 4 equal segments */}
        <div className="flex gap-4" aria-hidden="true">
          <span className="h-px flex-1 bg-nav-border" />
          <span className="h-px flex-1 bg-nav-border" />
          <span className="h-px flex-1 bg-nav-border" />
          <span className="h-px flex-1 bg-nav-border" />
        </div>

        {/* ——— Mobile / tablet: stacked with dividers ——— */}
        <div className="lg:hidden">
          <TextCard
            id="how-it-works"
            heading="How do we get to space?"
            body="Every ascent begins with five decades of flight data. NOVA stacks propulsion, avionics and guidance into machines simulated thousands of times before launch."
          />
          <HDivider className="py-6" />
          <div className="p-6">
            <LazyVideo
              src="/assets/nova-ignition.mp4"
              poster="/assets/nova-ignition-poster.jpg"
              ariaLabel="NOVA launch vehicle igniting on the gantry"
              className="h-72 w-full object-cover object-center sm:h-96"
            />
          </div>
          <HDivider className="py-6" />
          <div className="p-6">
            <div className="h-72 w-full overflow-hidden sm:h-96">
              <img
                src="/assets/nova-starfield-horizon.jpg"
                alt="Dense starfield above a teal horizon and dark treeline at the NOVA launch complex"
                loading="lazy"
                decoding="async"
                className="ken-burns h-full w-full object-cover object-[50%_15%]"
              />
            </div>
          </div>
          <HDivider className="py-6" />
          <TextCard
            id="launch-vehicles"
            heading="Launch vehicles"
            body="From the 210-tonne light-lift Kestrel to heavy-lift Astral, the NOVA fleet spans low Earth orbit to deep space. Reusability is engineered into every stage."
          />
        </div>

        {/* ——— Desktop: staggered 2×3 grid with segmented dividers ——— */}
        <div className="hidden lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto] lg:grid-rows-[22rem_auto_8rem_auto_22rem]">
          {/* Decorative vertical dividers — left, center, right */}
          <VDivider className="col-start-1 row-start-1 ml-3 row-span-5" />
          <VDivider className="col-start-3 row-start-1 row-span-5" />
          <VDivider className="col-start-5 row-start-1 mr-3 row-span-5" />

          {/* Top-left text card */}
          <TextCard
            id="how-it-works"
            heading="How do we get to space?"
            body="Every ascent begins with five decades of flight data. NOVA stacks propulsion, avionics and guidance into machines simulated thousands of times before launch."
            className="col-start-2 row-start-1"
          />

          {/* Horizontal divider — left segment column pair */}
          <HDivider className="col-start-1 col-span-3 row-start-2 h-6" />

          {/* Top-right video — spans 2 rows */}
          <div className="col-start-4 row-start-1 row-span-3 h-full p-6">
            <LazyVideo
              src="/assets/nova-ignition.mp4"
              poster="/assets/nova-ignition-poster.jpg"
              ariaLabel="NOVA launch vehicle igniting on the gantry"
              className="h-full w-full object-cover object-center"
            />
          </div>

          {/* Bottom-left video — spans 2 rows */}
          <div className="col-start-2 row-start-3 row-span-3 h-full p-6">
            <div className="h-full w-full overflow-hidden">
              <img
                src="/assets/nova-starfield-horizon.jpg"
                alt="Dense starfield above a teal horizon and dark treeline at the NOVA launch complex"
                loading="lazy"
                decoding="async"
                className="ken-burns h-full w-full object-cover object-[50%_15%]"
              />
            </div>
          </div>

          {/* Horizontal divider — right segment column pair */}
          <HDivider className="col-start-3 col-span-3 row-start-4 h-6" />

          {/* Bottom-right text card */}
          <TextCard
            id="launch-vehicles"
            heading="Launch vehicles"
            body="From the 210-tonne light-lift Kestrel to heavy-lift Astral, the NOVA fleet spans low Earth orbit to deep space. Reusability is engineered into every stage."
            className="col-start-4 row-start-5"
          />
        </div>
      </div>
    </section>
  );
}
