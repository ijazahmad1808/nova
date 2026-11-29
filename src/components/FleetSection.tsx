import { cn } from "@/lib/utils";

/** Spec line — label, dotted leader, value. Dotted hairline brightens on card hover. */
function SpecRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-baseline gap-3 border-t border-nav-border py-4 transition-colors duration-300 group-hover/card:border-white/30",
        last && "border-b",
      )}
    >
      <span className="font-body shrink-0 text-[9px] uppercase tracking-[0.25em] text-muted-foreground md:text-[11px]">
        {label}
      </span>
      <span aria-hidden="true" className="leader" />
      <span className="whitespace-nowrap font-body text-base tabular-nums text-foreground md:text-lg">
        {value}
      </span>
    </div>
  );
}

const VEHICLES = [
  {
    index: "01",
    chip: "LV-09",
    name: "NOVA-9",
    role: "Light-lift workhorse",
    height: "58 M",
    payload: "12,400 KG",
    mass: "412 T",
    flights: "187",
  },
  {
    index: "02",
    chip: "LV-84",
    name: "NOVA HEAVY",
    role: "Heavy-lift flagship",
    height: "84 M",
    payload: "28,500 KG",
    mass: "1,120 T",
    flights: "24",
  },
  {
    index: "03",
    chip: "LV-71",
    name: "NOVA STAR",
    role: "Deep-space pioneer",
    height: "71 M",
    payload: "18,400 KG",
    mass: "890 T",
    flights: "3",
  },
];

export function FleetSection() {
  return (
    <section id="fleet" aria-labelledby="fleet-heading" className="relative scroll-mt-16 bg-background">
      {/* Section title */}
      <div className="flex flex-col justify-between gap-6 px-8 pb-12 pt-24 md:flex-row md:items-end md:pt-32">
        <h2
          id="fleet-heading"
          data-reveal
          className="font-display text-[2.9rem] sm:text-[3.5rem] font-light uppercase leading-[0.9] tracking-tighter text-foreground md:text-[6rem] lg:text-[7rem]"
        >
          THE
          <br />
          <span className="ml-[1.5em] inline-block">FLEET</span>
        </h2>
        <p className="max-w-xs font-body text-sm uppercase leading-relaxed tracking-widest text-muted-foreground">
          Two lifters. One pioneer.
          <br />
          Every ounce accounted for.
        </p>
      </div>

      {/* Top border — 4 equal segments */}
      <div className="flex gap-4 px-8" aria-hidden="true">
        <span className="h-px flex-1 bg-nav-border" />
        <span className="h-px flex-1 bg-nav-border" />
        <span className="h-px flex-1 bg-nav-border" />
        <span className="h-px flex-1 bg-nav-border" />
      </div>

      {/* Spec cards */}
      <div className="grid md:grid-cols-3">
        {VEHICLES.map((vehicle, i) => (
          <div
            key={vehicle.name}
            data-reveal
            className={cn(
              "group/card p-8 transition-transform duration-300 ease-out hover:-translate-y-1 sm:p-12",
              i > 0 && "border-t border-nav-border md:border-l md:border-t-0",
            )}
          >
            {/* Data-sheet header row */}
            <div className="flex items-center justify-between gap-4 border-b border-nav-border pb-4 transition-colors duration-300 group-hover/card:border-white/30">
              <span className="border border-nav-border px-2 py-1 font-body text-[10px] tracking-[0.35em] text-foreground transition-colors duration-300 group-hover/card:border-white/40">
                {vehicle.chip}
              </span>
              <span className="font-body text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
                Data Sheet · {vehicle.index}
              </span>
            </div>
            <h3 className="mt-6 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              {vehicle.name}
            </h3>
            <p className="mt-3 font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:text-[11px]">
              {vehicle.role}
            </p>
            <div className="mt-10">
              <SpecRow label="Height" value={vehicle.height} />
              <SpecRow label="Payload to LEO" value={vehicle.payload} />
              <SpecRow label="Liftoff mass" value={vehicle.mass} />
              <SpecRow label="Flights" value={vehicle.flights} last />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom border */}
      <div className="px-8 pb-24 md:pb-32">
        <div className="h-px bg-nav-border" aria-hidden="true" />
      </div>
    </section>
  );
}
