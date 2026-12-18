"use client";

import gsap from "gsap";
import { useLayoutEffect } from "react";

/**
 * Entrada del titular: cada línea sube desde su máscara, con un pequeño desfase
 * respecto al trazo de CauceLine (que arranca en t=0). Solo transform y opacity.
 * Sin render propio: anima el DOM del servidor.
 */
export function HeroMotion() {
  useLayoutEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-hero]");
    if (!root) return;
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      html.removeAttribute("data-hero-motion");
      return;
    }

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>("[data-hero-line] > span", root);
      const fades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]", root);

      // GSAP takes over the hidden state in the same frame the gate is removed.
      gsap.set(lines, { yPercent: 112 });
      gsap.set(fades, { autoAlpha: 0, y: 18 });
      html.removeAttribute("data-hero-motion");

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.to(lines, { yPercent: 0, duration: 1.25, stagger: 0.16 }, 0.4)
        .to(fades, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" }, 0.75);
    }, root);

    return () => ctx.revert();
  }, []);

  return null;
}
