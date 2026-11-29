import { useEffect, useState } from "react";

/**
 * Next launch is a fixed instant — no backend, no CMS.
 * Yuri's Night, 2027-04-12 09:00 UTC. Change TARGET_LAUNCH to retarget.
 */
const TARGET_LAUNCH = Date.UTC(2027, 3, 12, 9, 0, 0);

function useCountdown(target: number) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1_000) % 60),
    liftedOff: diff === 0,
  };
}

const STATS = [
  { value: "214", label: "Launches" },
  { value: "98.4%", label: "Success rate" },
  { value: "51", label: "Years of flight" },
];

const pad = (n: number) => String(n).padStart(2, "0");

export function DiscoverSection() {
  const { days, hours, minutes, seconds, liftedOff } = useCountdown(TARGET_LAUNCH);

  const cells = [
    { value: String(days), label: "Days" },
    { value: pad(hours), label: "Hours" },
    { value: pad(minutes), label: "Minutes" },
    { value: pad(seconds), label: "Seconds" },
  ];

  return (
    <section
      id="discover"
      aria-labelledby="discover-heading"
      className="relative scroll-mt-16 bg-background"
    >
      <h2 id="discover-heading" className="sr-only">
        Discover NOVA by the numbers and the next launch
      </h2>

      {/* Stats strip */}
      <div className="flex gap-4 px-8" aria-hidden="true">
        <span className="h-px flex-1 bg-nav-border" />
        <span className="h-px flex-1 bg-nav-border" />
        <span className="h-px flex-1 bg-nav-border" />
        <span className="h-px flex-1 bg-nav-border" />
      </div>
      <div className="grid md:grid-cols-3">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            data-reveal
            className={
              "flex flex-col items-center justify-center px-8 py-16 md:py-24" +
              (i > 0 ? " border-t border-nav-border md:border-l md:border-t-0" : "")
            }
          >
            <p className="font-display text-7xl font-light tracking-tighter text-foreground md:text-8xl lg:text-9xl">
              {stat.value}
            </p>
            <p className="mt-4 text-center font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:text-xs">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Next launch countdown */}
      <div className="px-8 pb-24 md:pb-32">
        <div className="h-px bg-nav-border" aria-hidden="true" />
        <div className="mt-12 flex flex-col gap-6 md:mt-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:text-xs">
              Next flight — NOVA-9
            </p>
            <p className="mt-3 font-display text-2xl font-normal uppercase leading-none tracking-tight text-foreground md:text-4xl">
              {liftedOff ? "Lifted off — Flight 215" : "April 12, 2027 · 09:00 UTC"}
            </p>
          </div>
          <p className="font-body text-[10px] uppercase leading-relaxed tracking-[0.3em] text-muted-foreground md:text-xs md:text-right">
            Pad 39A · Vehicle NOVA-9 ·<br />Payload classified
          </p>
        </div>

        <div className="relative mt-8">
          <span className="mono-tag absolute -top-3 right-4 z-10 border border-nav-border bg-background px-2 py-1 text-[10px] uppercase leading-none tracking-[0.35em] text-foreground/90 md:right-8">
            Flight No. 215
          </span>
          <div
          role="timer"
          aria-label="Countdown to the next NOVA-9 launch on April 12, 2027 at 09:00 UTC"
          className="grid grid-cols-2 gap-px border border-nav-border bg-nav-border md:grid-cols-4"
        >
          {cells.map((cell) => (
            <div
              key={cell.label}
              className="flex flex-col items-center justify-center bg-background px-4 py-8 md:py-14"
            >
              <span className="font-display text-5xl font-light tabular-nums tracking-tighter text-foreground md:text-7xl lg:text-8xl">
                {cell.value}
              </span>
              <span className="mt-3 font-body text-[10px] uppercase tracking-[0.35em] text-muted-foreground md:text-xs">
                {cell.label}
              </span>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
