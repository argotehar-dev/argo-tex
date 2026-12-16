"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Lock, SendHorizontal } from "lucide-react";
import { useEffect, useRef } from "react";
import { GoogleCalendarIcon, WhatsAppIcon } from "@/components/site/icons";
import { PHONE_STEPS } from "@/components/studio/data";
import { DoubleCheck, GmailIcon, LockIcon } from "@/components/studio/icons";

gsap.registerPlugin(ScrollTrigger);

const STEP_SPAN = 2; // timeline units per step; steps run 5 * 2 = 10
const HOLD = 0.7; // dwell on the final lock-screen notification before leaving
const EXIT = 1.3; // glide out: the stage eases into the page's own scroll

/**
 * Scene 2 (the protagonist). One pinned stage, one timeline scrubbed by the
 * wheel: the phone is the film, the left column is the chapter list.
 * Static CSS shows the final state, so reduced motion / no JS still reads.
 */
export function PhoneScene() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      const one = (s: string) => q(s)[0] as HTMLElement;
      const total = PHONE_STEPS.length * STEP_SPAN;
      const full = total + HOLD + EXIT; // whole pinned timeline, tail included
      const isMobile = window.matchMedia("(max-width: 1023px)").matches;
      // Scroll distance per timeline unit stays what it was, so the five steps keep
      // their pacing; the tail is extra distance on top of them.
      const perUnit = isMobile ? 0.44 : 0.52;

      // ---- Initial state (CSS default is the final state) -----------------
      const screens = { web: one("[data-screen='web']"), chat: one("[data-screen='chat']"), cal: one("[data-screen='cal']"), notif: one("[data-screen='notif']") };
      gsap.set(Object.values(screens), { autoAlpha: 0 });
      gsap.set(screens.web, { autoAlpha: 1 });
      const hidden = [
        "[data-msg]", "[data-typing]", "[data-quick]", "[data-timer]", "[data-event]",
        "[data-ghost-fade]", "[data-toast]", "[data-notif]", "[data-confirmed]", "[data-tap]",
      ];
      gsap.set(q(hidden.join(",")), { autoAlpha: 0 });
      gsap.set(q("[data-ghost]"), { autoAlpha: 1 });

      const items = q("[data-step-item]");
      const caps = q("[data-step-cap]");
      gsap.set(items, { opacity: 0.32 });
      gsap.set(items[0], { opacity: 1 });
      gsap.set(caps, { autoAlpha: 0 });
      gsap.set(caps[0], { autoAlpha: 1 });

      const timer = one("[data-timer-value]");
      const counter = { v: 0 };
      timer.textContent = "0.0 s"; // static markup keeps the final "5.0 s"

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * perUnit * full)}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Spine of the scene: progress rail + subtle phone turn across the whole span.
      tl.to(q("[data-rail]"), { scaleY: 1, ease: "none", duration: total }, 0);
      tl.fromTo(q("[data-phone]"), { rotateY: -8, rotateX: 3 }, { rotateY: 8, rotateX: -2, ease: "none", duration: total }, 0);
      tl.fromTo(q("[data-glow]"), { opacity: 0.35, scale: 0.9 }, { opacity: 0.9, scale: 1.15, ease: "none", duration: total }, 0);

      // ---- Step 1 · web (0 → 2) -------------------------------------------
      tl.to(q("[data-tap]"), { autoAlpha: 1, duration: 0.2 }, 0.25)
        .fromTo(q("[data-tap]"), { x: 70, y: 120 }, { x: 0, y: 0, duration: 0.75 }, 0.25)
        .to(q("[data-cta]"), { scale: 0.95, duration: 0.12 }, 1.05)
        .to(q("[data-tap]"), { scale: 0.7, duration: 0.12 }, 1.05)
        .to(q("[data-cta]"), { scale: 1, duration: 0.2 }, 1.17)
        .to(q("[data-tap]"), { autoAlpha: 0, scale: 1.6, duration: 0.25 }, 1.2)
        .to(screens.web, { autoAlpha: 0, scale: 1.05, duration: 0.25, ease: "power1.inOut" }, 1.7)
        .fromTo(screens.chat, { autoAlpha: 0, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: "power1.inOut" }, 1.75);

      // ---- Step 2 · patient writes (2 → 4) --------------------------------
      tl.fromTo(q("[data-msg='user1']"), { autoAlpha: 0, y: 16, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45 }, 2.3)
        .to(q("[data-ticks='1']"), { color: "#53bdeb", duration: 0.2 }, 3.4);

      // ---- Step 3 · agent answers in 5 seconds (4 → 6) --------------------
      tl.fromTo(q("[data-timer]"), { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: 0.25 }, 4.05)
        .fromTo(q("[data-typing]"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.2 }, 4.1)
        .to(
          counter,
          {
            v: 5,
            duration: 0.85,
            ease: "none",
            onUpdate: () => {
              timer.textContent = `${counter.v.toFixed(1)} s`;
            },
          },
          4.1,
        )
        .to(q("[data-typing]"), { autoAlpha: 0, height: 0, marginTop: 0, duration: 0.12 }, 4.97)
        .fromTo(q("[data-msg='agent1']"), { autoAlpha: 0, y: 16, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45 }, 5.0)
        .fromTo(q("[data-quick]"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.08 }, 5.4)
        .to(q("[data-quick='pick']"), { backgroundColor: "#00a884", color: "#06231d", scale: 1.04, duration: 0.15 }, 5.7)
        .fromTo(q("[data-msg='user2']"), { autoAlpha: 0, y: 14, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.35 }, 5.78);

      // ---- Step 4 · Google Calendar blocks the slot (6 → 8) ---------------
      tl.to(screens.chat, { autoAlpha: 0, x: -24, duration: 0.25, ease: "power1.inOut" }, 6.0)
        .fromTo(screens.cal, { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.3, ease: "power1.inOut" }, 6.05)
        .fromTo(q("[data-event]"), { autoAlpha: 0, y: -70, scale: 0.88 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: "back.out(1.5)" }, 6.5)
        .to(q("[data-ghost]"), { autoAlpha: 0, duration: 0.2 }, 6.55)
        .fromTo(q("[data-lock]"), { scale: 0, rotate: -40 }, { scale: 1, rotate: 0, duration: 0.35, ease: "back.out(2.4)" }, 7.0)
        .fromTo(q("[data-toast]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 7.25);

      // ---- Step 5 · reminders by Gmail and WhatsApp (8 → 10) --------------
      tl.to(screens.cal, { autoAlpha: 0, scale: 0.97, duration: 0.25, ease: "power1.inOut" }, 8.0)
        .fromTo(screens.notif, { autoAlpha: 0, scale: 1.04 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: "power1.inOut" }, 8.05)
        .fromTo(q("[data-notif='gmail']"), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 8.5)
        .fromTo(q("[data-notif='wa']"), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 8.95)
        .to(q("[data-reply]"), { backgroundColor: "#00a884", color: "#06231d", duration: 0.2 }, 9.35)
        .fromTo(q("[data-confirmed]"), { autoAlpha: 0, y: 16, scale: 0.92 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.4, ease: "back.out(1.6)" }, 9.5);

      // ---- Exit · hold on the reminder, then glide into the next scene -------
      // With power2.in over EXIT units, travelling half of the exit's scroll
      // distance ends at the page's own scroll speed, so the unpin has no jolt.
      tl.to(q("[data-stage]"), { y: () => (-window.innerHeight * perUnit * EXIT) / 2, opacity: 0.1, ease: "power2.in", duration: EXIT }, total + HOLD);

      // ---- Chapter list (desktop) + caption (mobile) ----------------------
      PHONE_STEPS.forEach((_, i) => {
        if (i > 0) {
          tl.to(items[i], { opacity: 1, x: 8, duration: 0.3 }, i * STEP_SPAN);
          tl.fromTo(caps[i], { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.3 }, i * STEP_SPAN + 0.05);
        }
        if (i < PHONE_STEPS.length - 1) {
          tl.to(items[i], { opacity: 0.32, x: 0, duration: 0.3 }, (i + 1) * STEP_SPAN - 0.1);
          tl.to(caps[i], { autoAlpha: 0, y: -12, duration: 0.25 }, (i + 1) * STEP_SPAN - 0.1);
        }
      });

      return () => {
        timer.textContent = "5.0 s";
      };
    });

    return () => mm.revert();
  }, []);

  // The wrapper keeps the pin-spacer in a plain block parent: inside the page's
  // flex column, ScrollTrigger's spacer padding collapses and the next scene
  // would slide up underneath the pinned one.
  return (
    <div>
    <section
      id="como-funciona"
      ref={root}
      className="relative isolate h-[100svh] min-h-[640px] overflow-hidden px-6 sm:px-12"
    >
      <div
        aria-hidden="true"
        data-glow
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full lg:left-[68%]"
        style={{ background: "radial-gradient(closest-side, rgba(201,166,107,0.22), transparent 72%)" }}
      />

      <div data-stage className="mx-auto grid h-full w-full max-w-[1300px] grid-rows-[auto_1fr_auto] gap-4 pb-6 pt-24 sm:pt-28 lg:grid-cols-12 lg:grid-rows-1 lg:items-center lg:gap-10 lg:pb-0 lg:pt-20">
        {/* Left: chapters */}
        <div className="lg:col-span-5">
          <h2 className="text-[clamp(1.7rem,3.8vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.03em]">
            Del primer clic a la{" "}
            <span className="accent-serif text-[1.1em] leading-[0.9]">cita confirmada.</span>
          </h2>
          <p className="mt-3 text-xs text-[#f3eee4]/60">Ejemplo con una clínica ficticia: Aura Dental Studio.</p>

          <div className="relative mt-7 hidden lg:block">
            <div aria-hidden="true" className="absolute bottom-1 left-0 top-1 w-px bg-[#f3eee4]/12" />
            <div
              aria-hidden="true"
              data-rail
              className="absolute bottom-1 left-0 top-1 w-px origin-top scale-y-0 bg-[#c9a66b]"
            />
            <ol className="flex flex-col gap-5 pl-7">
              {PHONE_STEPS.map((s, i) => (
                <li key={s.title} data-step-item>
                  <p className="text-lg font-medium tracking-tight text-[#f3eee4]">
                    <span className="mr-3 font-[family-name:var(--font-mono)] text-xs text-[#c9a66b]">{i + 1}</span>
                    {s.title}
                  </p>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-[#f3eee4]/60">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Right: the phone */}
        <div className="relative flex h-full min-h-0 items-center justify-center [perspective:1600px] lg:col-span-7 lg:py-20">
          <Phone />
        </div>

        {/* Mobile caption: the active step only */}
        <div className="relative h-[8.5rem] lg:hidden">
          {PHONE_STEPS.map((s, i) => (
            <div key={s.title} data-step-cap className="absolute inset-0">
              <p className="text-lg font-medium tracking-tight">
                <span className="mr-2 font-[family-name:var(--font-mono)] text-xs text-[#c9a66b]">{i + 1}/5</span>
                {s.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#f3eee4]/65">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Phone mockup                                                              */
/* -------------------------------------------------------------------------- */

function Phone() {
  return (
    <div
      data-phone
      className="relative aspect-[9/19] h-full max-h-[min(78svh,700px)] [container-type:inline-size] [transform-style:preserve-3d]"
    >
      <div className="absolute inset-0 rounded-[14cqw] bg-gradient-to-b from-[#3a362f] via-[#14120f] to-[#2a2620] p-[2.2cqw] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(243,238,228,0.1)]">
        <div className="relative h-full w-full overflow-hidden rounded-[12cqw] bg-black">
          {/* status bar + island, above every screen */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex h-[9cqw] items-center justify-between px-[7cqw] pt-[1.5cqw] text-[3.1cqw] font-semibold text-white mix-blend-difference">
            <span>11:47</span>
            <span className="absolute left-1/2 top-[2.4cqw] h-[5.2cqw] w-[26cqw] -translate-x-1/2 rounded-full bg-black" />
            <span className="tracking-widest">●●●</span>
          </div>

          <WebScreen />
          <ChatScreen />
          <CalendarScreen />
          <NotifScreen />
        </div>
      </div>
    </div>
  );
}

function WebScreen() {
  return (
    <div data-screen="web" className="phone-screen absolute inset-0 bg-[#0b1120] text-white">
      <div className="px-[5cqw] pt-[11cqw]">
        <div className="flex items-center gap-[2cqw] rounded-full bg-white/10 px-[3.5cqw] py-[2cqw] text-[3cqw] text-white/70">
          <Lock className="h-[3.2cqw] w-[3.2cqw]" />
          auradental.studio
        </div>
      </div>

      <div className="relative mt-[6cqw] px-[6cqw]">
        <div
          aria-hidden="true"
          className="absolute -right-[18cqw] -top-[10cqw] h-[70cqw] w-[70cqw] rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(59,130,246,0.55), transparent 72%)" }}
        />
        <p className="relative text-[2.9cqw] uppercase tracking-[0.22em] text-[#93c5fd]">El Poblado · Medellín</p>
        <h3 className="relative mt-[3cqw] font-[family-name:var(--font-serif)] text-[10.5cqw] leading-[0.95]">
          Una sonrisa que <span className="italic text-[#93c5fd]">se siente tuya.</span>
        </h3>
        <p className="relative mt-[4cqw] max-w-[62cqw] text-[3.4cqw] leading-snug text-white/65">
          Odontología integral con diseño de sonrisa, ortodoncia y limpieza profesional.
        </p>

        <div className="relative mt-[6cqw] w-fit">
          <button
            type="button"
            tabIndex={-1}
            data-cta
            className="relative flex items-center gap-[2.5cqw] rounded-full bg-white py-[2.2cqw] pl-[5cqw] pr-[2.2cqw] text-[3.6cqw] font-semibold text-[#0b1120]"
          >
            Agendar valoración
            <span className="flex h-[8cqw] w-[8cqw] items-center justify-center rounded-full bg-[#1d4ed8]">
              <WhatsAppIcon className="h-[5cqw] w-[5cqw]" />
            </span>
          </button>
          {/* finger */}
          <span
            aria-hidden="true"
            data-tap
            className="pointer-events-none absolute left-[62%] top-[40%] h-[11cqw] w-[11cqw] rounded-full border border-white/70 bg-white/25 backdrop-blur-sm"
          />
        </div>
      </div>

      <div className="mt-[9cqw] grid grid-cols-2 gap-[3cqw] px-[6cqw]">
        {["Diseño de sonrisa", "Ortodoncia"].map((t) => (
          <div key={t} className="rounded-[4cqw] border border-white/10 bg-white/[0.05] p-[4cqw]">
            <div className="mb-[8cqw] h-[1.6cqw] w-[8cqw] rounded-full bg-[#3b82f6]" />
            <p className="text-[3.3cqw] font-medium">{t}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChatScreen() {
  return (
    <div data-screen="chat" className="phone-screen absolute inset-0 flex flex-col bg-[#0b141a] text-[#e9edef]">
      {/* header */}
      <div className="flex items-center gap-[3cqw] bg-[#1f2c34] px-[4cqw] pb-[3cqw] pt-[11cqw]">
        <span className="flex h-[9cqw] w-[9cqw] items-center justify-center rounded-full bg-[#1d4ed8] text-[3.6cqw] font-semibold">A</span>
        <div className="min-w-0">
          <p className="truncate text-[3.7cqw] font-semibold">Aura Dental Studio</p>
          <p className="text-[2.8cqw] text-[#8696a0]">en línea</p>
        </div>
      </div>

      {/* response timer */}
      <div className="relative z-10 flex justify-center">
        <div
          data-timer
          className="absolute top-[3cqw] flex items-center gap-[1.8cqw] whitespace-nowrap rounded-full border border-[#c9a66b]/50 bg-[#14110c]/90 px-[3.4cqw] py-[1.6cqw] text-[3cqw] text-[#e4cfa6] shadow-lg backdrop-blur"
        >
          <span aria-hidden="true">⚡</span>
          Respuesta en
          <span data-timer-value className="inline-block min-w-[10cqw] whitespace-nowrap font-[family-name:var(--font-mono)] font-semibold tabular-nums">
            5.0 s
          </span>
        </div>
      </div>

      {/* messages */}
      <div className="flex flex-1 flex-col justify-end gap-[2.4cqw] px-[4cqw] pb-[3cqw] pt-[14cqw] text-[3.5cqw] leading-snug">
        <div className="self-center rounded-[2cqw] bg-[#1f2c34] px-[3cqw] py-[1cqw] text-[2.6cqw] text-[#8696a0]">Hoy</div>

        <div data-msg="user1" className="max-w-[78%] self-end rounded-[3cqw] rounded-tr-[0.8cqw] bg-[#005c4b] px-[3.2cqw] py-[2cqw]">
          Hola, quiero una valoración dental para esta semana 🙂
          <span className="mt-[0.5cqw] flex items-center justify-end gap-[1cqw] text-[2.5cqw] text-[#8fb9ae]">
            11:47 p. m.
            <span data-ticks="1" className="text-[#8fb9ae]">
              <DoubleCheck className="h-[2.6cqw] w-[3.8cqw]" />
            </span>
          </span>
        </div>

        <div data-typing className="flex w-fit items-center gap-[1.2cqw] self-start rounded-[3cqw] rounded-tl-[0.8cqw] bg-[#1f2c34] px-[3.4cqw] py-[3cqw]">
          {[0, 1, 2].map((d) => (
            <span key={d} className="h-[1.8cqw] w-[1.8cqw] animate-pulse rounded-full bg-[#8696a0]" style={{ animationDelay: `${d * 160}ms` }} />
          ))}
        </div>

        <div data-msg="agent1" className="max-w-[84%] self-start rounded-[3cqw] rounded-tl-[0.8cqw] bg-[#1f2c34] px-[3.2cqw] py-[2cqw]">
          ¡Hola! Soy el asistente de Aura Dental Studio. Mañana tengo cupo a las 10:00 a. m. o a las 3:30 p. m. ¿Cuál te queda mejor?
          <span className="mt-[0.5cqw] block text-right text-[2.5cqw] text-[#8696a0]">11:47 p. m.</span>
        </div>

        <div className="flex gap-[2cqw] self-start">
          <span data-quick="pick" className="rounded-full border border-[#00a884] px-[3.4cqw] py-[1.6cqw] text-[3.1cqw] text-[#00a884]">10:00 a. m.</span>
          <span data-quick className="rounded-full border border-[#00a884] px-[3.4cqw] py-[1.6cqw] text-[3.1cqw] text-[#00a884]">3:30 p. m.</span>
        </div>

        <div data-msg="user2" className="max-w-[78%] self-end rounded-[3cqw] rounded-tr-[0.8cqw] bg-[#005c4b] px-[3.2cqw] py-[2cqw]">
          10:00 a. m., por favor
          <span className="mt-[0.5cqw] flex items-center justify-end gap-[1cqw] text-[2.5cqw] text-[#8fb9ae]">
            11:47 p. m.
            <DoubleCheck className="h-[2.6cqw] w-[3.8cqw] text-[#53bdeb]" />
          </span>
        </div>
      </div>

      {/* composer */}
      <div className="flex items-center gap-[2cqw] bg-[#0b141a] px-[3cqw] pb-[4cqw] pt-[1cqw]">
        <div className="flex-1 rounded-full bg-[#1f2c34] px-[4cqw] py-[2.4cqw] text-[3.2cqw] text-[#8696a0]">Mensaje</div>
        <span className="flex h-[9cqw] w-[9cqw] items-center justify-center rounded-full bg-[#00a884]">
          <SendHorizontal className="h-[4cqw] w-[4cqw] text-[#06231d]" />
        </span>
      </div>
    </div>
  );
}

const HOURS = ["8 a. m.", "9 a. m.", "10 a. m.", "11 a. m.", "12 p. m.", "1 p. m."];

function CalendarScreen() {
  const ROW = 17; // cqw per hour
  return (
    <div data-screen="cal" className="phone-screen absolute inset-0 bg-white text-[#202124]">
      <div className="flex items-center gap-[3cqw] border-b border-[#e8eaed] px-[5cqw] pb-[3cqw] pt-[11cqw]">
        <GoogleCalendarIcon className="h-[8cqw] w-[8cqw]" />
        <div>
          <p className="text-[4.4cqw] font-medium leading-none">Mañana</p>
          <p className="mt-[1cqw] text-[2.8cqw] text-[#5f6368]">Agenda · Aura Dental Studio</p>
        </div>
      </div>

      <div className="relative px-[4cqw] pt-[2cqw]">
        {HOURS.map((h) => (
          <div key={h} className="flex items-start border-t border-[#e8eaed]" style={{ height: `${ROW}cqw` }}>
            <span className="w-[13cqw] -translate-y-[1.6cqw] bg-white pr-[1.5cqw] text-[2.6cqw] text-[#70757a]">{h}</span>
          </div>
        ))}

        {/* existing appointments */}
        <div className="absolute left-[17cqw] right-[4cqw] rounded-[1.6cqw] bg-[#e8f0fe] px-[2.4cqw] py-[1.4cqw] text-[3cqw] text-[#1967d2]" style={{ top: `${2 + 2}cqw`, height: `${ROW * 0.85}cqw` }}>
          Control ortodoncia
          <span className="block text-[2.5cqw] opacity-70">8:00 – 8:50</span>
        </div>
        <div className="absolute left-[17cqw] right-[4cqw] rounded-[1.6cqw] bg-[#e6f4ea] px-[2.4cqw] py-[1.4cqw] text-[3cqw] text-[#137333]" style={{ top: `${2 + ROW * 3.6}cqw`, height: `${ROW * 0.8}cqw` }}>
          Limpieza profesional
          <span className="block text-[2.5cqw] opacity-70">11:35 – 12:20</span>
        </div>

        {/* open slot, replaced by the new event */}
        <div
          data-ghost
          className="absolute left-[17cqw] right-[4cqw] flex items-center rounded-[1.8cqw] border border-dashed border-[#1a73e8]/60 px-[2.4cqw] text-[2.8cqw] text-[#1a73e8]"
          style={{ top: `${2 + ROW * 2}cqw`, height: `${ROW * 0.95}cqw` }}
        >
          10:00 · disponible
        </div>
        <div
          data-event
          className="absolute left-[17cqw] right-[4cqw] rounded-[1.8cqw] bg-[#1a73e8] px-[2.8cqw] py-[2cqw] text-white shadow-[0_10px_24px_-8px_rgba(26,115,232,0.65)]"
          style={{ top: `${2 + ROW * 2}cqw`, height: `${ROW * 0.95}cqw` }}
        >
          <p className="text-[3.5cqw] font-medium">Valoración · Laura M.</p>
          <p className="mt-[0.6cqw] text-[2.7cqw] opacity-85">10:00 – 10:55 · agendado por WhatsApp</p>
          <span
            data-lock
            className="absolute right-[2.4cqw] top-[2.4cqw] flex h-[7cqw] w-[7cqw] items-center justify-center rounded-full bg-white text-[#1a73e8]"
          >
            <LockIcon className="h-[4cqw] w-[4cqw]" />
          </span>
        </div>
      </div>

      <div
        data-toast
        className="absolute bottom-[6cqw] left-1/2 flex -translate-x-1/2 items-center gap-[2cqw] whitespace-nowrap rounded-full bg-[#202124] px-[4cqw] py-[2.4cqw] text-[3cqw] text-white shadow-xl"
      >
        <GoogleCalendarIcon className="h-[4.4cqw] w-[4.4cqw]" />
        Cupo bloqueado en Google Calendar
      </div>
    </div>
  );
}

function NotifScreen() {
  return (
    <div
      data-screen="notif"
      className="phone-screen absolute inset-0 text-white"
      style={{ background: "radial-gradient(120% 70% at 30% 0%, #3b3326 0%, #14110c 55%, #0a0907 100%)" }}
    >
      <div className="pt-[15cqw] text-center">
        <p className="text-[3.3cqw] tracking-wide text-white/70">Día de tu cita</p>
        <p className="mt-[1cqw] text-[17cqw] font-light leading-none tracking-tight">8:00</p>
      </div>

      <div className="mt-[9cqw] flex flex-col gap-[3cqw] px-[4.5cqw]">
        <div data-notif="gmail" className="rounded-[4.5cqw] bg-white/[0.12] p-[3.6cqw] backdrop-blur-xl">
          <div className="flex items-center gap-[2cqw] text-[2.8cqw] text-white/60">
            <GmailIcon className="h-[5cqw] w-[5cqw]" />
            GMAIL <span className="ml-auto">ahora</span>
          </div>
          <p className="mt-[2cqw] text-[3.5cqw] font-semibold">Recordatorio: tu valoración es hoy</p>
          <p className="mt-[0.8cqw] text-[3.1cqw] leading-snug text-white/75">
            Hoy a las 10:00 a. m. en Aura Dental Studio. Aquí tienes la dirección y cómo llegar.
          </p>
        </div>

        <div data-notif="wa" className="rounded-[4.5cqw] bg-white/[0.12] p-[3.6cqw] backdrop-blur-xl">
          <div className="flex items-center gap-[2cqw] text-[2.8cqw] text-white/60">
            <WhatsAppIcon className="h-[5cqw] w-[5cqw]" />
            WHATSAPP <span className="ml-auto">ahora</span>
          </div>
          <p className="mt-[2cqw] text-[3.5cqw] font-semibold">Aura Dental Studio</p>
          <p className="mt-[0.8cqw] text-[3.1cqw] leading-snug text-white/75">
            ¡Buen día, Laura! Te esperamos hoy a las 10:00 a. m. ¿Confirmas tu asistencia?
          </p>
          <span
            data-reply
            className="mt-[2.6cqw] inline-block rounded-full border border-[#00a884] px-[3.6cqw] py-[1.5cqw] text-[3cqw] text-[#00a884]"
          >
            Confirmo ✅
          </span>
        </div>
      </div>

      <div
        data-confirmed
        className="absolute bottom-[8cqw] left-1/2 flex -translate-x-1/2 items-center gap-[2cqw] whitespace-nowrap rounded-full bg-[#c9a66b] px-[5cqw] py-[2.6cqw] text-[3.4cqw] font-semibold text-[#14110c]"
      >
        <span aria-hidden="true">✓</span> Cita confirmada
      </div>
    </div>
  );
}
