const WHATSAPP_NUMBER = "573022611487";
const WHATSAPP_MESSAGE =
  "Hola, vengo de la web de Cauce Estudio y quiero automatizar la atención y agenda de mi negocio.";

/** wa.me link with a custom prefilled message. */
export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_LINK = whatsappLink(WHATSAPP_MESSAGE);
