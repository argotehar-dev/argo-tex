"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useRef, useState } from "react";

const LenisContext = createContext<Lenis | null>(null);

/** Reads the shared Lenis instance (null until mounted, or if reduced motion disabled it). */
export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Boots one Lenis instance for the whole page and drives it from a single
 * rAF loop. Mount once near the root; children (Nav, Hero CTAs) read the
 * instance via `useLenis()` to call `lenis.scrollTo(...)`.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisRef.current = instance;
    const timer = window.setTimeout(() => setLenis(instance), 0);

    let raf = 0;
    function loop(time: number) {
      instance.raf(time);
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      instance.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
