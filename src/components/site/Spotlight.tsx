"use client";

import { useRef } from "react";

/** Mouse-tracking border glow: place inside a `relative` card and call
 * `onMouseMove` on that card's own mouse handler. */
export function useSpotlight<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return { ref, onMouseMove };
}

export function SpotlightOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{
        background:
          "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(139,141,255,0.16), transparent 70%)",
      }}
    />
  );
}
