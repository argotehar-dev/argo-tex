import Link from "next/link";
import { GradientText } from "@/components/originkit/GradientText";
import { MagneticHoverButton } from "@/components/originkit/MagneticHoverButton";
import { ContactForm } from "@/components/site/ContactForm";
import { CurtainReveal } from "@/components/site/CurtainReveal";
import { DemosShowcase } from "@/components/site/DemosShowcase";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { HeroTunnel } from "@/components/site/HeroTunnel";
import { Nav } from "@/components/site/Nav";
import { ProblemSelector } from "@/components/site/ProblemSelector";
import { Proceso } from "@/components/site/Proceso";
import { SistemaManifiesto } from "@/components/site/SistemaManifiesto";
import { ViewportFrame } from "@/components/site/ViewportFrame";
import { WHATSAPP_LINK } from "@/components/site/whatsapp";

export default function Home() {
  return (
    <div id="top" className="relative z-10 flex flex-1 flex-col">
      <Nav />

      {/* 1. Hero */}
      <HeroTunnel />

      {/* 2. Sistema y Manifiesto — rises over the Hero's tail like a curtain,
          then frames and shrinks into view as the 3D camera shifts right */}
      <CurtainReveal>
        <ViewportFrame>
          <section id="sistema" className="bg-[#080808]/80 px-6 py-20 sm:px-12 sm:py-28">
            <SistemaManifiesto />
          </section>
        </ViewportFrame>
      </CurtainReveal>

      {/* 3. Empieza por tu problema — glass cards over the 3D sculpture */}
      <section id="problemas" className="px-6 py-20 sm:px-12 sm:py-28">
        <ProblemSelector />
      </section>

      {/* 4. Demostraciones verificables */}
      <section id="proyectos">
        <DemosShowcase />
      </section>

      {/* 5. Proceso en 4 etapas */}
      <section id="proceso" className="relative px-6 py-20 sm:px-12 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(8,8,8,0.88) 0%, rgba(8,8,8,0.55) 55%, transparent 80%)",
          }}
        />
        <Proceso />
      </section>

      {/* 6. FAQ */}
      <section id="preguntas" className="relative px-6 py-20 sm:px-12 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(8,8,8,0.88) 0%, rgba(8,8,8,0.55) 55%, transparent 80%)",
          }}
        />
        <div className="mx-auto max-w-[1300px]">
          <Faq />
        </div>
      </section>

      {/* Cierre — framed transition into the open vortex, then the expanded close */}
      <ViewportFrame>
        <section
          id="contacto"
          className="relative isolate overflow-hidden bg-[#080808]/70 px-6 py-24 text-white sm:px-12 sm:py-32"
        >
          <div className="relative mx-auto grid max-w-[1300px] items-start gap-16 lg:grid-cols-2">
            <div>
              <p className="mb-6 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#8b8dff]/70">
                06 &middot; Contacto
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
                <MagneticHoverButton href={WHATSAPP_LINK} dataCursor="Agendar">
                  Escríbenos por WhatsApp
                </MagneticHoverButton>
              </div>
              <p className="mt-5 font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-wide text-white/40">
                Te respondemos con una propuesta a medida en menos de 48 horas
              </p>
              <ul className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6">
                {[
                  "Sin contratos de permanencia",
                  "100% propiedad de tu número y datos",
                  "Atención directa con el equipo técnico en Colombia",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-white/55">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6366ff]" />
                    {item}
                  </li>
                ))}
              </ul>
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
      </ViewportFrame>

      {/* Footer */}
      <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#080808]/90 px-6 py-16 sm:px-12">
        <Footer />
      </footer>
    </div>
  );
}
