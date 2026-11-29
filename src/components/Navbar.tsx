import { Fragment, useEffect, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Fleet", href: "#fleet" },
  { label: "Programs", href: "#programs" },
  { label: "Discover", href: "#discover" },
];

/** Inset vertical hairline used between navbar items — spans its row. */
function VLine({ className }: { className?: string }) {
  return <span aria-hidden className={cn("w-px self-stretch bg-nav-border", className)} />;
}

/** Thin horizontal hairline used below the navbar columns. */
function HLine() {
  return (
    <div className="px-4 mt-1">
      <div className="h-px bg-nav-border" />
    </div>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  const closeOverlays = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  return (
    <header id="top" className="relative z-20 h-16 bg-background text-foreground">
      {/* ——— Mobile bar ——— */}
      <div className="flex h-16 items-center justify-between border-b border-nav-border px-6 md:hidden">
        <a href="#top" className="font-display text-xl font-bold tracking-widest">
          NOVA
        </a>
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center text-foreground transition-opacity duration-300 hover:opacity-70"
        >
          <Menu className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </div>

      {/* ——— Desktop bar ——— */}
      <div className="hidden h-16 items-stretch md:flex">
        {/* Left — primary navigation */}
        <div className="flex flex-col justify-center">
          <nav className="flex h-10 items-stretch" aria-label="Primary">
            <VLine className="ml-3" />
            {LINKS.map((link, index) => (
              <Fragment key={link.label}>
                <a
                  href={link.href}
                  className="nav-link flex items-center px-6 font-body text-sm tracking-wide text-foreground/80 transition-colors duration-300 hover:text-foreground"
                >
                  {link.label}
                </a>
                {index < LINKS.length - 1 && <VLine />}
              </Fragment>
            ))}
          </nav>
          <HLine />
        </div>

        {/* Center — wordmark */}
        <div className="flex min-w-0 flex-1 flex-col justify-center">
          <a
            href="#top"
            aria-label="NOVA — home"
            className="text-center font-display text-2xl font-bold leading-none tracking-widest text-foreground"
          >
            NOVA
          </a>
          <div className="mt-1 flex gap-4 px-4" aria-hidden>
            <span className="h-px flex-1 bg-nav-border" />
            <span className="h-px flex-1 bg-nav-border" />
          </div>
        </div>

        {/* Right — search + menu */}
        <div className="flex flex-col justify-center">
          <div className="flex h-10 items-stretch">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((open) => !open);
                setMenuOpen(false);
              }}
              aria-expanded={searchOpen}
              aria-controls="nova-search-strip"
              className="flex items-center gap-2 px-6 font-body text-sm tracking-wide text-foreground/80 transition-colors hover:text-foreground"
            >
              Search
              <Search className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <VLine />
            <button
              type="button"
              onClick={() => {
                setMenuOpen((open) => !open);
                setSearchOpen(false);
              }}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex items-center px-6 text-foreground/80 transition-colors hover:text-foreground"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <VLine className="mr-3" />
          </div>
          <HLine />
        </div>
      </div>

      {/* ——— Expanding search strip ——— */}
      {searchOpen && (
        <div
          id="nova-search-strip"
          className="absolute inset-x-0 top-16 z-30 border-b border-nav-border bg-background"
        >
          <form
            className="flex h-16 items-center gap-4 px-6 md:px-8"
            onSubmit={(event) => {
              event.preventDefault();
              setSearchOpen(false);
            }}
          >
            <Search className="h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.5} />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search missions, vehicles, payloads…"
              aria-label="Search NOVA"
              className="h-full w-full bg-transparent font-body text-base tracking-wide text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="flex h-10 w-10 shrink-0 items-center justify-center text-foreground/80 transition-opacity duration-300 hover:opacity-70"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </form>
        </div>
      )}

      {/* ——— Fullscreen menu overlay ——— */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-40 flex flex-col bg-background"
        >
          <div className="flex h-16 items-center justify-between border-b border-nav-border px-6 md:px-8">
            <span className="font-display text-xl font-bold tracking-widest md:text-2xl">
              NOVA
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              autoFocus
              className="flex h-10 w-10 items-center justify-center text-foreground transition-opacity duration-300 hover:opacity-70"
            >
              <X className="h-7 w-7" strokeWidth={1.5} />
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center px-6 md:px-16" aria-label="Menu">
            {LINKS.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeOverlays}
                className="group flex items-baseline gap-6 border-b border-nav-border py-6 md:py-8"
              >
                <span className="font-body text-xs tracking-widest text-muted-foreground">
                  0{index + 1}
                </span>
                <span className="font-display text-5xl font-light uppercase leading-none tracking-tighter transition-colors duration-300 group-hover:text-muted-foreground sm:text-7xl lg:text-8xl">
                  {link.label}
                </span>
              </a>
            ))}
          </nav>
          <div className="flex items-center justify-between px-6 pb-8 md:px-16">
            <p className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              Space Launch Systems
            </p>
            <p className="font-body text-xs uppercase tracking-widest text-muted-foreground">
              Est. Five Decades
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
