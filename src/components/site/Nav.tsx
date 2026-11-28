"use client";

import { WHATSAPP_LINK } from "./whatsapp";

const LINKS = [
  { n: "01", label: "Resultados", href: "#resultados" },
  { n: "02", label: "Plataforma", href: "#plataforma" },
  { n: "03", label: "Soluciones", href: "#soluciones" },
  { n: "04", label: "Proceso", href: "#proceso" },
  { n: "05", label: "Preguntas", href: "#preguntas" },
  { n: "06", label: "Contacto", href: "#contacto" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#0E0E0E]/10 bg-[#F4F3EF]/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 sm:px-12">
        <a
          href="#top"
          className="font-[family-name:var(--font-display)] text-xl font-semibold uppercase tracking-tight text-[#0E0E0E]"
        >
          Argo-tex
        </a>
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {LINKS.map((link) => (
            <a
              key={link.n}
              href={link.href}
              className="group flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#0E0E0E]"
            >
              <span className="font-[family-name:var(--font-display)] text-xs tabular-nums text-[#8A897F]">
                {link.n}
              </span>
              <span className="relative">
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#0E0E0E] transition-all duration-300 group-hover:w-full" />
              </span>
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden border border-[#0E0E0E] px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-[#0E0E0E] transition-colors hover:bg-[#0E0E0E] hover:text-[#F4F3EF] sm:inline-block"
        >
          Hablar por WhatsApp
        </a>
      </div>
    </header>
  );
}
