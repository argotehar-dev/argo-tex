"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { createContext, useContext, useEffect, useState } from "react";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const LenisContext = createContext<Lenis | null>(null);

/** Reads the shared Lenis instance (null until mounted, or if reduced motion disabled it). */
export function useLenis() {
  return useContext(LenisContext);
}

/**
 * One Lenis instance for the whole page, driven by GSAP's ticker so Lenis and
 * ScrollTrigger always read the same scroll position (the canonical pairing:
 * lenis -> ScrollTrigger.update, gsap.ticker -> lenis.raf).
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Late layout shifts (fonts, images) move pin start/end points: refresh once settled.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    if (reduced) {
      return () => window.removeEventListener("load", refresh);
    }

    const instance = new Lenis({ lerp: 0.09, smoothWheel: true });
    instance.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const timer = window.setTimeout(() => setLenis(instance), 0);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
