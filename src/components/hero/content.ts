// Hero copy: one place to edit.

export type HeadlineSegment = { text: string; accent?: boolean };

/**
 * Titular del hero, una entrada por línea visual (cada línea lleva su máscara).
 * Alternativas aprobadas:
 *   «Cada mensaje, una cita.»      -> [[{text:"Cada mensaje,"}], [{text:"una "},{text:"cita.",accent:true}]]
 *   «Que ningún mensaje se pierda.» -> [[{text:"Que ningún"}], [{text:"mensaje"}], [{text:"se "},{text:"pierda.",accent:true}]]
 */
export const HERO_HEADLINE: HeadlineSegment[][] = [
  [{ text: "Del mensaje" }],
  [{ text: "a la " }, { text: "cita.", accent: true }],
];

export const HERO_LABEL = "Agencia web + IA · Colombia";

export const HERO_SUBTITLE =
  "Webs y agentes de IA para negocios de Colombia y Latinoamérica: la web atrae, el agente responde por WhatsApp y la cita queda en tu agenda.";

export const HERO_CTA_PRIMARY = { label: "Ver demos conceptuales", href: "#demos" };
export const HERO_CTA_SECONDARY = { label: "Escribir por WhatsApp" };

export const NAV_LINKS = [
  { label: "Demos", href: "#demos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proceso", href: "#proceso" },
  { label: "Paquetes", href: "#paquetes" },
  { label: "Preguntas", href: "#preguntas" },
];
