export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  /** Lo que la persona necesita. Ver OPCIONES_SERVICIO en src/pages/Contact.tsx. */
  service: string;
  message: string;
  /** Autorización de tratamiento de datos (Ley 1581 de 2012). */
  consent: boolean;
}

/**
 * Lo que recibe el Google Apps Script. Los nombres son los que ya usa el
 * script publicado: `equipmentType` llena la columna "Tipo de equipo", que
 * ahora guarda el servicio, e `ip` se envía vacía para no correr columnas.
 */
export interface ContactSubmissionPayload {
  type: "contacto";
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  equipmentType: string;
  message: string;
  date: string;
  time: string;
  ip: string;
}
