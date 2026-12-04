"use client";

import { motion, useReducedMotion, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { HeroLiveCard } from "@/components/site/HeroLiveCard";
import { useLenis } from "@/components/site/SmoothScroll";
import { useScrollEdgeProgress } from "@/components/site/useScrollEdgeProgress";
import { WHATSAPP_LINK } from "@/components/site/whatsapp";

// 0 right as the stage's top reaches the viewport top (start of pin), 1 once
// the stage has scrolled through its own extra height (end of pin) — same
// shape as PlatformTitleSequence's manual-pin progress, so the two stages
// hand off to each other with no dead scroll distance between them.
function computeStageProgress(top: number, _bottom: number, height: number, vh: number) {
  const scrollable = height - vh;
  if (scrollable <= 0) return top <= 0 ? 1 : 0;
  return -top / scrollable;
}

// Set this to a real file (e.g. "/videos/hero.mp4") to play a video on top of the
// aurora background. Left empty, only the canvas aurora renders.
const HERO_VIDEO_SRC = "/videos/hero.mp4";

type Blob = {
  color: string;
  baseX: number;
  baseY: number;
  rx: number;
  ry: number;
  speed: number;
  phase: number;
};

// Four soft, oscillating light ribbons in Argo-tex's palette, blended with
// "screen" so they cross and brighten like an aurora. Pure canvas 2D, no deps.
const BLOBS: Blob[] = [
  { color: "61,61,255", baseX: 0.3, baseY: 0.35, rx: 0.55, ry: 0.4, speed: 0.08, phase: 0 },
  { color: "99,102,255", baseX: 0.7, baseY: 0.55, rx: 0.5, ry: 0.45, speed: 0.065, phase: 2.1 },
  { color: "40,32,150", baseX: 0.5, baseY: 0.78, rx: 0.6, ry: 0.35, speed: 0.075, phase: 4.2 },
  { color: "180,192,255", baseX: 0.65, baseY: 0.22, rx: 0.35, ry: 0.3, speed: 0.09, phase: 1.3 },
];

function drawAurora(ctx: CanvasRenderingContext2D, w: number, h: number, time: number) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "screen";

  for (const b of BLOBS) {
    const angle = time * b.speed + b.phase;
    const x = (b.baseX + Math.sin(angle) * 0.18) * w;
    const y = (b.baseY + Math.cos(angle * 0.8) * 0.15) * h;
    const rx = b.rx * w * (0.85 + 0.15 * Math.sin(angle * 1.3));
    const ry = b.ry * h * (0.85 + 0.15 * Math.cos(angle * 1.1));
    const r = Math.max(rx, ry);

    const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, `rgba(${b.color}, 0.55)`);
    gradient.addColorStop(1, `rgba(${b.color}, 0)`);

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx / r, ry / r);
    ctx.translate(-x, -y);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.globalCompositeOperation = "source-over";
}

/**
 * Self-contained aurora background: canvas-only, no external files or
 * services. Pauses while the hero is out of view or the tab is hidden, draws
 * one static frame under prefers-reduced-motion, and does nothing (leaving
 * the dark base + CSS glow visible) if 2D canvas isn't available.
 */
function HeroAurora({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.1,
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return; // No canvas support: dark base + CSS glow stay as the fallback.

    let raf = 0;
    let destroyed = false;
    let tabVisible = document.visibilityState === "visible";

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const isMobile = rect.width < 640;
      // Render at a fraction of the display size — the CSS blur hides the
      // softer resolution and it keeps mobile GPUs comfortable.
      const scale = isMobile ? 0.35 : 0.6;
      canvas.width = Math.max(1, Math.floor(rect.width * scale));
      canvas.height = Math.max(1, Math.floor(rect.height * scale));
    }

    function renderStaticFrame() {
      if (!canvas || !ctx) return;
      drawAurora(ctx, canvas.width, canvas.height, 0);
    }

    function loop(t: number) {
      if (destroyed || !canvas || !ctx) return;
      drawAurora(ctx, canvas.width, canvas.height, t / 1000);
      if (inView && tabVisible && !prefersReducedMotion) {
        raf = requestAnimationFrame(loop);
      }
    }

    function handleVisibilityChange() {
      tabVisible = document.visibilityState === "visible";
      if (tabVisible && inView && !prefersReducedMotion && !raf) {
        raf = requestAnimationFrame(loop);
      }
    }

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (prefersReducedMotion) {
      renderStaticFrame();
    } else if (inView && tabVisible) {
      raf = requestAnimationFrame(loop);
    } else {
      renderStaticFrame();
    }

    return () => {
      destroyed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [inView, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      style={{ filter: "blur(40px)" }}
    />
  );
}

// Width of the handoff window as a fraction of the stage's own pin progress
// (0..1): the first DISSOLVE_START stays fully readable, everything after
// disperses into Plataforma.
const DISSOLVE_START = 0.15;
const DISSOLVE_END = 0.92;

/**
 * prefers-reduced-motion fallback: the original single-viewport Hero, no
 * pin and no scroll-scrubbed dissolve — just a static, fully readable block.
 */
function StaticHero({ onSeeHowItWorks }: { onSeeHowItWorks: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-transparent px-6 py-28 text-center sm:px-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3d3dff]/8 mix-blend-screen"
        style={{ filter: "blur(140px)" }}
      />

      <div aria-hidden="true" className="absolute inset-0 opacity-[0.12]">
        <HeroAurora sectionRef={sectionRef} />
      </div>

      {HERO_VIDEO_SRC && (
        <video
          aria-hidden="true"
          src={HERO_VIDEO_SRC}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-screen opacity-75"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 48% at 50% 30%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.35) 55%, transparent 85%)",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-8 sm:gap-10">
        <h1 className="flex flex-col items-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
          <span className="font-[family-name:var(--font-instrument-serif)] text-[30px] leading-[1.15] text-white sm:text-4xl lg:text-[48px]">
            Aunque estés con un paciente,
          </span>
          <span className="bg-gradient-to-b from-white via-white to-[#b4c0ff] bg-clip-text text-transparent font-[family-name:var(--font-serif)] italic text-6xl font-normal leading-[0.95] tracking-tight sm:text-8xl lg:text-[136px]">
            tu negocio responde
          </span>
        </h1>

        <p className="max-w-xl text-lg leading-[1.65] text-white/70 sm:text-[20px]">
          Creamos tu página web y un agente de WhatsApp que responde preguntas
          y agenda citas en tu calendario, también fuera de horario.
        </p>

        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Agendar"
            className="group flex items-center gap-4 rounded-full bg-white pl-6 pr-2 py-2 transition-shadow duration-300 hover:shadow-[0_0_28px_6px_rgba(99,102,255,0.35),0_0_14px_rgba(255,255,255,0.4)]"
          >
            <span className="text-lg font-medium text-[#0a0400]">Agenda tu demo gratis</span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3d3dff] transition-colors duration-200 group-hover:bg-[#6366ff]">
              <ArrowRight className="h-5 w-5 text-white" />
            </span>
          </a>

          <a
            href="#sistema"
            onClick={onSeeHowItWorks}
            className="group flex items-center gap-2 rounded-lg px-4 py-2 text-white/70 backdrop-blur-sm transition-colors hover:bg-white/5 hover:text-white"
          >
            Ver cómo funciona
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

        <p className="font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-wide text-white/55">
          Te respondemos con una propuesta a medida en menos de 48 horas
        </p>

        <HeroLiveCard reducedMotion />
      </div>
    </section>
  );
}

export function HeroTunnel() {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLElement>(null);
  const lenis = useLenis();

  const stageProgress = useScrollEdgeProgress(stageRef, computeStageProgress);

  // Manual "pin" (translateY counteracting scroll) instead of `position:
  // sticky`, which doesn't survive the `overflow-hidden` ScrollStage would
  // otherwise put on an ancestor. Pins the whole Hero for the stage's full
  // extra scroll height, exactly like PlatformTitleSequence right after it.
  const pinTransform = useTransform(stageProgress, (p) => {
    const el = stageRef.current;
    if (!el) return "translateY(0px)";
    const scrollable = Math.max(el.getBoundingClientRect().height - window.innerHeight, 0);
    return `translateY(${p * scrollable}px)`;
  });

  const dissolve = useTransform(stageProgress, [DISSOLVE_START, DISSOLVE_END], [0, 1]);
  const textScale = useTransform(dissolve, [0, 1], [1, 0.78]);
  const textY = useTransform(dissolve, [0, 1], [0, -60]);
  const textBlur = useTransform(dissolve, (d) => `blur(${d * 2}px)`);
  const textOpacity = useTransform(dissolve, [0, 0.55, 1], [1, 0.6, 0]);
  const beamRotate = useTransform(stageProgress, [0, 1], [0, 48]);
  const beamScale = useTransform(stageProgress, [0, 1], [1, 2.4]);
  const beamFade = useTransform(stageProgress, [0, DISSOLVE_START, 1], [0.16, 0.16, 0]);

  function handleSeeHowItWorks(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const target = document.getElementById("sistema");
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -100 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    }
  }

  if (prefersReducedMotion) {
    return <StaticHero onSeeHowItWorks={handleSeeHowItWorks} />;
  }

  return (
    <section ref={stageRef} className="relative h-[190vh]">
      <motion.div
        style={{ transform: pinTransform, willChange: "transform" }}
        className="absolute inset-x-0 top-0 isolate flex h-[100dvh] flex-col items-center justify-center overflow-hidden bg-transparent px-6 text-center sm:px-12"
      >
        <motion.div
          aria-hidden="true"
          style={{ rotate: beamRotate, scale: beamScale, opacity: beamFade }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3d3dff]/10 mix-blend-screen"
        >
          <div className="h-full w-full" style={{ filter: "blur(140px)" }} />
        </motion.div>

        {/* Aurora canvas fades with the same beam curve — otherwise it stays
            fully opaque through the whole dissolve and the "gap" after it is
            really just this layer, still solid, hiding Plataforma. */}
        <motion.div aria-hidden="true" style={{ opacity: beamFade }} className="absolute inset-0">
          <HeroAurora sectionRef={stageRef} />
        </motion.div>

        {HERO_VIDEO_SRC && (
          <>
            <motion.video
              aria-hidden="true"
              src={HERO_VIDEO_SRC}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="pointer-events-none absolute inset-x-0 h-[calc(100%+280px)] w-full object-cover mix-blend-screen opacity-75"
              style={{ top: -140, rotate: beamRotate, scale: beamScale, opacity: beamFade }}
            />
            {/* Fades the video's hard top/bottom edges into the black base so
                only the glowing beam reads, never a cropped rectangle. */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: beamFade }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black"
            />
          </>
        )}

        {/* Soft darkening behind the text only, to keep contrast without
            flattening the aurora's movement at the edges. Fades with the text. */}
        <motion.div
          aria-hidden="true"
          style={{
            opacity: textOpacity,
            background:
              "radial-gradient(ellipse 62% 48% at 50% 30%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.35) 55%, transparent 85%)",
          }}
          className="pointer-events-none absolute inset-0"
        />

        <motion.div
          style={{ scale: textScale, y: textY, filter: textBlur, opacity: textOpacity }}
          className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-8 sm:gap-10"
        >
        <h1 className="flex flex-col items-center drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-[family-name:var(--font-instrument-serif)] text-[30px] leading-[1.15] text-white sm:text-4xl lg:text-[48px]"
          >
            Aunque estés con un paciente,
          </motion.span>
          <motion.span
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-gradient-to-b from-white via-white to-[#b4c0ff] bg-clip-text text-transparent font-[family-name:var(--font-serif)] italic text-6xl font-normal leading-[0.95] tracking-tight sm:text-8xl lg:text-[136px]"
          >
            tu negocio responde
          </motion.span>
        </h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="max-w-xl text-lg leading-[1.65] text-white sm:text-[20px]"
        >
          Creamos tu página web y un agente de WhatsApp que responde preguntas
          y agenda citas en tu calendario, también fuera de horario.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col items-center gap-6 sm:flex-row"
        >
          <motion.a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.2 }}
            data-cursor="Agendar"
            className="group flex items-center gap-4 rounded-full bg-white pl-6 pr-2 py-2 transition-shadow duration-300 hover:shadow-[0_0_28px_6px_rgba(99,102,255,0.35),0_0_14px_rgba(255,255,255,0.4)]"
          >
            <span className="text-lg font-medium text-[#0a0400]">
              Agenda tu demo gratis
            </span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3d3dff] transition-colors duration-200 group-hover:bg-[#6366ff]">
              <ArrowRight className="h-5 w-5 text-white" />
            </span>
          </motion.a>

          <a
            href="#sistema"
            onClick={handleSeeHowItWorks}
            className="group flex items-center gap-2 rounded-lg px-4 py-2 text-white/70 backdrop-blur-sm transition-colors hover:bg-white/5 hover:text-white"
          >
            Ver cómo funciona
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </motion.div>

        <p className="font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-wide text-white/55">
          Te respondemos con una propuesta a medida en menos de 48 horas
        </p>
      </motion.div>

      <HeroLiveCard morph={dissolve} />
      </motion.div>
    </section>
  );
}
