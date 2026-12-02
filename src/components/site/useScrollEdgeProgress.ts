"use client";

import { useMotionValue, type MotionValue } from "framer-motion";
import { useEffect, type RefObject } from "react";

type ComputeFn = (top: number, bottom: number, height: number, viewportHeight: number) => number;

/**
 * Tracks an element's position against the viewport and writes a clamped
 * [0, 1] progress value into a MotionValue, driven by rAF only while the
 * element is near the viewport (via IntersectionObserver). Avoids
 * framer-motion's `useScroll({ target })` entirely, which can throw a
 * "target ref is defined but not hydrated" invariant under Next.js's
 * cache-components streaming hydration when many instances share a page.
 */
export function useScrollEdgeProgress(
  ref: RefObject<HTMLElement | null>,
  compute: ComputeFn,
): MotionValue<number> {
  const progress = useMotionValue(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId = 0;

    function tick() {
      const node = ref.current;
      if (node) {
        const rect = node.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = compute(rect.top, rect.bottom, rect.height, vh);
        progress.set(Math.min(1, Math.max(0, p)));
      }
      rafId = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: "50% 0px 50% 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [ref, compute, progress]);

  return progress;
}
