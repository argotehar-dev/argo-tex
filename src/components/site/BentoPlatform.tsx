"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

function useCardInView() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  return { ref, inView };
}

function Point({ n, children }: { n: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-sm leading-relaxed text-white/60">
      <span className="font-[family-name:var(--font-mono)] text-[0.7rem] text-white/30">{n}</span>
      <span>{children}</span>
    </li>
  );
}

function MonoButton({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex w-fit items-center gap-2 border border-white/15 px-4 py-2 font-[family-name:var(--font-mono)] text-[0.7rem] uppercase tracking-[0.12em] text-white/80 transition-colors duration-200 group-hover:border-white/30 group-hover:text-white">
      {children}
    </span>
  );
}

/* ---------- Card 1 — Captura & Atención 24/7 ---------- */
function CycleDiagram() {
  const { ref, inView } = useCardInView();
  const nodes = [
    { label: "WEB", caption: "$ visita landing", x: 130, y: 36 },
    { label: "WHATSAPP", caption: "$ agente responde", x: 224, y: 130 },
    { label: "AGENDA", caption: "$ cita confirmada", x: 130, y: 224 },
    { label: "FILTRO", caption: "$ califica interés", x: 36, y: 130 },
  ];
  return (
    <div ref={ref} className="h-full w-full">
      <svg viewBox="0 0 260 260" className="h-full w-full" fill="none">
        {nodes.map((n, i) => {
          const next = nodes[(i + 1) % nodes.length];
          return (
            <motion.line
              key={`l-${i}`}
              x1={n.x}
              y1={n.y}
              x2={next.x}
              y2={next.y}
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1"
              pathLength={1}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: EASE }}
            />
          );
        })}
        <motion.circle
          cx="130"
          cy="130"
          r="3"
          fill="#F4F3EF"
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        />
        <motion.circle
          cx="130"
          cy="130"
          r="3"
          fill="none"
          stroke="rgba(244,243,239,0.35)"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={inView ? { scale: [1, 7, 1], opacity: [0.6, 0, 0.6] } : {}}
          transition={{ duration: 2.6, delay: 1, repeat: Infinity, ease: "easeOut" }}
        />
        {nodes.map((n, i) => (
          <motion.g
            key={n.label}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.12, ease: EASE }}
          >
            <circle cx={n.x} cy={n.y} r="20" fill="#141617" stroke="rgba(255,255,255,0.14)" />
            <text
              x={n.x}
              y={n.y + 3}
              textAnchor="middle"
              className="font-[family-name:var(--font-mono)]"
              fontSize="6"
              fill="rgba(255,255,255,0.75)"
            >
              {n.label}
            </text>
            <text
              x={n.x}
              y={n.y + (n.y < 130 ? -28 : 38)}
              textAnchor="middle"
              className="font-[family-name:var(--font-mono)]"
              fontSize="5.5"
              fill="rgba(255,255,255,0.3)"
            >
              {n.caption}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

/* ---------- Card 2 — Calificación instantánea ---------- */
function InstantPanel() {
  const { ref, inView } = useCardInView();
  return (
    <div ref={ref} className="flex w-full max-w-xs flex-col gap-3">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease: EASE }}
        className="font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-[0.1em] text-white/35"
      >
        argo-tex/atencion &middot; en vivo
      </motion.div>
      {[
        { from: true, text: "¿Tienen cupo para hoy en la tarde?" },
        { from: false, text: "Sí, tengo 4:30 pm disponible. ¿Te la reservo?" },
      ].map((m, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 + i * 0.18, ease: EASE }}
          className={`w-fit max-w-[85%] rounded-sm border px-3 py-2 text-xs leading-relaxed ${
            m.from
              ? "border-white/10 bg-white/[0.04] text-white/70"
              : "ml-auto border-white/0 bg-white/90 text-[#0F1112]"
          }`}
        >
          {m.text}
        </motion.div>
      ))}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.65, ease: EASE }}
        className="mt-1 flex items-center justify-between border-t border-white/[0.08] pt-3"
      >
        <span className="font-[family-name:var(--font-mono)] text-[0.65rem] text-white/30">
          tiempo de respuesta
        </span>
        <span className="font-[family-name:var(--font-mono)] text-sm text-white/80">&lt; 5s</span>
      </motion.div>
    </div>
  );
}

/* ---------- Card 3 — Agenda llena, cero olvidos ---------- */
function GrowthChart() {
  const { ref, inView } = useCardInView();
  const points = "0,92 28,88 56,74 84,78 112,54 140,58 168,30 196,36 224,12";
  return (
    <div ref={ref} className="h-full w-full">
      <svg viewBox="0 0 224 110" className="h-full w-full" fill="none">
        {Array.from({ length: 5 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            x2="224"
            y1={i * 24 + 6}
            y2={i * 24 + 6}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
        ))}
        <motion.polyline
          points={points}
          stroke="#F4F3EF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.3, delay: 0.2, ease: EASE }}
        />
        <motion.circle
          cx="224"
          cy="12"
          r="3"
          fill="#F4F3EF"
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 1.4 }}
        />
        <text x="0" y="104" className="font-[family-name:var(--font-mono)]" fontSize="6" fill="rgba(255,255,255,0.3)">
          hace 8 semanas
        </text>
        <text
          x="224"
          y="104"
          textAnchor="end"
          className="font-[family-name:var(--font-mono)]"
          fontSize="6"
          fill="rgba(255,255,255,0.55)"
        >
          hoy
        </text>
      </svg>
    </div>
  );
}

/* ---------- Card 4 — Sincronización total ---------- */
function SyncRows() {
  const { ref, inView } = useCardInView();
  const rows = ["Google Calendar", "WhatsApp Business", "Base de clientes"];
  return (
    <div ref={ref} className="flex w-full max-w-sm flex-col gap-2.5">
      {rows.map((r, i) => (
        <motion.div
          key={r}
          initial={{ opacity: 0, x: 14 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 + i * 0.14, ease: EASE }}
          className="flex items-center justify-between border border-white/[0.08] bg-white/[0.03] px-4 py-3"
        >
          <span className="font-[family-name:var(--font-mono)] text-xs text-white/70">{r}</span>
          <span className="flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[0.65rem] uppercase tracking-wide text-white/35">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-[#F4F3EF]"
              initial={{ opacity: 0.3 }}
              animate={inView ? { opacity: [0.3, 1, 0.3] } : {}}
              transition={{ duration: 2, delay: 0.6 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
            />
            sincronizado
          </span>
        </motion.div>
      ))}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.75 }}
        className="mt-1 text-center font-[family-name:var(--font-mono)] text-[0.65rem] text-white/25"
      >
        cada cita se registra una sola vez, en todas partes
      </motion.div>
    </div>
  );
}

/* ---------- Card shell ---------- */
function BentoCard({
  index,
  title,
  titleAccent,
  description,
  points,
  button,
  panel,
  wide,
  mirrored,
}: {
  index: string;
  title: string;
  titleAccent?: string;
  description: string;
  points: string[];
  button: string;
  panel: ReactNode;
  wide?: boolean;
  mirrored?: boolean;
}) {
  const { ref, inView } = useCardInView();

  const copy = (
    <div className="flex flex-col justify-center gap-5 p-8 sm:p-10">
      <span className="font-[family-name:var(--font-mono)] text-[0.7rem] text-white/25">{index}</span>
      <h3 className="font-[family-name:var(--font-serif)] text-2xl leading-[1.1] text-white sm:text-[1.9rem]">
        {title} {titleAccent && <em className="italic text-white/90">{titleAccent}</em>}
      </h3>
      <p className="max-w-md text-sm leading-relaxed text-white/55">{description}</p>
      <ul className="flex flex-col gap-2.5">
        {points.map((p, i) => (
          <Point key={i} n={`${index}.${i + 1}`}>
            {p}
          </Point>
        ))}
      </ul>
      <div className="group w-fit">
        <MonoButton>{button}</MonoButton>
      </div>
    </div>
  );

  const panelEl = (
    <div className="flex items-center p-4 sm:p-6">
      <div className="bento-card relative isolate flex min-h-[260px] w-full items-center justify-center rounded-sm border border-white/[0.06] bg-[radial-gradient(120%_120%_at_12%_8%,rgba(255,255,255,0.08),transparent_55%),linear-gradient(155deg,#1B1D1E,#141617)] p-6 sm:aspect-[16/10] sm:min-h-0">
        {panel}
      </div>
    </div>
  );

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE }}
      className={`relative overflow-hidden rounded-sm border border-white/[0.06] bg-[radial-gradient(140%_100%_at_8%_0%,rgba(255,255,255,0.05),transparent_60%),linear-gradient(170deg,#17191a,#101213)] transition-colors duration-300 hover:border-white/[0.14] ${
        wide ? "sm:col-span-2" : ""
      }`}
    >
      {wide ? (
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${mirrored ? "" : ""}`}>
          {mirrored ? (
            <>
              {copy}
              {panelEl}
            </>
          ) : (
            <>
              {panelEl}
              {copy}
            </>
          )}
        </div>
      ) : (
        <div className="flex flex-col">
          {panelEl}
          {copy}
        </div>
      )}
    </motion.div>
  );
}

export function BentoPlatform() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <BentoCard
        index="01"
        title="Captura &"
        titleAccent="atención 24/7"
        description="Tu web recibe la visita, tu agente de WhatsApp responde al instante y cada conversación entra sola a tu agenda, sin que nadie esté detrás de la pantalla."
        points={[
          "Formulario y botón de WhatsApp en cada página de tu web.",
          "El agente responde precios, horarios y disponibilidad al segundo.",
          "Nada se pierde: cada contacto queda filtrado y registrado.",
        ]}
        button="VER CÓMO FUNCIONA →"
        panel={<CycleDiagram />}
        wide
      />
      <BentoCard
        index="02"
        title="Calificación"
        titleAccent="instantánea"
        description="Cada paciente o cliente recibe una respuesta clara en menos de 5 segundos, a cualquier hora del día."
        points={[
          "Responde dudas frecuentes sin esperar turno.",
          "Confirma disponibilidad real, no un horario genérico.",
          "Deja lista la cita antes de colgar el chat.",
        ]}
        button="PROBAR UNA DEMO"
        panel={<InstantPanel />}
      />
      <BentoCard
        index="03"
        title="Agenda llena,"
        titleAccent="cero olvidos"
        description="Más citas confirmadas semana a semana y menos ausencias, porque cada reserva llega con recordatorio automático."
        points={[
          "Crecimiento sostenido en citas confirmadas.",
          "Recordatorios automáticos antes de cada cita.",
          "Visibilidad total de tu semana, sin hojas sueltas.",
        ]}
        button="VER RESULTADOS"
        panel={<GrowthChart />}
      />
      <BentoCard
        index="04"
        title="Sincronización"
        titleAccent="total"
        description="Cada cita confirmada se refleja al mismo tiempo en tu Google Calendar, tu WhatsApp Business y tu base de clientes."
        points={[
          "Un solo registro, nunca una cita duplicada.",
          "Tu equipo ve la misma agenda en tiempo real.",
          "Tus clientes quedan guardados para seguimiento futuro.",
        ]}
        button="CONECTAR MI NEGOCIO →"
        panel={<SyncRows />}
        wide
        mirrored
      />
    </div>
  );
}
