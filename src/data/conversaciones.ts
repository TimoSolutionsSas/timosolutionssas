/** Conversaciones de ejemplo para mostrar qué hace un agente. Son inventadas. */

export interface Mensaje {
  de: "cliente" | "agente";
  texto: string;
}

export interface Conversacion {
  id: string;
  negocio: string;
  mensajes: Mensaje[];
  /** Lo que el agente hizo, además de responder. */
  resultado: string;
}

export const CONVERSACIONES: Conversacion[] = [
  {
    id: "consultorio",
    negocio: "Consultorio",
    mensajes: [
      { de: "cliente", texto: "Hola, necesito mover mi cita del jueves" },
      {
        de: "agente",
        texto: "Claro. La tienes el jueves a las 10:00 a. m. Hay espacio el viernes a las 9:00 a. m. o el lunes a las 2:00 p. m. ¿Cuál te sirve?",
      },
      { de: "cliente", texto: "El viernes. ¿Y puedo tomarme la pastilla antes del examen?" },
      {
        de: "agente",
        texto: "Listo, quedó para el viernes a las 9:00 a. m. Lo de la pastilla lo debe responder tu médico: ya le pasé la pregunta.",
      },
    ],
    resultado: "Cita cambiada. Pregunta médica enviada a una persona.",
  },
  {
    id: "tienda",
    negocio: "Tienda",
    mensajes: [
      { de: "cliente", texto: "¿Tienen los tenis blancos en talla 38?" },
      { de: "agente", texto: "Sí, quedan 2 pares en 38, a $189.900. ¿Te separo uno?" },
      { de: "cliente", texto: "Porfa, paso mañana" },
      { de: "agente", texto: "Separado hasta mañana a las 6:00 p. m. Te escribo un rato antes para recordarte." },
    ],
    resultado: "Par separado en el inventario. Recordatorio programado.",
  },
  {
    id: "restaurante",
    negocio: "Restaurante",
    mensajes: [
      { de: "cliente", texto: "¿Hay mesa para 4 hoy a las 8?" },
      { de: "agente", texto: "Sí, hay mesa a las 8:00 p. m. ¿A nombre de quién la dejo?" },
      { de: "cliente", texto: "Camila. Una persona no puede comer gluten" },
      {
        de: "agente",
        texto: "Lista tu mesa, Camila: 4 personas, hoy a las 8:00 p. m. Dejé la nota para la cocina, que te confirma los platos al llegar.",
      },
    ],
    resultado: "Reserva creada. Nota enviada a la cocina.",
  },
  {
    id: "oficina",
    negocio: "Oficina",
    mensajes: [
      { de: "cliente", texto: "¿Cómo pido un anticipo para un viaje?" },
      {
        de: "agente",
        texto: "Según el manual de tesorería, página 12: se pide con 5 días de anticipación y lo aprueba tu jefe. ¿Te lleno el formato?",
      },
      { de: "cliente", texto: "Sí, Medellín, dos días" },
      { de: "agente", texto: "Formato listo. Revísalo y, si está bien, lo envío a aprobación." },
    ],
    resultado: "Borrador creado. Esperando tu visto bueno.",
  },
];
