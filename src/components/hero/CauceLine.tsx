"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

type Pt = [number, number];
type Box = { left: number; right: number; top: number; bottom: number; w: number; h: number; cx: number; cy: number };

/** Punto de salida de la línea, en px dentro del contenedor (el borde inferior del hero). */
export type CauceExit = { x: number; y: number; xRatio: number };

type Built = { w: number; h: number; dMain: string; dTail: string; exit: CauceExit };

/**
 * Lee el punto de salida que CauceLine deja en el contenedor, para que la
 * sección siguiente (manifiesto) retome el trazo desde ahí.
 * También disponible como variables CSS --cauce-exit-x / --cauce-exit-y en el contenedor.
 */
export function getCauceExit(container: Element): CauceExit | null {
  const x = parseFloat(container.getAttribute("data-cauce-exit-x") ?? "");
  const y = parseFloat(container.getAttribute("data-cauce-exit-y") ?? "");
  const xRatio = parseFloat(container.getAttribute("data-cauce-exit-ratio") ?? "");
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y, xRatio } : null;
}

const INTRO_SECONDS = 2;
const PULSE_SECONDS = 6.5;
const MOBILE_MAX = 768;

function box(el: Element, root: DOMRect): Box {
  const r = el.getBoundingClientRect();
  const left = r.left - root.left;
  const top = r.top - root.top;
  return { left, top, right: left + r.width, bottom: top + r.height, w: r.width, h: r.height, cx: left + r.width / 2, cy: top + r.height / 2 };
}

/** Catmull-Rom -> Bézier cúbico. Devuelve los segmentos "C ..." entre points[from] y points[to]. */
function spline(pts: Pt[], from: number, to: number): string {
  let d = `M${pts[from][0].toFixed(1)},${pts[from][1].toFixed(1)}`;
  for (let i = from; i < to; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

/** Recompone el trazo según el layout real. Dos recetas: ancha (>= 768) y estrecha (móvil). */
function build(root: HTMLElement): Built | null {
  const rr = root.getBoundingClientRect();
  const lineEls = root.querySelectorAll("[data-hero-line]");
  const subEl = root.querySelector("[data-hero-sub]");
  const ctaEls = root.querySelectorAll("[data-hero-cta]");
  if (lineEls.length < 2 || !subEl || ctaEls.length === 0) return null;

  const W = rr.width;
  const H = rr.height;
  const lines = Array.from(lineEls).map((el) => box(el.firstElementChild ?? el, rr));
  const L0 = lines[0];
  const L1 = lines[1];
  const Ln = lines[lines.length - 1];
  const ctaBoxes = Array.from(ctaEls).map((el) => box(el, rr));
  const C = {
    left: Math.min(...ctaBoxes.map((b) => b.left)),
    right: Math.max(...ctaBoxes.map((b) => b.right)),
    top: Math.min(...ctaBoxes.map((b) => b.top)),
    bottom: Math.max(...ctaBoxes.map((b) => b.bottom)),
  };
  const s = L0.h; // alto de una línea de titular: la unidad de la curva
  const g = (L0.bottom + L1.top) / 2; // hueco entre las dos primeras líneas
  const right = Math.max(...lines.map((l) => l.right));
  const narrow = W < MOBILE_MAX;

  let main: Pt[];
  let tail: Pt[];

  if (!narrow) {
    const xr = Math.min(W - 26, right + 0.5 * s);
    const cyC = (C.top + C.bottom) / 2;
    const endX = C.right + 0.55 * s;
    const mid = (g + cyC) / 2;
    // Quarter ellipse: down the right side, then sweeping left into the CTAs.
    const arc = (deg: number): Pt => {
      const t = (deg * Math.PI) / 180;
      return [endX + (xr - endX) * Math.cos(t), mid + (cyC - mid) * Math.sin(t)];
    };
    main = [
      [-40, g + 1.7 * s],
      [L0.left * 0.5, g + 0.75 * s],
      [L0.left + 0.04 * L0.w, g + 0.1 * s],
      [L0.left + 0.28 * L0.w, g - 0.05 * s],
      [L0.left + 0.55 * L0.w, g + 0.07 * s],
      [L0.left + 0.82 * L0.w, g - 0.03 * s],
      [L0.right + 0.12 * s, g + 0.2 * s],
      arc(0),
      arc(35),
      arc(65),
      arc(90),
    ];
    const end = main[main.length - 1];
    tail = [
      [end[0] - 0.3 * s, end[1] + (H - end[1]) * 0.45],
      [end[0] - 0.42 * s, H + 30],
    ];
  } else {
    // Narrow: cross the gap, run down the right margin (clear of the copy),
    // then sweep left underneath the CTAs.
    const xr = W - 12;
    const baseY = Math.min(C.bottom + 0.5 * s, H - 0.9 * s);
    const endX = Math.max(W * 0.38, C.left + 36);
    main = [
      [-24, g - 1.05 * s],
      [W * 0.08, g - 0.5 * s],
      [W * 0.26, g + 0.05 * s],
      [W * 0.52, g - 0.06 * s],
      [W * 0.8, g + 0.08 * s],
      [xr, g + 0.6 * s],
      [xr + 1, (Ln.bottom + baseY) / 2],
      [xr - 4, baseY - 0.55 * s],
      [W * 0.8, baseY - 0.12 * s],
      [(W * 0.8 + endX) / 2, baseY + 0.04 * s],
      [endX, baseY],
    ];
    tail = [
      [endX - 0.18 * W, baseY + (H - baseY) * 0.4],
      [12, H + 30],
    ];
  }

  const all = [...main, ...tail];
  const exit = tail[tail.length - 1];
  return {
    w: W,
    h: H,
    dMain: spline(all, 0, main.length - 1),
    dTail: spline(all, main.length - 1, all.length - 1),
    exit: { x: exit[0], y: H, xRatio: exit[0] / W },
  };
}

/**
 * La línea de cauce: un trazo continuo, como el curso de un río. Entra por la
 * izquierda, pasa entre las líneas del titular y termina junto a los CTAs; el
 * tramo final ("tail") se dibuja con el scroll y sale por el borde inferior.
 *
 * Reutilizable: se coloca dentro de cualquier contenedor [data-hero] que tenga
 * [data-hero-line] (≥2), [data-hero-sub] y [data-hero-cta]. El viewBox es el
 * tamaño medido del contenedor (1 unidad = 1 px) y el trazo se recompone por
 * breakpoint, no se escala. El punto de salida se publica con getCauceExit(),
 * `onExit`, y las variables CSS --cauce-exit-x / --cauce-exit-y.
 */
export function CauceLine({ onExit }: { onExit?: (exit: CauceExit) => void }) {
  const svg = useRef<SVGSVGElement>(null);
  const main = useRef<SVGPathElement>(null);
  const tail = useRef<SVGPathElement>(null);
  const pulse = useRef<SVGPathElement>(null);
  const [geo, setGeo] = useState<Built | null>(null);
  const [reduced, setReduced] = useState(false);
  const onExitRef = useRef(onExit);

  useLayoutEffect(() => {
    onExitRef.current = onExit;
  });

  // Measure now, and again whenever the layout moves (resize, fonts).
  useLayoutEffect(() => {
    const root = svg.current?.closest<HTMLElement>("[data-hero]");
    if (!root) return;
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    let raf = 0;
    const measure = () => {
      const next = build(root);
      if (!next) return;
      setGeo((prev) =>
        prev && prev.w === next.w && prev.h === next.h && prev.dMain === next.dMain ? prev : next,
      );
      root.dataset.cauceExitX = String(Math.round(next.exit.x));
      root.dataset.cauceExitY = String(Math.round(next.exit.y));
      root.dataset.cauceExitRatio = next.exit.xRatio.toFixed(4);
      root.style.setProperty("--cauce-exit-x", `${next.exit.x}px`);
      root.style.setProperty("--cauce-exit-y", `${next.exit.y}px`);
      onExitRef.current?.(next.exit);
    };
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };

    measure();
    const ro = new ResizeObserver(schedule);
    ro.observe(root);
    document.fonts?.ready.then(schedule);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  // Animate once the paths exist. Re-runs only if reduced-motion flips.
  const ready = geo !== null;
  useLayoutEffect(() => {
    const root = svg.current?.closest<HTMLElement>("[data-hero]");
    if (!ready || !root || reduced) return;
    const m = main.current;
    const t = tail.current;
    const p = pulse.current;
    if (!m || !t || !p) return;

    const ctx = gsap.context(() => {
      // Intro: the river draws itself, then a slow pulse of light travels it in a loop.
      gsap.set([m, t], { strokeDashoffset: 1 });
      gsap.set(p, { autoAlpha: 0, strokeDashoffset: 0.07 });
      gsap.to(m, { strokeDashoffset: 0, duration: INTRO_SECONDS, ease: "power2.inOut" });
      gsap
        .timeline({ delay: INTRO_SECONDS + 0.4, repeat: -1, repeatDelay: 2.2 })
        .set(p, { strokeDashoffset: 0.07, autoAlpha: 0 })
        .to(p, { autoAlpha: 0.9, duration: 0.8, ease: "sine.out" }, 0)
        .to(p, { strokeDashoffset: -1, duration: PULSE_SECONDS, ease: "sine.inOut" }, 0)
        .to(p, { autoAlpha: 0, duration: 0.9, ease: "sine.in" }, PULSE_SECONDS - 0.9);

      // Scroll: the tail keeps flowing down so the next section can pick it up.
      gsap.to(t, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom 45%", scrub: 0.6 },
      });
    }, root);

    return () => ctx.revert();
  }, [ready, reduced]);

  const hidden = reduced ? 0 : 1;

  return (
    <svg
      ref={svg}
      aria-hidden="true"
      focusable="false"
      viewBox={geo ? `0 0 ${geo.w} ${geo.h}` : "0 0 1 1"}
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
    >
      {geo && (
        <g fill="none" strokeLinejoin="round">
          <path
            ref={main}
            d={geo.dMain}
            pathLength={1}
            className="stroke-gold"
            strokeWidth={2}
            strokeDasharray="1 2"
            style={{ strokeDashoffset: hidden }}
          />
          <path
            ref={tail}
            d={geo.dTail}
            pathLength={1}
            className="stroke-gold"
            strokeWidth={2}
            strokeDasharray="1 2"
            style={{ strokeDashoffset: hidden }}
          />
          {!reduced && (
            <path
              ref={pulse}
              d={geo.dMain}
              pathLength={1}
              className="stroke-ivory"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeDasharray="0.07 2"
              style={{ strokeDashoffset: 0.07, opacity: 0, filter: "drop-shadow(0 0 6px var(--gold))" }}
            />
          )}
        </g>
      )}
    </svg>
  );
}
