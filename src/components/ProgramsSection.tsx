const PROGRAMS = [
  {
    index: "01",
    name: "MERIDIAN",
    since: "2024",
    description:
      "Deep-space trajectory program. Interplanetary science payloads beyond Mars orbit, delivered on NOVA Star.",
  },
  {
    index: "02",
    name: "ORBITAL LOGISTICS",
    since: "2019",
    description:
      "Resupply and crew rotation for commercial stations in low Earth orbit. Twice-monthly cadence, every flight.",
  },
  {
    index: "03",
    name: "SENTINEL",
    since: "2011",
    description:
      "Responsive national security launch. Twenty-one days from contract signature to orbit.",
  },
];

export function ProgramsSection() {
  return (
    <section
      id="programs"
      aria-labelledby="programs-heading"
      className="relative scroll-mt-16 bg-background"
    >
      {/* Section title */}
      <div className="flex flex-col justify-between gap-6 px-8 pb-12 pt-24 md:flex-row md:items-end md:pt-32">
        <h2
          id="programs-heading"
          data-reveal
          className="font-display text-[2.9rem] sm:text-[3.5rem] font-light uppercase leading-[0.9] tracking-tighter text-foreground md:text-[6rem] lg:text-[7rem]"
        >
          PROGRAMS
        </h2>
        <p className="max-w-xs font-body text-sm uppercase leading-relaxed tracking-widest text-muted-foreground">
          Three active programs.
          <br />
          One discipline.
        </p>
      </div>

      {/* Numbered list */}
      <div className="px-8 pb-24 md:pb-32">
        {PROGRAMS.map((program) => (
          <div
            key={program.index}
            data-reveal
            className="grid grid-cols-[auto_1fr] items-baseline gap-6 border-t border-nav-border py-8 md:grid-cols-12 md:gap-10 md:py-12"
          >
            <span className="font-display text-5xl font-light tracking-tighter text-muted-foreground md:col-span-2 md:text-7xl">
              {program.index}
            </span>
            <div className="md:col-span-4">
              <h3 className="font-display text-2xl font-normal uppercase leading-none tracking-tight text-foreground md:text-4xl">
                {program.name}
              </h3>
              <p className="mt-2 font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:text-[11px]">
                Since {program.since}
              </p>
            </div>
            <p className="col-span-2 col-start-2 mt-4 max-w-xl font-body text-base leading-relaxed text-muted-foreground md:col-span-6 md:col-start-7 md:mt-0 md:text-lg">
              {program.description}
            </p>
          </div>
        ))}
        <div className="h-px bg-nav-border" aria-hidden="true" />
      </div>
    </section>
  );
}
