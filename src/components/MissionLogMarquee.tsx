/**
 * Mission-log ticker — pure CSS 40s loop, duplicated content for a seamless
 * wrap. Decorative only: the strip is aria-hidden; the log itself carries no
 * information a sighted user is required to act on. Keep entries factual —
 * they mirror the fleet's public flight ledger.
 */
const LOG_ENTRIES = [
  "FLIGHT 214 · NOVA-9 · LEO INSERTION · 2026-11-02 · SUCCESS",
  "FLIGHT 213 · NOVA HEAVY · GTO INSERTION · 2026-10-14 · SUCCESS",
  "FLIGHT 212 · NOVA-9 · ISS RESUPPLY · 2026-09-27 · SUCCESS",
  "FLIGHT 211 · NOVA-9 · LEO INSERTION · 2026-08-19 · SUCCESS",
  "FLIGHT 210 · NOVA-9 · EARTH OBSERVATION · 2026-07-08 · SUCCESS",
];

export function MissionLogMarquee() {
  const doubled = [...LOG_ENTRIES, ...LOG_ENTRIES];
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-nav-border bg-background py-3"
    >
      <div className="marquee-track font-body text-[11px] uppercase tracking-[0.35em] text-white/60">
        {doubled.map((entry, index) => (
          <span key={index} className="flex items-center whitespace-nowrap">
            <span className="px-8">{entry}</span>
            <span className="text-white/30">—</span>
          </span>
        ))}
      </div>
    </div>
  );
}
