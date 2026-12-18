"use client";

import { ArrowRight } from "lucide-react";
import { useLenis } from "@/components/site/SmoothScroll";
import { WHATSAPP_LINK } from "@/components/site/whatsapp";
import { HERO_CTA_PRIMARY, HERO_CTA_SECONDARY } from "./content";

/** Dos CTAs. Cliente solo para el scroll suave con Lenis; el HTML sale del servidor. */
export function HeroCtas() {
  const lenis = useLenis();

  function goTo(e: React.MouseEvent<HTMLAnchorElement>) {
    const target = document.querySelector<HTMLElement>(HERO_CTA_PRIMARY.href);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.6 });
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div data-hero-cta-row className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
      <a
        data-hero-cta
        href={HERO_CTA_PRIMARY.href}
        onClick={goTo}
        data-cursor="Demos"
        className="group inline-flex min-h-14 items-center gap-4 rounded-full bg-ivory py-1.5 pl-7 pr-1.5 text-ink transition-shadow duration-500 hover:shadow-[0_0_44px_6px_var(--gold-glow)]"
      >
        <span className="text-base font-semibold">{HERO_CTA_PRIMARY.label}</span>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-gold-soft transition-transform duration-500 group-hover:translate-x-0.5">
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </span>
      </a>
      <a
        data-hero-cta
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-14 items-center rounded-full border border-ivory/25 px-7 text-base font-semibold text-ivory transition-colors duration-300 hover:border-gold hover:text-gold-soft"
      >
        {HERO_CTA_SECONDARY.label}
      </a>
    </div>
  );
}
