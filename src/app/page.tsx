import { GradientText } from "@/components/originkit/GradientText";
import { MagneticHoverButton } from "@/components/originkit/MagneticHoverButton";
import { RollingCounter } from "@/components/originkit/RollingCounter";
import { Tilt } from "@/components/originkit/Tilt";
import Link from "next/link";
import { BentoPlatform } from "@/components/site/BentoPlatform";
import { ContactForm } from "@/components/site/ContactForm";
import { Faq } from "@/components/site/Faq";
import { HeroTunnel } from "@/components/site/HeroTunnel";
import { MiniChat } from "@/components/site/MiniChat";
import { Nav } from "@/components/site/Nav";
import { Process } from "@/components/site/Process";
import { ProblemPicker } from "@/components/site/ProblemPicker";
import { WHATSAPP_LINK } from "@/components/site/whatsapp";

const INDUSTRIES = [
  {
    n: "01",
    title: "Odontología",
    copy: "Pacientes que agendan su cita sin llamar, incluso a las 11 de la noche.",
    messages: [
      { from: "client" as const, text: "Se me cayó una calza, ¿me pueden ver hoy?" },
      { from: "agent" as const, text: "Tengo un espacio a las 6:00 pm. Te lo reservo ahora mismo." },
    ],
  },
  {
    n: "02",
    title: "Psicología y salud",
    copy: "Primeras consultas confirmadas al instante, con total discreción.",
    messages: [
      { from: "client" as const, text: "Quisiera agendar mi primera sesión." },
      { from: "agent" as const, text: "Claro. Tengo jueves 5 pm o viernes 10 am, ¿cuál prefieres?" },
    ],
  },
  {
    n: "03",
    title: "Clínicas estéticas",
    copy: "Responde precios y disponibilidad al segundo, sin perder al cliente frente a la competencia.",
    messages: [
      { from: "client" as const, text: "¿Cuánto cuesta la limpieza facial?" },
      { from: "agent" as const, text: "Desde $45. Tengo cupo mañana 3 pm, ¿te la agendo?" },
    ],
  },
  {
    n: "04",
    title: "Restaurantes",
    copy: "Reservas y pedidos grandes confirmados aunque la cocina esté a tope.",
    messages: [
      { from: "client" as const, text: "Somos 8 personas para el sábado en la noche." },
      { from: "agent" as const, text: "Perfecto, mesa para 8 el sábado 8:30 pm. ¡Los esperamos!" },
    ],
  },
];

const MARQUEE_ITEMS = [
  "Cero citas perdidas",
  "Respuestas en segundos",
  "Agenda siempre al día",
  "Clientes atendidos de noche",
  "Sin llamadas sin responder",
];

export default function Home() {
  return (
    <div id="top" className="flex flex-1 flex-col">
      <Nav />

      {/* 1. Hero */}
      <HeroTunnel />

      {/* 2. Metrics */}
      <section id="resultados" className="border-b border-[#0E0E0E]/10 px-6 py-20 sm:px-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
            <Metric>
              <span className="flex items-baseline justify-center gap-1">
                <span className="font-[family-name:var(--font-display)] text-5xl text-[#0E0E0E]">&lt;</span>
                <RollingCounter target={5} suffix="s" className="font-[family-name:var(--font-display)] text-5xl text-[#0E0E0E] sm:text-6xl" />
              </span>
              <p className="mt-3 text-sm uppercase tracking-wide text-[#8A897F]">
                tiempo de respuesta
              </p>
            </Metric>
            <Metric>
              <span className="flex items-baseline justify-center gap-1">
                <RollingCounter target={24} className="font-[family-name:var(--font-display)] text-5xl text-[#0E0E0E] sm:text-6xl" />
                <span className="font-[family-name:var(--font-display)] text-5xl text-[#0E0E0E]">/7</span>
              </span>
              <p className="mt-3 text-sm uppercase tracking-wide text-[#8A897F]">
                disponibilidad continua
              </p>
            </Metric>
            <Metric>
              <RollingCounter target={0} className="font-[family-name:var(--font-display)] text-5xl text-[#0E0E0E] sm:text-6xl" />
              <p className="mt-3 text-sm uppercase tracking-wide text-[#8A897F]">
                citas perdidas por demora
              </p>
            </Metric>
          </div>
        </div>

        <div className="mt-16 overflow-hidden border-y border-[#0E0E0E]/10 py-4">
          <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span
                key={i}
                className="flex items-center gap-10 font-[family-name:var(--font-display)] text-xl uppercase tracking-tight text-[#0E0E0E]"
              >
                {item}
                <span className="text-[#8A897F]">&middot;</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Ecosystem */}
      <section id="plataforma" className="bg-[#0F1112] px-6 py-20 sm:px-12 sm:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-14 flex flex-col items-center text-center">
            <p className="mb-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em] text-white/35">
              02 &middot; Plataforma
            </p>
            <h2 className="max-w-2xl font-[family-name:var(--font-serif)] text-4xl leading-[1.08] text-white sm:text-5xl">
              Un solo sistema que <em className="italic">atiende, responde y agenda</em> por ti
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/45">
              Cada pieza está conectada: lo que pasa en tu web, tu WhatsApp y tu agenda se
              actualiza en el mismo instante, sin que nadie tenga que hacerlo a mano.
            </p>
          </div>
          <BentoPlatform />
        </div>
      </section>

      {/* 4. Industries */}
      <section id="soluciones" className="border-b border-[#0E0E0E]/10 px-6 py-20 sm:px-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-14 max-w-xl">
            <p className="mb-4 font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.3em] text-[#8A897F]">
              03 &middot; Soluciones
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl uppercase leading-[0.95] tracking-tight text-[#0E0E0E] sm:text-5xl">
              Hecho para tu tipo de negocio
            </h2>
          </div>

          <div className="mb-16">
            <p className="mb-6 max-w-xl text-sm leading-relaxed text-[#53524C]">
              Elige la frase que más se parezca a tu situación y te mostramos qué
              pieza de Argo-tex la resuelve.
            </p>
            <ProblemPicker />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {INDUSTRIES.map((ind) => (
              <Tilt key={ind.n} maxTilt={5}>
                <div className="flex h-full flex-col justify-between gap-6 border border-[#0E0E0E]/10 bg-white p-8 shadow-[0_24px_48px_-32px_rgba(14,14,14,0.3)]">
                  <div>
                    <span className="mb-4 block font-[family-name:var(--font-display)] text-sm tabular-nums text-[#8A897F]">
                      {ind.n}
                    </span>
                    <h3 className="mb-2 font-[family-name:var(--font-display)] text-2xl uppercase tracking-tight text-[#0E0E0E]">
                      {ind.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#53524C]">{ind.copy}</p>
                  </div>
                  <MiniChat messages={ind.messages} />
                </div>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Process */}
      <section id="proceso" className="border-b border-[#0E0E0E]/10 px-6 py-20 sm:px-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-14 max-w-xl">
            <p className="mb-4 font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.3em] text-[#8A897F]">
              04 &middot; Proceso
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl uppercase leading-[0.95] tracking-tight text-[#0E0E0E] sm:text-5xl">
              De una idea a tu negocio atendiendo solo
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#53524C]">
              Un proceso claro, con un entregable que puedes revisar en cada etapa.
            </p>
          </div>
          <Process />
        </div>
      </section>

      {/* 6. FAQ */}
      <section id="preguntas" className="border-b border-[#0E0E0E]/10 px-6 py-20 sm:px-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-14 max-w-xl">
            <p className="mb-4 font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.3em] text-[#8A897F]">
              05 &middot; Preguntas
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl uppercase leading-[0.95] tracking-tight text-[#0E0E0E] sm:text-5xl">
              Lo que nos preguntan antes de empezar
            </h2>
          </div>
          <Faq />
        </div>
      </section>

      {/* 7. Closing */}
      <section id="contacto" className="bg-[#0E0E0E] px-6 py-20 text-[#F4F3EF] sm:px-12 sm:py-28">
        <div className="mx-auto grid max-w-[1400px] items-start gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-6 font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.3em] text-[#8A897F]">
              06 &middot; Contacto
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl uppercase leading-[0.95] tracking-tight sm:text-5xl">
              <GradientText invert>Deja de perder clientes</GradientText>
              <br />
              por no contestar a tiempo.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#C9C7BE]">
              Cuéntanos de tu negocio y te mostramos, en una llamada corta, cómo
              quedaría tu web y tu agente de WhatsApp funcionando.
            </p>
            <div className="mt-10">
              <MagneticHoverButton variant="light" href={WHATSAPP_LINK}>
                Escríbenos por WhatsApp
              </MagneticHoverButton>
            </div>
            <p className="mt-5 font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-wide text-[#8A897F]">
              Te respondemos con una propuesta en menos de 48 horas
            </p>
          </div>
          <div>
            <ContactForm />
            <p className="mt-4 text-xs leading-relaxed text-[#8A897F]">
              Al enviar este formulario aceptas nuestra{" "}
              <Link href="/privacidad" className="underline underline-offset-2 hover:text-[#F4F3EF]">
                Política de Privacidad y Tratamiento de Datos Personales
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mx-auto mt-24 flex max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-[#F4F3EF]/10 pt-8 text-xs text-[#6B6B66]">
          <span>Argo-tex &middot; Iconos de producto propiedad de sus respectivas marcas.</span>
          <Link href="/privacidad" className="underline underline-offset-2 hover:text-[#F4F3EF]">
            Política de privacidad
          </Link>
        </div>
      </section>
    </div>
  );
}

function Metric({ children }: { children: React.ReactNode }) {
  return <div className="text-center">{children}</div>;
}
