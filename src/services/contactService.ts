import type { ContactFormData, ContactSubmissionPayload } from "@/types/contact";

const ENDPOINT = import.meta.env.VITE_GOOGLE_SHEETS_ENDPOINT as
  | string
  | undefined;

/**
 * false si el sitio se publicó sin VITE_GOOGLE_SHEETS_ENDPOINT. En ese caso el
 * formulario envía por WhatsApp y la suscripción por correo no se muestra:
 * nadie debe llenar un formulario que no llega a ninguna parte.
 */
export const FORMULARIO_CONECTADO = Boolean(ENDPOINT);

/**
 * Apps Script responde 200 aunque falle por dentro: solo cuenta como enviado
 * si dice "success". Así nadie ve "Mensaje enviado" cuando no se guardó.
 */
async function enviar(destino: string, datos: object): Promise<void> {
  const response = await fetch(destino, {
    method: "POST",
    // text/plain evita el preflight CORS con Google Apps Script.
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(datos),
  });
  const respuesta = (await response.json()) as { result?: string };
  if (!response.ok || respuesta.result !== "success") {
    throw new Error("El servidor no confirmó el envío.");
  }
}

/** El mismo mensaje del formulario, escrito para WhatsApp. */
export function mensajeParaWhatsApp(data: ContactFormData): string {
  const nombre = [data.firstName, data.lastName].map((t) => t.trim()).filter(Boolean).join(" ");
  return [
    `Hola${nombre ? `, soy ${nombre}` : ""}${data.city.trim() ? `, de ${data.city.trim()}` : ""}.`,
    `Me interesa: ${data.service}.`,
    data.message.trim(),
  ]
    .filter(Boolean)
    .join("\n");
}

export async function submitContactForm(data: ContactFormData): Promise<void> {
  if (!ENDPOINT) {
    throw new Error(
      "El formulario no está disponible en este momento. Escríbenos por WhatsApp."
    );
  }

  const now = new Date();

  const payload: ContactSubmissionPayload = {
    type: "contacto",
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    email: data.email.trim(),
    phone: data.phone.trim(),
    city: data.city.trim(),
    equipmentType: data.service,
    message: data.message.trim(),
    date: now.toLocaleDateString("es-CO"),
    time: now.toLocaleTimeString("es-CO"),
    ip: "",
  };

  await enviar(ENDPOINT, payload);
}

export async function submitNewsletterSignup(email: string): Promise<void> {
  if (!ENDPOINT) {
    throw new Error(
      "La suscripción no está disponible en este momento."
    );
  }

  const now = new Date();

  await enviar(ENDPOINT, {
    type: "newsletter",
    email: email.trim(),
    date: now.toLocaleDateString("es-CO"),
    time: now.toLocaleTimeString("es-CO"),
  });
}
