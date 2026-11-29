import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface LazyVideoProps {
  src: string;
  poster?: string;
  className?: string;
  ariaLabel?: string;
}

/**
 * Below-the-fold video: no network cost until it nears the viewport.
 * Sets `src` lazily via IntersectionObserver, plays on intersection,
 * pauses off-screen, preload="none", fades in once it can play.
 */
export function LazyVideo({ src, poster, className, ariaLabel }: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            void el.play().catch(() => {
              /* autoplay policies — muted loop is allowed, but never crash */
            });
          } else {
            el.pause();
          }
        }
      },
      { rootMargin: "200px", threshold: 0.1 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (shouldLoad) {
      void videoRef.current?.play().catch(() => {});
    }
  }, [shouldLoad]);

  return (
    <video
      ref={videoRef}
      className={cn(
        "transition-opacity duration-700 ease-out",
        loaded ? "opacity-100" : "opacity-0",
        className,
      )}
      poster={poster}
      src={shouldLoad ? src : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      onCanPlay={() => setLoaded(true)}
    />
  );
}
