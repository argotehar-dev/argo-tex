import { CauceLine } from "./CauceLine";
import {
  HERO_HEADLINE,
  HERO_LABEL,
  HERO_SUBTITLE,
} from "./content";
import { HeroCtas } from "./HeroCtas";
import { HeroMotion } from "./HeroMotion";
import { HeroNav } from "./HeroNav";

// Runs before first paint: hides the headline only when motion is allowed, so the
// server HTML stays visible (LCP, no JS, reduced motion) and nothing flashes.
const MOTION_GATE = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-hero-motion","")`;

/**
 * Hero (server component). h1, subtítulo y CTAs salen en el HTML del servidor;
 * la animación es mejora progresiva en HeroMotion y CauceLine (cliente).
 */
export function Hero() {
  return (
    <section
      id="top"
      data-hero
      aria-label="Cauce Estudio"
      className="relative isolate flex min-h-[100svh] flex-col overflow-x-clip text-ivory"
    >
      <script dangerouslySetInnerHTML={{ __html: MOTION_GATE }} />

      {/* Atmósfera: resplandor dorado y grano, ambos con tokens. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <div
          className="absolute -right-[20vmin] top-[8%] h-[110vmin] w-[110vmin] rounded-full"
          style={{ background: "radial-gradient(closest-side, var(--gold-glow), transparent 72%)" }}
        />
      </div>
      <div aria-hidden="true" className="hero-grain pointer-events-none absolute inset-0 -z-10" />

      <CauceLine />

      <HeroNav />

      <div className="relative z-10 mx-auto flex w-full max-w-[1300px] flex-1 flex-col justify-center px-6 pb-24 pt-14 sm:px-12 sm:pb-28">
        <p
          data-hero-fade
          data-hero-label
          className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.2em] text-gold"
        >
          {HERO_LABEL}
        </p>

        <h1
          data-hero-h1
          className="mt-6 text-[clamp(2.9rem,14vw,12rem)] font-medium leading-[0.98] tracking-[-0.035em] text-ivory sm:mt-8"
        >
          {HERO_HEADLINE.map((line, i) => (
            <span key={i} data-hero-line className={`mask-line${i > 0 ? " sm:pl-[9vw]" : ""}`}>
              <span>
                {line.map((seg, j) =>
                  seg.accent ? (
                    <span key={j} className="accent-serif text-[1.12em] leading-[0.9] tracking-[-0.02em]">
                      {seg.text}
                    </span>
                  ) : (
                    <span key={j}>{seg.text}</span>
                  ),
                )}
              </span>
              {i < HERO_HEADLINE.length - 1 ? " " : null}
            </span>
          ))}
        </h1>

        <p
          data-hero-fade
          data-hero-sub
          className="mt-8 max-w-[46rem] text-[1.0625rem] leading-[1.6] text-ivory-muted sm:mt-12 sm:text-[1.25rem]"
        >
          {HERO_SUBTITLE}
        </p>

        <div data-hero-fade className="mt-9 sm:mt-11">
          <HeroCtas />
        </div>
      </div>

      {/* Indicador de scroll discreto. */}
      <div
        aria-hidden="true"
        data-hero-fade
        className="pointer-events-none absolute bottom-7 right-6 z-10 flex items-center gap-3 sm:right-12"
      >
        <span className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-ivory-subtle">
          Desliza
        </span>
        <span className="relative block h-10 w-px overflow-hidden bg-line">
          <span className="scroll-cue-dot absolute inset-0 block bg-gold" />
        </span>
      </div>

      <HeroMotion />
    </section>
  );
}
