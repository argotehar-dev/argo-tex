"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { Globe } from "lucide-react";
import { GoogleCalendarIcon, WhatsAppIcon } from "@/components/site/icons";
import { PILLARS } from "@/components/studio/data";
import { GmailIcon } from "@/components/studio/icons";

gsap.registerPlugin(ScrollTrigger);

const ICONS = [
  <Globe key="web" className="h-7 w-7 text-[#e4cfa6]" strokeWidth={1.5} />,
  <WhatsAppIcon key="wa" className="h-7 w-7" />,
  <GoogleCalendarIcon key="cal" className="h-7 w-7" />,
  <GmailIcon key="mail" className="h-7 w-7" />,
];

// Where each node sits, as fractions of the wrapper: rows are equal quarters.
const NODE_Y = [0.125, 0.375, 0.625, 0.875];
const NODE_X_DESKTOP = [0.22, 0.78, 0.22, 0.78];
const NODE_X_MOBILE = [0.1, 0.1, 0.1, 0.1];

function buildPath(w: number, h: number, desktop: boolean) {
  const xs = (desktop ? NODE_X_DESKTOP : NODE_X_MOBILE).map((f) => f * w);
  const ys = NODE_Y.map((f) => f * h);
  const bulge = desktop ? 0 : w * 0.085; // mobile: gentle S so the line still curves
  let d = `M ${xs[0]} 0 C ${xs[0]} ${ys[0] * 0.55}, ${xs[0]} ${ys[0] * 0.45}, ${xs[0]} ${ys[0]}`;
  for (let i = 0; i < 3; i++) {
    const [x1, y1, x2, y2] = [xs[i], ys[i], xs[i + 1], ys[i + 1]];
    const mid = (y1 + y2) / 2;
    d += desktop
      ? ` C ${x1} ${mid}, ${x2} ${mid}, ${x2} ${y2}`
      : ` C ${x1 + bulge} ${y1 + (y2 - y1) * 0.3}, ${x2 + bulge} ${y2 - (y2 - y1) * 0.3}, ${x2} ${y2}`;
  }
  // Tail below the 4th node: it exists only to dissolve into the background.
  d += ` C ${xs[3]} ${(ys[3] + h) / 2}, ${xs[3]} ${(ys[3] + h) / 2}, ${xs[3]} ${h}`;
  return d;
}

/** Scene 4. Four pillars joined by one curve that draws itself as you scroll. */
export function Ecosystem() {
  const root = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const base = useRef<SVGPathElement>(null);
  const draw = useRef<SVGPathElement>(null);
  const fadeDraw = useRef<SVGLinearGradientElement>(null);
  const fadeBase = useRef<SVGLinearGradientElement>(null);

  useEffect(() => {
    const el = root.current;
    const w = wrap.current;
    const s = svg.current;
    const baseP = base.current;
    const drawP = draw.current;
    const gDraw = fadeDraw.current;
    const gBase = fadeBase.current;
    if (!el || !w || !s || !baseP || !drawP || !gDraw || !gBase) return;

    const mm = gsap.matchMedia();
    mm.add(
      { desktop: "(min-width: 1024px)", motion: "(prefers-reduced-motion: no-preference)" },
      (ctx) => {
        const { desktop, motion } = ctx.conditions as { desktop: boolean; motion: boolean };
        const q = gsap.utils.selector(el);
        const nodes = q("[data-node]");
        const cards = q("[data-card]");

        let len = 0;
        const fracs: number[] = [];

        const layout = () => {
          const width = w.clientWidth;
          const height = w.clientHeight;
          s.setAttribute("viewBox", `0 0 ${width} ${height}`);
          const d = buildPath(width, height, desktop);
          baseP.setAttribute("d", d);
          drawP.setAttribute("d", d);
          len = drawP.getTotalLength();
          drawP.style.strokeDasharray = `${len}`;

          // The stroke fades in from the top and, past the 4th node, down to fully
          // transparent, so it never ends on a hard edge against the next section.
          [gDraw, gBase].forEach((g) => {
            g.setAttribute("y1", "0");
            g.setAttribute("y2", `${height}`);
          });

          // Where along the path each node sits (nearest sampled point).
          const xs = desktop ? NODE_X_DESKTOP : NODE_X_MOBILE;
          NODE_Y.forEach((fy, i) => {
            let best = 0;
            let bestDist = Infinity;
            for (let k = 0; k <= 400; k++) {
              const pt = drawP.getPointAtLength((len * k) / 400);
              const dist = Math.hypot(pt.x - xs[i] * width, pt.y - fy * height);
              if (dist < bestDist) {
                bestDist = dist;
                best = k / 400;
              }
            }
            fracs[i] = best;
          });
          nodes.forEach((n, i) => {
            (n as HTMLElement).style.left = `${xs[i] * 100}%`;
            (n as HTMLElement).style.top = `${NODE_Y[i] * 100}%`;
          });
        };

        layout();

        if (!motion) {
          drawP.style.strokeDashoffset = "0";
          return;
        }

        const active = [false, false, false, false];
        gsap.set(cards, { autoAlpha: 0.28, y: 26 });
        gsap.set(nodes, { scale: 0.82, opacity: 0.55 });

        const render = (p: number) => {
          drawP.style.strokeDashoffset = `${len * (1 - p)}`;
          fracs.forEach((f, i) => {
            const on = p >= f - 0.005;
            if (on === active[i]) return;
            active[i] = on;
            gsap.to(cards[i], { autoAlpha: on ? 1 : 0.28, y: on ? 0 : 26, duration: 0.6, ease: "power3.out", overwrite: true });
            gsap.to(nodes[i], { scale: on ? 1 : 0.82, opacity: on ? 1 : 0.55, duration: 0.5, ease: "back.out(2)", overwrite: true });
          });
        };

        render(0);
        ScrollTrigger.create({
          trigger: w,
          start: "top 62%",
          end: "bottom 70%",
          scrub: 0.5,
          invalidateOnRefresh: true,
          onRefreshInit: layout,
          onUpdate: (self) => render(self.progress),
        });

        gsap.from(q("[data-head] > *"), {
          autoAlpha: 0,
          y: 36,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: q("[data-head]")[0], start: "top 82%", once: true },
        });
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section id="ecosistema" ref={root} className="relative isolate px-6 py-28 sm:px-12 sm:py-40">
      <div className="mx-auto max-w-[1300px]">
        <div data-head className="max-w-3xl">
          <h2 className="text-[clamp(2.2rem,5.4vw,5rem)] font-medium leading-[0.98] tracking-[-0.035em]">
            Cuatro piezas.{" "}
            <span className="accent-serif text-[1.12em] leading-[0.9]">Un solo sistema.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#f3eee4]/65">
            Cada pieza entrega a la siguiente. Por eso el paciente nunca espera, y tu equipo nunca copia datos a mano.
          </p>
        </div>

        <div ref={wrap} className="relative mt-16 h-[1560px] sm:mt-24 lg:h-[1400px]">
          <svg
            ref={svg}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            fill="none"
          >
            <defs>
              {/* userSpaceOnUse so the fade follows the page, not each path's bounding box */}
              <linearGradient ref={fadeDraw} id="eco-fade-draw" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#c9a66b" stopOpacity="0" />
                <stop offset="0.08" stopColor="#c9a66b" stopOpacity="1" />
                <stop offset="0.875" stopColor="#c9a66b" stopOpacity="1" />
                <stop offset="1" stopColor="#c9a66b" stopOpacity="0" />
              </linearGradient>
              <linearGradient ref={fadeBase} id="eco-fade-base" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#f3eee4" stopOpacity="0" />
                <stop offset="0.08" stopColor="#f3eee4" stopOpacity="0.1" />
                <stop offset="0.875" stopColor="#f3eee4" stopOpacity="0.1" />
                <stop offset="1" stopColor="#f3eee4" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path ref={base} stroke="url(#eco-fade-base)" strokeWidth="1" />
            <path
              ref={draw}
              stroke="url(#eco-fade-draw)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ filter: "drop-shadow(0 0 8px rgba(201,166,107,0.55))" }}
            />
          </svg>

          {PILLARS.map((p, i) => (
            <div key={p.key}>
              <span
                data-node
                className="absolute z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#c9a66b]/60 bg-[#14110c] shadow-[0_0_0_8px_rgba(8,8,8,0.9)]"
                style={{ left: `${NODE_X_DESKTOP[i] * 100}%`, top: `${NODE_Y[i] * 100}%` }}
              >
                {ICONS[i]}
              </span>

              <div
                data-card
                className={`absolute w-[calc(100%-5.25rem)] -translate-y-1/2 lg:w-[42%] ${
                  i % 2 === 0 ? "left-[5.25rem] lg:left-auto lg:right-[4%]" : "left-[5.25rem] lg:left-[4%]"
                }`}
                style={{ top: `${NODE_Y[i] * 100}%` }}
              >
                <p className="font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-[0.22em] text-[#c9a66b]">
                  {p.tag}
                </p>
                <h3 className="mt-3 text-[clamp(1.6rem,2.8vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.03em]">
                  {p.title}
                </h3>
                <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-[#f3eee4]/60">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
