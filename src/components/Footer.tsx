const FOOTER_LINKS = [
  { label: "Fleet", href: "#fleet" },
  { label: "Programs", href: "#programs" },
  { label: "Discover", href: "#discover" },
];

export function Footer() {
  return (
    <footer className="relative bg-background">
      {/* Top border — 4 equal segments */}
      <div className="flex gap-4 px-8" aria-hidden="true">
        <span className="h-px flex-1 bg-nav-border" />
        <span className="h-px flex-1 bg-nav-border" />
        <span className="h-px flex-1 bg-nav-border" />
        <span className="h-px flex-1 bg-nav-border" />
      </div>

      <div className="px-8 pb-8 pt-12 md:pt-16">
        {/* Brutalist wordmark */}
        <a
          href="#top"
          aria-label="NOVA — back to top"
          className="footer-wordmark block select-none whitespace-nowrap font-display text-[clamp(6rem,30vw,20rem)] font-bold leading-[0.8] tracking-tighter text-foreground"
        >
          NOVA
        </a>

        {/* Link row */}
        <div className="mt-10 flex flex-col gap-6 border-t border-nav-border pt-6 md:mt-16 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link pb-1 font-body text-xs uppercase tracking-[0.3em] text-foreground/80 transition-colors duration-300 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="mailto:hello@viralmedia.agency"
            className="nav-link pb-1 font-body text-sm tracking-wide text-foreground/80 transition-colors duration-300 hover:text-foreground"
          >
            hello@viralmedia.agency
          </a>
        </div>

        {/* Legal row */}
        <div className="mt-6 flex flex-col gap-2 border-t border-nav-border pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:text-[11px]">
            © 2026 NOVA Space Launch Systems
          </p>
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:text-[11px]">
            All rights reserved · Est. Five Decades
          </p>
        </div>
      </div>
    </footer>
  );
}
