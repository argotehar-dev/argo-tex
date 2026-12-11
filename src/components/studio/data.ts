/**
 * Single source of truth for the facts the landing states. Change values here,
 * not inside the sections.
 */

// Public URL of the Aura Dental Studio demo. Set NEXT_PUBLIC_AURA_DEMO_URL in
// .env.local once the demo is deployed. While empty, the CTA falls back to a
// WhatsApp message asking for the live demo (never a dead link).
export const AURA_LIVE_URL = process.env.NEXT_PUBLIC_AURA_DEMO_URL ?? "";

// What the demo flow is designed to do. These are properties of the system,
// not customer results: real conversion figures should only be added here once
// they are measured on a live client.
export const AURA_METRICS = [
  { value: 5, suffix: " s", label: "Primera respuesta del agente a un paciente nuevo" },
  { value: 24, suffix: "/7", label: "Atención por WhatsApp, también de noche y fines de semana" },
  { value: 0, suffix: "", label: "Llamadas necesarias para dejar la cita bloqueada en el calendario" },
] as const;

export const HERO_INTEGRATIONS = [
  "Web editorial",
  "Agente IA en WhatsApp",
  "Google Calendar",
  "Recordatorios Gmail y WhatsApp",
] as const;

export const PHONE_STEPS = [
  {
    title: "El paciente entra a tu web",
    body: "Llega desde Google o Instagram y encuentra una web que transmite confianza. Un toque en «Agendar» y pasa a WhatsApp.",
  },
  {
    title: "Te escribe por WhatsApp",
    body: "Sin formularios ni esperas: pregunta como le sale natural, a la hora que sea.",
  },
  {
    title: "El agente responde en 5 segundos",
    body: "Entiende la solicitud, ofrece cupos reales de tu agenda y deja que el paciente elija.",
  },
  {
    title: "La cita queda en Google Calendar",
    body: "El cupo se bloquea al instante en tu calendario. Nadie lo duplica, nadie lo olvida.",
  },
  {
    title: "Recordatorio por Gmail y WhatsApp",
    body: "El paciente recibe la confirmación y el recordatorio antes de la cita. Menos inasistencias, cero llamadas.",
  },
] as const;

export const PILLARS = [
  {
    key: "web",
    title: "Web editorial",
    body: "Diseño a medida que se siente de clínica premium. Rápida, pensada para convertir visitas en conversaciones.",
    tag: "Primer contacto",
  },
  {
    key: "agent",
    title: "Agente WhatsApp 24/7",
    body: "IA que conoce tus tratamientos, responde dudas y propone horarios. Escala a una persona cuando hace falta.",
    tag: "Conversación",
  },
  {
    key: "calendar",
    title: "Google Calendar Sync",
    body: "Cada cita se escribe en tu calendario real, con disponibilidad en vivo para que nunca se crucen horarios.",
    tag: "Agenda",
  },
  {
    key: "reminders",
    title: "Recordatorios WhatsApp y Gmail",
    body: "Confirmaciones y avisos previos por los dos canales que tu paciente sí abre.",
    tag: "Asistencia",
  },
] as const;

export const GUARANTEES = [
  {
    key: "code",
    title: "Propiedad total del código",
    body: "El repositorio, el dominio y tu número de WhatsApp quedan a tu nombre. Si un día nos vamos, tu sistema se queda.",
  },
  {
    key: "speed",
    title: "Entrega rápida",
    body: "Web y agente en producción en 14 días, con una primera versión que ya puedes probar antes de lanzar.",
  },
  {
    key: "support",
    title: "Soporte directo",
    body: "Hablas con quien lo construyó, por WhatsApp, desde Colombia. Sin tickets ni intermediarios.",
  },
] as const;
