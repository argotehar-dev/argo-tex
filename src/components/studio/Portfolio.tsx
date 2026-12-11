"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "@/components/site/icons";
import { whatsappLink } from "@/components/site/whatsapp";
import { AURA_LIVE_URL, AURA_METRICS } from "@/components/studio/data";

gsap.registerPlugin(ScrollTrigger);

const PAGE_W = 1200; // the mock site is designed at this width, then scaled to fit
const PAGE_H = 2380;

const LIVE_HREF =
  AURA_LIVE_URL || whatsappLink("Hola, quiero ver la demo en vivo de Aura Dental Studio.");
const LIVE_IS_EXTERNAL_DEMO = AURA_LIVE_URL !== "";

/** Scene 3. Aura Dental Studio: the site scrolls inside the frame as the page scrolls. */
export function Portfolio() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const mover = useRef<HTMLDivElement>(null);
  const scaler = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const vp = viewport.current;
    const mv = mover.current;
    const sc = scaler.current;
    if (!el || !vp || !mv || !sc) return;

    // Fit the 1200px-wide mock site to whatever width the frame has.
    const fit = () => {
      const s = vp.clientWidth / PAGE_W;
      sc.style.transform = `scale(${s})`;
      sc.style.height = `${PAGE_H}px`;
      sc.dataset.scale = String(s);
    };
    fit();
    const ro = new ResizeObserver(() => {
      fit();
      ScrollTrigger.refresh();
    });
    ro.observe(vp);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);

      gsap.from(q("[data-head] > *"), {
        autoAlpha: 0,
        y: 36,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: q("[data-head]")[0], start: "top 82%", once: true },
      });

      // The frame rises out of a tilt as it enters.
      gsap.fromTo(
        frame.current,
        { rotateX: 16, scale: 0.9, y: 80, transformPerspective: 1600, transformOrigin: "50% 0%" },
        {
          rotateX: 0,
          scale: 1,
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: frame.current, start: "top 95%", end: "top 35%", scrub: 0.6 },
        },
      );

      // The site inside the frame scrolls as the visitor scrolls the page.
      gsap.fromTo(
        mv,
        { y: 0 },
        {
          y: () => -Math.max(0, PAGE_H * Number(sc.dataset.scale || 1) - vp.clientHeight),
          ease: "none",
          scrollTrigger: {
            trigger: frame.current,
            start: "top 45%",
            end: "bottom 30%",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        },
      );

      // Metrics count up once.
      gsap.utils.toArray<HTMLElement>(q("[data-count]")).forEach((node) => {
        const target = Number(node.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            node.textContent = String(Math.round(obj.v));
          },
          scrollTrigger: { trigger: node, start: "top 88%", once: true },
        });
      });
      gsap.from(q("[data-metric]"), {
        autoAlpha: 0,
        y: 30,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: q("[data-metric]")[0], start: "top 90%", once: true },
      });
    });

    return () => {
      ro.disconnect();
      mm.revert();
    };
  }, []);

  return (
    <section id="demos" ref={root} className="relative isolate px-6 py-28 sm:px-12 sm:py-40">
      <div className="mx-auto max-w-[1300px]">
        <div data-head className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
          <h2 className="text-[clamp(2.2rem,5.4vw,5rem)] font-medium leading-[0.98] tracking-[-0.035em]">
            Míralo funcionando en{" "}
            <span className="accent-serif text-[1.12em] leading-[0.9]">Aura Dental Studio.</span>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-[#f3eee4]/65 lg:justify-self-end">
            Una clínica de odontología integral en El Poblado, Medellín. Web editorial, agente en WhatsApp y agenda
            conectada: el mismo sistema que armamos para tu consultorio.
          </p>
        </div>

        {/* Browser frame */}
        <div className="mt-14 [perspective:1600px] sm:mt-20">
          <div
            ref={frame}
            className="overflow-hidden rounded-[1.25rem] border border-[#f3eee4]/15 bg-[#0b1120] shadow-[0_70px_140px_-40px_rgba(0,0,0,0.95)] sm:rounded-[1.75rem]"
          >
            <div className="flex items-center gap-3 border-b border-[#f3eee4]/10 bg-[#14110c] px-4 py-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f3eee4]/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#f3eee4]/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#f3eee4]/20" />
              </div>
              <div className="mx-auto flex w-full max-w-sm items-center justify-center rounded-full bg-[#f3eee4]/[0.07] px-4 py-1.5 font-[family-name:var(--font-mono)] text-[0.7rem] text-[#f3eee4]/55">
                auradental.studio
              </div>
              <div className="w-10" aria-hidden="true" />
            </div>

            <div ref={viewport} className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/10]">
              <div ref={mover} className="absolute left-0 top-0 w-full will-change-transform">
                <div ref={scaler} style={{ width: PAGE_W, transformOrigin: "0 0" }}>
                  <AuraSite />
                </div>
              </div>

              {/* Floating WhatsApp button, fixed inside the viewport like on the real site */}
              <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-2 sm:bottom-5 sm:right-5">
                <span className="hidden rounded-full bg-white px-4 py-2 text-xs font-medium text-[#0b1120] shadow-xl sm:block">
                  Escríbenos, respondemos en segundos
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-xl">
                  <WhatsAppIcon className="h-9 w-9" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics + live link */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-[#f3eee4]/10 bg-[#f3eee4]/10 sm:grid-cols-3">
              {AURA_METRICS.map((m) => (
                <div key={m.label} data-metric className="bg-[#0d0c0a] p-6 sm:p-8">
                  <dt className="sr-only">{m.label}</dt>
                  <dd>
                    <p className="text-[clamp(2.6rem,5vw,4.2rem)] font-medium leading-none tracking-[-0.04em] text-[#f3eee4]">
                      <span data-count={m.value}>{m.value}</span>
                      <span className="accent-serif ml-0.5 text-[0.7em]">{m.suffix}</span>
                    </p>
                    <p className="mt-4 text-sm leading-snug text-[#f3eee4]/55">{m.label}</p>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-[#f3eee4]/40">
              Cifras del flujo configurado en la demo. Las métricas de conversión de tu clínica las medimos juntos desde
              la primera semana.
            </p>
          </div>

          <a
            href={LIVE_HREF}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Probar"
            className="group inline-flex items-center justify-between gap-6 rounded-full bg-[#c9a66b] py-2 pl-8 pr-2 text-[#14110c] transition-shadow duration-500 hover:shadow-[0_0_50px_8px_rgba(201,166,107,0.35)]"
          >
            <span className="text-base font-semibold">
              {LIVE_IS_EXTERNAL_DEMO ? "Probar Aura Dental Studio en vivo" : "Pedir acceso a la demo en vivo"}
            </span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#14110c] text-[#e4cfa6] transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  The mock site (illustrative, built in CSS: no patient photos)             */
/* -------------------------------------------------------------------------- */

function AuraSite() {
  const serif = "font-[family-name:var(--font-serif)]";
  return (
    <div className="bg-[#0b1120] text-white" style={{ height: PAGE_H }}>
      {/* hero */}
      <div className="relative overflow-hidden" style={{ height: 860 }}>
        <div
          aria-hidden="true"
          className="absolute -right-40 -top-40 h-[900px] w-[900px] rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(59,130,246,0.55), rgba(29,78,216,0.12) 60%, transparent 75%)" }}
        />
        <svg aria-hidden="true" viewBox="0 0 600 600" className="absolute right-10 top-24 h-[640px] w-[640px] opacity-80">
          <circle cx="300" cy="300" r="260" fill="none" stroke="#93c5fd" strokeOpacity="0.25" />
          <circle cx="300" cy="300" r="190" fill="none" stroke="#93c5fd" strokeOpacity="0.35" />
          <path d="M150 300c40 120 260 120 300 0" fill="none" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" />
          <circle cx="300" cy="220" r="8" fill="#93c5fd" />
        </svg>

        <header className="relative flex items-center justify-between px-24 pt-14 text-[22px]">
          <span className={`${serif} text-[40px]`}>Aura</span>
          <nav className="flex gap-12 text-white/70">
            <span>Tratamientos</span>
            <span>Clínica</span>
            <span>Resultados</span>
            <span>Contacto</span>
          </nav>
          <span className="rounded-full bg-white px-8 py-3 font-semibold text-[#0b1120]">Agendar</span>
        </header>

        <div className="relative px-24 pt-40">
          <p className="text-[20px] uppercase tracking-[0.3em] text-[#93c5fd]">Odontología integral · El Poblado</p>
          <h3 className={`${serif} mt-8 max-w-[760px] text-[128px] leading-[0.92]`}>
            Una sonrisa que <span className="italic text-[#93c5fd]">se siente tuya.</span>
          </h3>
          <div className="mt-14 flex items-center gap-6 text-[24px]">
            <span className="rounded-full bg-[#1d4ed8] px-12 py-5 font-semibold">Agendar valoración</span>
            <span className="text-white/70">Ver tratamientos →</span>
          </div>
        </div>
      </div>

      {/* treatments */}
      <div className="bg-[#f4f6fb] px-24 py-28 text-[#0b1120]" style={{ height: 760 }}>
        <p className="text-[20px] uppercase tracking-[0.3em] text-[#1d4ed8]">Tratamientos</p>
        <h3 className={`${serif} mt-6 text-[84px] leading-none`}>Cuidado con criterio.</h3>
        <div className="mt-16 grid grid-cols-4 gap-6">
          {[
            ["Diseño de sonrisa", "Planificado en digital antes de tocar un diente."],
            ["Ortodoncia", "Alineación con seguimiento y controles claros."],
            ["Limpieza profesional", "Prevención que se siente cómoda."],
            ["Valoración integral", "Un plan honesto, sin presión."],
          ].map(([t, d]) => (
            <div key={t} className="flex h-[360px] flex-col justify-between rounded-[28px] bg-white p-9 shadow-[0_20px_50px_-30px_rgba(11,17,32,0.4)]">
              <span className="h-1.5 w-16 rounded-full bg-[#1d4ed8]" />
              <div>
                <p className="text-[30px] font-semibold leading-tight">{t}</p>
                <p className="mt-4 text-[20px] leading-snug text-[#0b1120]/60">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* agenda */}
      <div className="grid grid-cols-2 items-center gap-20 px-24" style={{ height: 520 }}>
        <div>
          <h3 className={`${serif} text-[80px] leading-[0.98]`}>
            Tu cita, en <span className="italic text-[#93c5fd]">30 segundos.</span>
          </h3>
          <p className="mt-8 text-[24px] leading-relaxed text-white/65">
            Escríbenos por WhatsApp. Elige tu horario y recibe la confirmación al instante.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-[22px]">
          <div className="max-w-[420px] self-end rounded-[24px] bg-[#005c4b] px-7 py-5">Quiero una valoración esta semana</div>
          <div className="max-w-[460px] rounded-[24px] bg-[#1f2c34] px-7 py-5">Mañana 10:00 a. m. o 3:30 p. m. ¿Cuál prefieres?</div>
          <div className="max-w-[420px] self-end rounded-[24px] bg-[#005c4b] px-7 py-5">10:00 a. m.</div>
        </div>
      </div>

      {/* footer */}
      <div className="border-t border-white/10 px-24 py-20 text-[22px] text-white/55" style={{ height: 240 }}>
        <p className={`${serif} text-[44px] text-white`}>Aura Dental Studio</p>
        <p className="mt-4">El Poblado, Medellín · Lunes a sábado</p>
      </div>
    </div>
  );
}
