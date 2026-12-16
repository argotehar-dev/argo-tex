"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "@/components/site/icons";
import { AURA_LIVE_URL, AURA_METRICS } from "@/components/studio/data";

gsap.registerPlugin(ScrollTrigger);

const PAGE_W = 1200; // the mock site is designed at this width, then scaled to fit
const PAGE_H = 2600;

// Hero photo of the published demo (Unsplash, hot-linked as the demo itself does).
const AURA_HERO = "https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?auto=format&fit=crop&w=1800&q=80";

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

  // The pinned phone stage lifts away as it unpins; this section rises into the space it leaves.
  return (
    <section
      id="demos"
      ref={root}
      className="relative isolate overflow-x-clip px-6 pb-28 pt-12 motion-safe:-mt-[24svh] sm:px-12 sm:pb-40 sm:pt-16 motion-safe:lg:-mt-[28svh]"
    >
      <div className="mx-auto max-w-[1300px]">
        <div data-head className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
          <h2 className="text-[clamp(2.2rem,5.4vw,5rem)] font-medium leading-[0.98] tracking-[-0.035em]">
            Míralo funcionando en{" "}
            <span className="accent-serif text-[1.12em] leading-[0.9]">Aura Dental Studio.</span>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-[#f3eee4]/65 lg:justify-self-end">
            Una clínica de odontología integral en El Poblado, Medellín. Web editorial, agente en WhatsApp y agenda
            conectada: el mismo sistema que armamos para tu consultorio.
            <span className="mt-3 block text-sm text-[#e4cfa6]">
              Demo ficticia: Aura Dental Studio, la Dra. Valeria Mendoza y sus datos no existen.
            </span>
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
              <div className="mx-auto flex w-full min-w-0 max-w-sm items-center justify-center truncate rounded-full bg-[#f3eee4]/[0.07] px-4 py-1.5 font-[family-name:var(--font-mono)] text-[0.7rem] text-[#f3eee4]/55">
                {AURA_LIVE_URL.replace("https://", "")}
              </div>
              <a
                href={AURA_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir la demo de Aura Dental Studio en una pestaña nueva"
                className="flex h-7 shrink-0 items-center gap-1 rounded-full bg-[#c9a66b] px-3 text-[0.68rem] font-semibold text-[#14110c] transition-colors hover:bg-[#e4cfa6]"
              >
                <span className="hidden sm:inline">Abrir</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div ref={viewport} className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/10]">
              <div ref={mover} className="absolute left-0 top-0 w-full will-change-transform">
                <div ref={scaler} style={{ width: PAGE_W, transformOrigin: "0 0" }}>
                  <AuraSite />
                </div>
              </div>

              {/* The whole preview opens the live site */}
              <a
                href={AURA_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Explorar web"
                className="group absolute inset-0 flex flex-wrap content-end items-center justify-start gap-2 p-3 sm:p-5"
              >
                <span className="flex items-center gap-2 rounded-full bg-[#c9a66b] px-4 py-2.5 text-xs font-semibold text-[#14110c] shadow-xl transition-colors group-hover:bg-[#e4cfa6]">
                  Explorar web
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
                <span className="rounded-full bg-[#14110c]/85 px-3 py-2 text-xs font-medium text-[#f3eee4]">
                  Demo ficticia
                </span>
              </a>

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
            href={AURA_LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Probar"
            className="group inline-flex items-center justify-between gap-6 rounded-full bg-[#c9a66b] py-2 pl-8 pr-2 text-[#14110c] transition-shadow duration-500 hover:shadow-[0_0_50px_8px_rgba(201,166,107,0.35)]"
          >
            <span className="text-base font-semibold">
              Ver demo en vivo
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
/*  The mock site: a faithful, CSS-built replica of the final Aura demo        */
/* -------------------------------------------------------------------------- */

const AURA_BLUE = "#1d4ed8";
const AURA_CELESTE = "#93c5fd";

function AuraSite() {
  const serif = "font-[family-name:var(--font-serif)]";
  return (
    <div className="bg-[#0b1120] text-white" style={{ height: PAGE_H }}>
      {/* hero */}
      <div className="relative overflow-hidden" style={{ height: 800 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={AURA_HERO}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(11,17,32,.95) 0%, rgba(11,17,32,.84) 32%, rgba(11,17,32,.34) 58%, rgba(11,17,32,.08) 76%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[220px]"
          style={{ background: "linear-gradient(0deg, #0b1120 0%, rgba(11,17,32,0) 100%)" }}
        />

        {/* nav pill */}
        <header className="absolute inset-x-0 top-0 flex justify-center px-10 pt-10">
          <div className="flex h-[72px] w-full max-w-[1044px] items-center justify-between rounded-full border-[1.5px] border-white/40 bg-[#0b1120]/55 pl-6 pr-3 text-[17px] whitespace-nowrap backdrop-blur-xl">
            <div className="flex items-center gap-3 text-[20px] font-semibold">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/demos/aura-logo.png" alt="" className="h-10 w-10 rounded-full bg-white object-cover" />
              Aura Dental Studio
            </div>
            <nav className="ml-8 flex gap-6 font-medium">
              <span>Tecnología</span>
              <span>Resultados</span>
              <span>Servicios</span>
              <span>La doctora</span>
              <span>Preguntas</span>
            </nav>
            <span className="ml-auto mr-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 font-medium">
              Ig
            </span>
            <span className="rounded-full px-5 py-3 font-medium text-white" style={{ background: AURA_BLUE }}>
              Agenda tu cita
            </span>
          </div>
        </header>

        {/* headline */}
        <div className="relative px-24 pt-[210px]" style={{ maxWidth: 780 }}>
          <h3 className="text-[76px] font-bold leading-[1.08] tracking-[-0.03em]">
            Diseña tu sonrisa{" "}
            <span className="aura-rotate italic" aria-hidden="true" style={{ color: AURA_CELESTE }}>
              <span className={serif} style={{ animationDelay: "0s" }}>sin salir</span>
              <span className={serif} style={{ animationDelay: "-5.6s" }}>sin moverte</span>
              <span className={serif} style={{ animationDelay: "-2.8s" }}>sin alejarte</span>
            </span>
            <br />
            de El Poblado.
          </h3>
          <p className="mt-8 max-w-[560px] text-[22px] font-medium leading-[1.55] text-white/80">
            Diagnóstico digital, equipo propio y un trato cercano para cuidar tu sonrisa aquí mismo en El Poblado,
            Medellín.
          </p>
          <div className="mt-10 flex">
            <span
              className="inline-flex items-center gap-5 rounded-full py-2 pl-8 pr-2 text-[22px] font-medium"
              style={{ background: AURA_BLUE }}
            >
              Agenda por WhatsApp
              <span
                className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[28px]"
                style={{ color: AURA_BLUE }}
              >
                →
              </span>
            </span>
          </div>
          <div className="mt-14 flex max-w-[400px] items-center gap-4 rounded-[18px] bg-white/95 py-3 pl-3 pr-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/demos/aura-valoracion.jpg" alt="" className="h-[52px] w-[52px] rounded-[14px] object-cover" />
            <div className="text-[#0b1120]">
              <p className="text-[16px] font-bold leading-tight">Valoración digital</p>
              <p className="text-[15px] leading-tight text-[#475569]">en El Poblado</p>
            </div>
          </div>
        </div>

        {/* doctor badge */}
        <div className="absolute bottom-[68px] right-14 flex items-center gap-4 rounded-full border border-white/60 bg-white/90 py-2.5 pl-2.5 pr-5 text-[#0b1120] shadow-[0_14px_34px_rgba(0,0,0,0.3)] backdrop-blur-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/demos/aura-doctora.jpg" alt="" className="h-[60px] w-[60px] rounded-full object-cover object-top" />
          <div>
            <p className="text-[17px] font-bold leading-tight">Dra. Valeria Mendoza</p>
            <p className="text-[13px] font-semibold leading-tight" style={{ color: AURA_BLUE }}>
              Odontología Integral
            </p>
            <span
              className="mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[13px] font-semibold"
              style={{ color: AURA_BLUE, background: "rgba(29,78,216,.1)" }}
            >
              <MapPin className="h-3.5 w-3.5" /> El Poblado, Medellín
            </span>
          </div>
          <span
            className="ml-1 flex h-11 w-11 items-center justify-center rounded-full text-[20px] text-white"
            style={{ background: AURA_BLUE }}
          >
            →
          </span>
        </div>
      </div>

      {/* technology */}
      <div
        className="px-24 py-24"
        style={{ height: 440, background: "linear-gradient(165deg,#0B1120 0%,#111c3a 55%,#0B1120 100%)" }}
      >
        <p className="text-[18px] uppercase tracking-[0.3em]" style={{ color: AURA_CELESTE }}>
          Aura Dental Studio · El Poblado
        </p>
        <h3 className={`${serif} mt-6 text-[76px] leading-none`}>
          Tecnología que cuida <span className="italic" style={{ color: AURA_CELESTE }}>tu sonrisa</span>
        </h3>
        <div className="mt-14 grid grid-cols-4 gap-6 text-[19px] text-white/65">
          {[
            ["01", "Diagnóstico digital 3D"],
            ["02", "Protocolos sin dolor"],
            ["03", "Resultados naturales"],
            ["04", "Equipos propios"],
          ].map(([n, t]) => (
            <div key={n} className="border-t border-white/20 pt-5">
              <p className="text-[15px] tracking-[0.2em]" style={{ color: AURA_CELESTE }}>{n}</p>
              <p className="mt-3 text-[26px] font-semibold leading-tight text-white">{t}</p>
            </div>
          ))}
        </div>
      </div>

      {/* services */}
      <div className="bg-[#f4f6fb] px-24 py-24 text-[#0b1120]" style={{ height: 700 }}>
        <p className="text-[18px] uppercase tracking-[0.3em]" style={{ color: AURA_BLUE }}>Tratamientos</p>
        <h3 className={`${serif} mt-6 text-[76px] leading-none`}>Cuidado con criterio.</h3>
        <div className="mt-14 grid grid-cols-4 gap-6">
          {[
            ["Odontología General", "Cuidado preventivo diario para mantener tus dientes y encías sanos."],
            ["Diseño de Sonrisa", "Armonizamos forma, color y proporción con estética natural."],
            ["Rehabilitación e Implantes", "Recuperamos piezas dentales con precisión y comodidad total."],
            ["Ortodoncia Invisible", "Alineamos tu sonrisa y mordida sin brackets metálicos visibles."],
          ].map(([t, d]) => (
            <div
              key={t}
              className="flex h-[360px] flex-col justify-between rounded-[28px] bg-white p-9 shadow-[0_20px_50px_-30px_rgba(11,17,32,0.4)]"
            >
              <span className="h-1.5 w-16 rounded-full" style={{ background: AURA_BLUE }} />
              <div>
                <p className="text-[28px] font-semibold leading-tight">{t}</p>
                <p className="mt-4 text-[19px] leading-snug text-[#0b1120]/60">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* doctor */}
      <div className="grid grid-cols-[380px_1fr] items-center gap-20 px-24" style={{ height: 520 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/demos/aura-doctora.jpg" alt="" className="h-[400px] w-[380px] rounded-[28px] object-cover object-top" />
        <div>
          <h3 className={`${serif} text-[64px] leading-[1.05]`}>
            Conoce a la <span className="italic" style={{ color: AURA_CELESTE }}>Dra. Valeria Mendoza</span> en El
            Poblado
          </h3>
          <p className="mt-8 max-w-[600px] text-[22px] leading-relaxed text-white/65">
            Cada paso se explica antes de hacerlo, a tu ritmo, para que el miedo al odontólogo no decida por ti.
          </p>
          <span
            className="mt-8 inline-flex rounded-full px-9 py-4 text-[20px] font-semibold text-white"
            style={{ background: AURA_BLUE }}
          >
            Agenda tu cita
          </span>
        </div>
      </div>

      {/* footer */}
      <div className="border-t border-white/10 px-24 py-14 text-[21px] text-white/55" style={{ height: 140 }}>
        <p className={`${serif} text-[40px] text-white`}>Aura Dental Studio</p>
        <p className="mt-2">Odontología Integral · El Poblado, Medellín</p>
      </div>
    </div>
  );
}
