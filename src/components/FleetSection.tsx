import { cn } from "@/lib/utils";

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-t border-nav-border py-4">
      <span className="font-body text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:text-[11px]">
        {label}
      </span>
      <span className="text-right font-body text-base text-foreground md:text-lg">
        {value}
      </span>
    </div>
  );
}

const VEHICLES = [
  {
    index: "01",
    name: "NOVA-9",
    role: "Light-lift workhorse",
    height: "58 M",
    payload: "12,400 KG",
    mass: "412 T",
    flights: "187",
  },
  {
    index: "02",
    name: "NOVA HEAVY",
    role: "Heavy-lift flagship",
    height: "84 M",
    payload: "28,500 KG",
    mass: "1,120 T",
    flights: "24",
  },
  {
    index: "03",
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
          className="font-display text-[3.5rem] font-light uppercase leading-[0.9] tracking-tighter text-foreground md:text-[6rem] lg:text-[7rem]"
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
            className={cn(
              "p-8 sm:p-12",
              i > 0 && "border-t border-nav-border md:border-l md:border-t-0",
            )}
          >
            <p className="font-body text-xs tracking-[0.3em] text-muted-foreground">
              {vehicle.index}
            </p>
            <h3 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              {vehicle.name}
            </h3>
            <p className="mt-3 font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:text-[11px]">
              {vehicle.role}
            </p>
            <div className="mt-10">
              <SpecRow label="Height" value={vehicle.height} />
              <SpecRow label="Payload to LEO" value={vehicle.payload} />
              <SpecRow label="Liftoff mass" value={vehicle.mass} />
              <div className="flex items-baseline justify-between gap-4 border-b border-t border-nav-border py-4">
                <span className="font-body text-[10px] uppercase tracking-[0.25em] text-muted-foreground md:text-[11px]">
                  Flights
                </span>
                <span className="text-right font-body text-base text-foreground md:text-lg">
                  {vehicle.flights}
                </span>
              </div>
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
