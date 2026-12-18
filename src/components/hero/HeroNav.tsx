"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "@/components/site/SmoothScroll";
import { WHATSAPP_LINK } from "@/components/site/whatsapp";
import { NAV_LINKS } from "./content";

/** Barra mínima del hero: marca, enlaces y contacto. Menú compacto bajo lg. */
export function HeroNav() {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

  function goTo(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    setOpen(false);
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return; // sección aún sin construir: se deja el comportamiento nativo
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (wrapper.current && !wrapper.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const linkClass =
    "inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-medium text-ivory-muted transition-colors hover:text-ivory";

  return (
    <header className="relative z-30 mx-auto w-full max-w-[1300px] px-6 pt-5 sm:px-12 sm:pt-7">
      <div ref={wrapper} className="relative">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => goTo(e, "#top")}
            className="inline-flex min-h-11 items-center gap-2.5 text-[1.0625rem] font-semibold tracking-tight text-ivory"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-gold shadow-[0_0_12px_2px_var(--gold-glow)]"
            />
            Cauce Estudio
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => goTo(e, l.href)} className={linkClass}>
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center rounded-full bg-gold px-6 text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-gold-soft lg:inline-flex"
          >
            Contacto
          </a>

          <button
            ref={toggle}
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="hero-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ivory transition-colors hover:border-gold lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>

        {open && (
          <div
            id="hero-menu"
            className="absolute left-0 right-0 top-full z-40 mt-3 rounded-3xl border border-line bg-surface p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] lg:hidden"
          >
            <nav aria-label="Principal" className="flex flex-col">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => goTo(e, l.href)}
                  className="flex min-h-12 items-center rounded-2xl px-4 text-base font-medium text-ivory hover:bg-ivory/5"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-12 items-center justify-center rounded-2xl bg-gold px-4 text-base font-semibold text-ink hover:bg-gold-soft"
            >
              Contacto
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
