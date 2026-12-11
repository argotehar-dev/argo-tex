"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CalendarCheck, Check, Headset, KeyRound, Rocket } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { whatsappLink } from "@/components/site/whatsapp";
import { GUARANTEES } from "@/components/studio/data";

gsap.registerPlugin(ScrollTrigger);

const GUARANTEE_ICONS = [KeyRound, Rocket, Headset];

// Call slots, in Colombia time (GMT-5).
const SLOTS = ["9:00 a. m.", "10:00 a. m.", "11:00 a. m.", "2:00 p. m.", "3:00 p. m.", "4:00 p. m."];

type Day = { iso: string; weekday: string; day: number; month: string; long: string };

function nextBusinessDays(count: number): Day[] {
  const out: Day[] = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);
  while (out.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    const dow = cursor.getDay();
    if (dow === 0 || dow === 6) continue;
    const weekday = cursor.toLocaleDateString("es-CO", { weekday: "short" }).replace(".", "");
    const month = cursor.toLocaleDateString("es-CO", { month: "short" }).replace(".", "");
    out.push({
      iso: cursor.toISOString().slice(0, 10),
      weekday,
      day: cursor.getDate(),
      month,
      long: cursor.toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" }),
    });
  }
  return out;
}

/** Scene 5. Guarantees, then the diagnostic-call picker. */
export function Closing() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(el);
      gsap.from(q("[data-head] > *"), {
        autoAlpha: 0, y: 36, duration: 1, ease: "power3.out", stagger: 0.12,
        scrollTrigger: { trigger: q("[data-head]")[0], start: "top 82%", once: true },
      });
      gsap.from(q("[data-guarantee]"), {
        autoAlpha: 0, y: 40, duration: 0.9, ease: "power3.out", stagger: 0.14,
        scrollTrigger: { trigger: q("[data-guarantee]")[0], start: "top 88%", once: true },
      });
      gsap.fromTo(
        q("[data-rule]"),
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: q("[data-picker]")[0], start: "top 90%", end: "top 55%", scrub: 0.6 } },
      );
      gsap.from(q("[data-picker]"), {
        autoAlpha: 0, y: 50, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: q("[data-picker]")[0], start: "top 88%", once: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="cierre" ref={root} className="relative isolate px-6 pb-28 pt-12 sm:px-12 sm:pb-40 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] -z-10 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(closest-side, rgba(201,166,107,0.13), transparent 72%)" }}
      />
      <div className="mx-auto max-w-[1300px]">
        <div data-head className="max-w-4xl">
          <h2 className="text-[clamp(2.2rem,5.6vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.035em]">
            Tuyo desde el primer día.{" "}
            <span className="accent-serif text-[1.12em] leading-[0.9]">Empecemos por un diagnóstico.</span>
          </h2>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-[#f3eee4]/10 bg-[#f3eee4]/10 sm:mt-20 lg:grid-cols-3">
          {GUARANTEES.map((g, i) => {
            const Icon = GUARANTEE_ICONS[i];
            return (
              <li key={g.key} data-guarantee className="bg-[#0d0c0a] p-7 sm:p-9">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a66b]/50 text-[#e4cfa6]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-8 text-2xl font-medium tracking-[-0.02em]">{g.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#f3eee4]/60">{g.body}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-sm text-[#f3eee4]/45">Sin contratos de permanencia.</p>

        <div className="relative mt-24 sm:mt-32">
          <div aria-hidden="true" data-rule className="absolute -top-8 left-0 h-px w-full origin-left bg-gradient-to-r from-[#c9a66b] via-[#c9a66b]/40 to-transparent" />
          <div data-picker className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h3 className="text-[clamp(1.8rem,3.4vw,3rem)] font-medium leading-[1.02] tracking-[-0.03em]">
                Elige el momento de tu{" "}
                <span className="accent-serif text-[1.1em] leading-[0.9]">llamada.</span>
              </h3>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-[#f3eee4]/60">
                Una llamada corta para entender tu clínica y mostrarte cómo quedarían tu web y tu agente de WhatsApp
                funcionando.
              </p>
            </div>
            <CallPicker />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

type Status = "idle" | "sending" | "sent" | "error";

function CallPicker() {
  const uid = useId();
  const [days, setDays] = useState<Day[]>([]);
  const [dayIso, setDayIso] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  // Dates depend on the visitor's clock, so they are computed after mount.
  useEffect(() => {
    const id = window.setTimeout(() => setDays(nextBusinessDays(5)), 0);
    return () => window.clearTimeout(id);
  }, []);

  const day = days.find((d) => d.iso === dayIso) ?? null;
  const summary = useMemo(
    () => (day && slot ? `${day.long} · ${slot} (hora de Colombia)` : null),
    [day, slot],
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!summary) return;
    setStatus("sending");
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: form.get("nombre"),
          negocio: form.get("negocio"),
          whatsapp: form.get("whatsapp"),
          objetivo: `Llamada de diagnóstico: ${summary}`,
        }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex min-h-[22rem] flex-col justify-center rounded-3xl border border-[#c9a66b]/40 bg-[#c9a66b]/[0.06] p-8 sm:p-12" role="status">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c9a66b] text-[#14110c]">
          <Check className="h-6 w-6" />
        </span>
        <p className="mt-6 text-3xl font-medium tracking-[-0.02em]">Tu llamada está reservada.</p>
        <p className="mt-3 text-[#f3eee4]/70">{summary}</p>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-[#f3eee4]/55">
          Te escribimos por WhatsApp para confirmar la hora y enviarte el enlace de la llamada.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-[#f3eee4]/12 bg-[#0d0c0a]/80 p-6 backdrop-blur-xl sm:p-10">
      {/* Day */}
      <fieldset>
        <legend className="mb-4 text-sm font-medium text-[#f3eee4]/80">1. Elige el día</legend>
        <div className="grid grid-cols-5 gap-2 sm:gap-3">
          {days.length === 0
            ? Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-[4.5rem] rounded-xl bg-[#f3eee4]/[0.04]" />)
            : days.map((d) => (
                <label key={d.iso} className="cursor-pointer" data-cursor="Elegir">
                  <input type="radio" name={`${uid}-day`} className="peer sr-only" checked={dayIso === d.iso} onChange={() => setDayIso(d.iso)} />
                  <span className="flex h-[4.5rem] flex-col items-center justify-center rounded-xl border border-[#f3eee4]/12 text-[#f3eee4]/70 transition-all duration-300 hover:border-[#c9a66b]/60 peer-checked:border-[#c9a66b] peer-checked:bg-[#c9a66b] peer-checked:text-[#14110c] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#c9a66b]">
                    <span className="text-[0.7rem] uppercase tracking-wider opacity-80">{d.weekday}</span>
                    <span className="text-2xl font-medium leading-none">{d.day}</span>
                    <span className="text-[0.65rem] uppercase opacity-70">{d.month}</span>
                  </span>
                </label>
              ))}
        </div>
      </fieldset>

      {/* Time */}
      <fieldset className="mt-8" disabled={!day}>
        <legend className="mb-4 text-sm font-medium text-[#f3eee4]/80">
          2. Elige la hora <span className="font-normal text-[#f3eee4]/40">(hora de Colombia, GMT-5)</span>
        </legend>
        <div className={`grid grid-cols-2 gap-2 transition-opacity duration-500 sm:grid-cols-3 sm:gap-3 ${day ? "opacity-100" : "opacity-35"}`}>
          {SLOTS.map((s) => (
            <label key={s} className={day ? "cursor-pointer" : "cursor-not-allowed"} data-cursor={day ? "Elegir" : undefined}>
              <input type="radio" name={`${uid}-slot`} className="peer sr-only" checked={slot === s} onChange={() => setSlot(s)} />
              <span className="flex h-12 items-center justify-center rounded-full border border-[#f3eee4]/12 text-sm text-[#f3eee4]/75 transition-all duration-300 hover:border-[#c9a66b]/60 peer-checked:border-[#c9a66b] peer-checked:bg-[#c9a66b] peer-checked:font-semibold peer-checked:text-[#14110c] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#c9a66b]">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Details */}
      <fieldset className={`mt-8 transition-opacity duration-500 ${summary ? "opacity-100" : "opacity-35"}`} disabled={!summary}>
        <legend className="mb-4 text-sm font-medium text-[#f3eee4]/80">3. Cómo te contactamos</legend>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { name: "nombre", label: "Tu nombre", type: "text", auto: "name" },
            { name: "negocio", label: "Nombre de la clínica", type: "text", auto: "organization" },
            { name: "whatsapp", label: "WhatsApp", type: "tel", auto: "tel" },
          ].map((f) => (
            <label key={f.name} className="block">
              <span className="mb-1 block text-xs text-[#f3eee4]/45">{f.label}</span>
              <input
                required
                name={f.name}
                type={f.type}
                autoComplete={f.auto}
                className="w-full border-0 border-b border-[#f3eee4]/25 bg-transparent py-2 text-[#f3eee4] outline-none transition-colors focus:border-[#c9a66b]"
              />
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-sm text-[#f3eee4]/60" aria-live="polite">
          <CalendarCheck className="h-4 w-4 shrink-0 text-[#c9a66b]" />
          {summary ?? "Elige día y hora para continuar"}
        </p>
        <button
          type="submit"
          disabled={!summary || status === "sending"}
          data-cursor="Reservar"
          className="rounded-full bg-[#f3eee4] px-8 py-4 text-sm font-semibold text-[#14110c] transition-all duration-300 hover:shadow-[0_0_40px_4px_rgba(201,166,107,0.35)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:shadow-none"
        >
          {status === "sending" ? "Reservando…" : "Reservar mi llamada"}
        </button>
      </div>

      {status === "error" && (
        <p className="mt-5 text-sm text-[#ff8a7a]" role="alert">
          No pudimos enviar la reserva.{" "}
          <a
            className="underline underline-offset-2"
            href={whatsappLink(`Hola, quiero reservar una llamada de diagnóstico: ${summary ?? ""}`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Escríbenos por WhatsApp
          </a>{" "}
          y la dejamos lista.
        </p>
      )}

      <p className="mt-6 text-xs leading-relaxed text-[#f3eee4]/40">
        Al reservar aceptas nuestra{" "}
        <Link href="/privacidad" className="underline underline-offset-2 hover:text-[#f3eee4]">
          Política de Privacidad y Tratamiento de Datos Personales
        </Link>
        .
      </p>
    </form>
  );
}
