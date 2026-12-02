"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "./SmoothScroll";
import { WHATSAPP_LINK } from "./whatsapp";

const LINKS = [
  { label: "Sistema", href: "#sistema" },
  { label: "Problemas", href: "#problemas" },
  { label: "Demos", href: "#proyectos" },
  { label: "Proceso", href: "#proceso" },
  { label: "Preguntas", href: "#preguntas" },
];

export function Nav() {
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(target as HTMLElement, { offset: -100 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  useEffect(() => {
    const sections = LINKS.map((link) => document.querySelector(link.href)).filter(
      (el): el is Element => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    function onPointerDown(e: PointerEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-4 z-50 px-4">
      <div ref={wrapperRef} className="mx-auto max-w-[860px]">
        <div className="flex items-center justify-between gap-4 rounded-full border border-white/10 bg-[#0d0e16]/80 px-3 py-2.5 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:px-5">
          <a
            href="#top"
            onClick={(e) => {
              setMenuOpen(false);
              handleNavClick(e, "#top");
            }}
            className="flex items-center gap-2 pl-2 font-semibold tracking-tight text-white"
          >
            <span className="h-2 w-2 rounded-full bg-[#6366ff] shadow-[0_0_12px_2px_rgba(99,102,255,0.7)]" />
            Argo-tex
          </a>
          <nav className="hidden items-center gap-1 lg:flex">
            {LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-300 ${
                    isActive ? "bg-white text-[#0a0a12]" : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden shrink-0 rounded-full bg-[#3d3dff] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6366ff] lg:inline-block"
            >
              Hablar por WhatsApp
            </a>
            <button
              type="button"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/80 transition-colors hover:text-white lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mt-2 overflow-hidden rounded-3xl border border-white/10 bg-[#0d0e16]/95 p-3 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl lg:hidden">
            <nav className="flex flex-col gap-1">
              {LINKS.map((link) => {
                const isActive = active === link.href;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      setMenuOpen(false);
                      handleNavClick(e, link.href);
                    }}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive ? "bg-white text-[#0a0a12]" : "text-white/70 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 block rounded-xl bg-[#3d3dff] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#6366ff]"
            >
              Hablar por WhatsApp
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
