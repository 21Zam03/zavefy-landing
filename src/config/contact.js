// Punto único de configuración de contacto. No repetir el número de
// WhatsApp directamente en los componentes: importar desde aquí.

export const WHATSAPP_NUMBER = "51992369920";

export function whatsappLink(message = "") {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
