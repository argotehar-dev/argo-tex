"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { GoogleCalendarIcon, WebIcon, WhatsAppIcon } from "@/components/site/icons";
import { useLenis } from "@/components/site/SmoothScroll";
import { GmailIcon } from "@/components/studio/icons";

gsap.registerPlugin(ScrollTrigger);

type Token = { text: string; accent?: boolean };

// Words are split by hand (not SplitText) so the h1 stays one readable string
// for screen readers and search engines.
const HEADLINE: Token[] = [
  { text: "Tu" },
  { text: "clínica" },
  { text: "merece" },
  { text: "una" },
  { text: "web" },
  { text: "de lujo", accent: true },
  { text: "y" },
  { text: "un" },
  { text: "WhatsApp" },
  { text: "que" },
  { text: "agende" },
  { text: "solo.", accent: true },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);

      // Entrance: words rise out of their masks, then the supporting layers settle in.
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .from(q("[data-word] > span"), { yPercent: 115, rotate: 2.5, duration: 1.15, stagger: 0.055 }, 0.1)
        .from(q("[data-fade]"), { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.1 }, 0.7)
        .from(q("[data-chip]"), { autoAlpha: 0, y: 60, scale: 0.92, duration: 1.1, stagger: 0.14 }, 0.9)
        .from(q("[data-arc]"), { autoAlpha: 0, scale: 0.86, duration: 1.8, stagger: 0.12, ease: "power3.out" }, 0);

      // Depth: every plane scrolls at its own rate; chips sit in front of the headline.
      gsap.utils.toArray<HTMLElement>(q("[data-depth]")).forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth ?? "0");
        gsap.to(layer, {
          yPercent: depth * -60,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
      });

      // The copy leaves slightly slower than the page, handing off to the phone scene.
      gsap.to(q("[data-copy]"), {
        y: -70,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: el, start: "35% top", end: "bottom top", scrub: true },
      });

      // Pointer parallax: back plane and front chips drift in opposite directions.
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (fine) {
        const back = q("[data-pointer='back']");
        const front = q("[data-pointer='front']");
        const bx = gsap.quickTo(back, "x", { duration: 1.2, ease: "power3.out" });
        const by = gsap.quickTo(back, "y", { duration: 1.2, ease: "power3.out" });
        const fx = gsap.quickTo(front, "x", { duration: 0.9, ease: "power3.out" });
        const fy = gsap.quickTo(front, "y", { duration: 0.9, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          bx(nx * 26);
          by(ny * 18);
          fx(nx * -34);
          fy(ny * -24);
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      }
    });

    return () => mm.revert();
  }, []);

  function goTo(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.6 });
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      id="top"
      ref={root}
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden px-6 pb-16 pt-32 sm:px-12"
    >
      {/* Plane 0: atmosphere and concentric arcs, the slowest layer. */}
      <div aria-hidden="true" data-depth="0.05" className="pointer-events-none absolute inset-0 -z-10">
        <div data-pointer="back" className="absolute inset-0">
          <div
            className="absolute left-1/2 top-[44%] h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(closest-side, rgba(201,166,107,0.20), rgba(201,166,107,0.05) 55%, transparent 75%)",
            }}
          />
          {[78, 112, 150].map((size, i) => (
            <div
              key={size}
              data-arc
              className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c9a66b]/[0.16]"
              style={{ width: `${size}vmin`, height: `${size}vmin`, opacity: 1 - i * 0.22 }}
            />
          ))}
        </div>
      </div>

      {/* Plane 1: the copy. */}
      <div data-copy className="relative z-10 mx-auto w-full max-w-[1300px]">
        <h1 className="max-w-[17ch] text-[clamp(2.6rem,7.4vw,7rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[#f3eee4] [text-wrap:balance] sm:max-w-[15ch]">
          {HEADLINE.map((t, i) => (
            <span key={i}>
              <span data-word className="mask-word">
                <span
                  className={
                    t.accent
                      ? "accent-serif text-[1.12em] leading-[0.9] tracking-[-0.02em]"
                      : undefined
                  }
                >
                  {t.text}
                </span>
              </span>{" "}
            </span>
          ))}
        </h1>

        <p
          data-fade
          className="mt-8 max-w-xl text-[1.0625rem] leading-[1.65] text-[#f3eee4]/70 sm:mt-10 sm:text-lg"
        >
          Una web editorial que inspira confianza, un agente de IA en WhatsApp que responde en segundos, la cita
          bloqueada en Google Calendar y recordatorios automáticos por Gmail y WhatsApp. Un solo sistema, listo en 14 días.
        </p>

        <div data-fade className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <a
            href="#cierre"
            onClick={(e) => goTo(e, "cierre")}
            data-cursor="Agendar"
            className="group inline-flex items-center gap-4 rounded-full bg-[#f3eee4] py-2 pl-7 pr-2 text-[#14110c] transition-shadow duration-500 hover:shadow-[0_0_44px_6px_rgba(201,166,107,0.35)]"
          >
            <span className="text-base font-semibold">Agenda tu diagnóstico</span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#14110c] text-[#e4cfa6] transition-transform duration-500 group-hover:translate-x-0.5">
              <ArrowRight className="h-5 w-5" />
            </span>
          </a>
          <a
            href="#como-funciona"
            onClick={(e) => goTo(e, "como-funciona")}
            className="group inline-flex items-center gap-2 py-2 text-[#f3eee4]/70 transition-colors hover:text-[#f3eee4]"
          >
            Mira cómo funciona
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        <ul
          data-fade
          aria-label="Qué incluye el sistema"
          className="mt-14 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-4 border-t border-[#f3eee4]/10 pt-6 sm:mt-16 sm:grid-cols-4"
        >
          {[
            { label: "Web editorial", icon: <WebIcon className="h-5 w-5" /> },
            { label: "Agente IA en WhatsApp", icon: <WhatsAppIcon className="h-5 w-5" /> },
            { label: "Google Calendar", icon: <GoogleCalendarIcon className="h-5 w-5" /> },
            { label: "Recordatorios Gmail y WhatsApp", icon: <GmailIcon className="h-5 w-5" /> },
          ].map((item) => (
            <li key={item.label} className="flex items-start gap-3 text-[0.8125rem] leading-snug text-[#f3eee4]/60">
              <span className="mt-0.5 shrink-0">{item.icon}</span>
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Plane 2: foreground chips, in front of the type and faster than it. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
        <div data-depth="0.35" className="absolute right-[7%] top-[24%]">
          <div data-pointer="front">
            <div data-chip>
              <Chip
                icon={<WhatsAppIcon className="h-7 w-7" />}
                title="Paciente nuevo"
                text="Hola, ¿tienen cupo mañana para una valoración?"
                meta="11:47 p. m."
              />
            </div>
          </div>
        </div>
        <div data-depth="0.6" className="absolute right-[15%] top-[47%]">
          <div data-pointer="front">
            <div data-chip>
              <Chip
                icon={<GoogleCalendarIcon className="h-7 w-7" />}
                title="Cita bloqueada"
                text="Valoración · mañana 10:00 a. m."
                meta="Google Calendar"
              />
            </div>
          </div>
        </div>
        <div data-depth="0.22" className="absolute right-[5%] top-[67%]">
          <div data-pointer="front">
            <div data-chip>
              <Chip
                icon={<GmailIcon className="h-7 w-7" />}
                title="Recordatorio enviado"
                text="Te esperamos mañana a las 10:00 a. m."
                meta="Gmail y WhatsApp"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Chip({
  icon,
  title,
  text,
  meta,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  meta: string;
}) {
  return (
    <div className="w-[17.5rem] rounded-2xl border border-[#f3eee4]/12 bg-[#12100d]/80 p-4 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.8)] backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <span className="shrink-0">{icon}</span>
        <div className="min-w-0">
          <p className="text-[0.8125rem] font-semibold text-[#f3eee4]">{title}</p>
          <p className="text-[0.6875rem] text-[#f3eee4]/45">{meta}</p>
        </div>
      </div>
      <p className="mt-3 text-[0.8125rem] leading-snug text-[#f3eee4]/75">{text}</p>
    </div>
  );
}
