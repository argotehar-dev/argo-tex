import Link from "next/link";
import { GradientText } from "@/components/originkit/GradientText";
import { MagneticHoverButton } from "@/components/originkit/MagneticHoverButton";
import { AboutUs } from "@/components/site/AboutUs";
import { Blog } from "@/components/site/Blog";
import { CaseStudies } from "@/components/site/CaseStudies";
import { ContactForm } from "@/components/site/ContactForm";
import { CoreFeatures } from "@/components/site/CoreFeatures";
import { Faq } from "@/components/site/Faq";
import { FlowSection } from "@/components/site/FlowSection";
import { Footer } from "@/components/site/Footer";
import { HeroTunnel } from "@/components/site/HeroTunnel";
import { ImpactScenarios } from "@/components/site/ImpactScenarios";
import { LightBeams } from "@/components/site/LightBeams";
import { LogoStrip } from "@/components/site/LogoStrip";
import { Nav } from "@/components/site/Nav";
import { Pricing } from "@/components/site/Pricing";
import { Projects } from "@/components/site/Projects";
import { QuoteSplit } from "@/components/site/QuoteSplit";
import { ShowcaseCards } from "@/components/site/ShowcaseCards";
import { StatsOverview } from "@/components/site/StatsOverview";
import { WHATSAPP_LINK } from "@/components/site/whatsapp";

export default function Home() {
  return (
    <div id="top" className="flex flex-1 flex-col">
      <Nav />

      {/* 1. Hero */}
      <HeroTunnel />

      {/* 1b. Logos de confianza */}
      <section className="bg-[#07070d] px-6 sm:px-12">
        <div className="mx-auto max-w-[1300px]">
          <LogoStrip />
        </div>
      </section>

      {/* 2. Showcase: los 3 pilares de Argo-tex */}
      <section id="plataforma" className="border-t border-white/10 bg-[#07070d] px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-[1300px]">
          <div className="mb-14 max-w-xl">
            <p className="mb-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
              01 &middot; Plataforma
            </p>
            <h2 className="text-4xl leading-[1.08] text-white sm:text-5xl">
              Un solo sistema que{" "}
              <span className="font-[family-name:var(--font-serif)] italic font-normal">
                <GradientText>atiende, responde y agenda</GradientText>
              </span>
            </h2>
          </div>
          <ShowcaseCards />
        </div>
      </section>

      {/* 2b. Sobre nosotros */}
      <section id="nosotros" className="border-t border-white/10 bg-[#07070d] px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-[1300px]">
          <AboutUs />
        </div>
      </section>

      {/* 2c. Proyectos */}
      <section id="proyectos" className="border-t border-white/10 bg-[#07070d] px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-[1300px]">
          <Projects />
        </div>
      </section>

      {/* 3. Core features (fondo blanco) */}
      <section className="bg-[#ffffff] px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-[1300px]">
          <div className="mb-14 max-w-xl">
            <p className="mb-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#2927e4]/70">
              02 &middot; Soluciones
            </p>
            <h2 className="text-4xl leading-[1.08] text-[#0a0a12] sm:text-5xl">
              Hecho para tu tipo de negocio
            </h2>
          </div>
          <CoreFeatures />
        </div>
      </section>

      {/* 3b. Por qué elegirnos */}
      <section className="border-t border-white/10 bg-[#07070d] px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-[1300px]">
          <QuoteSplit />
        </div>
      </section>

      {/* 4. Flujo en vivo (dividida, fondo oscuro) */}
      <section id="soluciones" className="relative isolate overflow-hidden border-t border-white/10 bg-[#07070d] px-6 py-20 sm:px-12 sm:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-50">
          <LightBeams />
        </div>
        <div className="relative mx-auto max-w-[1300px]">
          <FlowSection />
        </div>
      </section>

      {/* 4b. Testimonios / casos de estudio */}
      <section className="border-t border-white/10 bg-[#07070d] px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-[1300px]">
          <CaseStudies />
        </div>
      </section>

      {/* 5. Escenarios de impacto */}
      <section id="impacto" className="border-t border-white/10 bg-[#07070d] px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-[1300px]">
          <div className="mb-14 max-w-xl">
            <p className="mb-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
              03 &middot; Impacto
            </p>
            <h2 className="text-4xl leading-[1.08] text-white sm:text-5xl">
              Lo que cambia en tu clínica o negocio
            </h2>
          </div>
          <ImpactScenarios />
        </div>
      </section>

      {/* 5b. Resumen de desempeño */}
      <section className="border-t border-white/10 bg-[#07070d] px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-[1300px]">
          <StatsOverview />
        </div>
      </section>

      {/* 5c. Plan mensual */}
      <section className="border-t border-white/10 bg-[#07070d] px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-[1300px]">
          <Pricing />
        </div>
      </section>

      {/* 5d. Recursos / Blog */}
      <section className="border-t border-white/10 bg-[#07070d] px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-[1300px]">
          <Blog />
        </div>
      </section>

      {/* 6. FAQ (fondo blanco) */}
      <section id="preguntas" className="bg-[#ffffff] px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-[1300px]">
          <Faq />
        </div>
      </section>

      {/* 7. Cierre + formulario */}
      <section id="contacto" className="relative isolate overflow-hidden border-t border-white/10 bg-[#07070d] px-6 py-20 text-white sm:px-12 sm:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <LightBeams />
        </div>
        <div className="relative mx-auto grid max-w-[1300px] items-start gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-6 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
              04 &middot; Contacto
            </p>
            <h2 className="text-4xl leading-[1.08] text-white sm:text-5xl">
              <GradientText>Deja de perder clientes</GradientText>
              <br />
              <span className="font-[family-name:var(--font-serif)] italic font-normal">
                por no contestar a tiempo.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/55">
              Cuéntanos de tu negocio y te mostramos, en una llamada corta, cómo
              quedaría tu web y tu agente de WhatsApp funcionando.
            </p>
            <div className="mt-10">
              <MagneticHoverButton href={WHATSAPP_LINK}>
                Escríbenos por WhatsApp
              </MagneticHoverButton>
            </div>
            <p className="mt-5 font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-wide text-white/40">
              Te respondemos con una propuesta en menos de 48 horas
            </p>
          </div>
          <div>
            <ContactForm />
            <p className="mt-4 text-xs leading-relaxed text-white/40">
              Al enviar este formulario aceptas nuestra{" "}
              <Link href="/privacidad" className="underline underline-offset-2 hover:text-white">
                Política de Privacidad y Tratamiento de Datos Personales
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#07070d] px-6 py-16 sm:px-12">
        <Footer />
      </footer>
    </div>
  );
}
