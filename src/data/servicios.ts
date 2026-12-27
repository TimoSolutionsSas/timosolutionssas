import type { IconType } from "react-icons";
import { FiCpu, FiFilm, FiLayout, FiMessageCircle } from "react-icons/fi";
import type { FAQ } from "@/types/content";

/**
 * Los cuatro servicios digitales. De aquí salen el menú, la portada, el
 * directorio /servicios, cada página de detalle y las opciones del formulario.
 *
 * Los `slug` están también en scripts/rutas.mjs (sitemap y pre-renderizado):
 * si agregas o cambias uno aquí, cámbialo allá. El build avisa si no coinciden.
 */

export type ServicioSlug =
  | "paginas-web"
  | "aplicativos-a-la-medida"
  | "agentes-de-ia"
  | "videos-con-ia";

export interface Servicio {
  slug: ServicioSlug;
  nombre: string;
  icono: IconType;
  /** Una línea para menús y listados. */
  corto: string;
  /** Título de la página de detalle. */
  titular: string;
  entradilla: string;
  /** Texto para la portada. */
  resumen: string;
  usosTitulo: string;
  usos: { titulo: string; detalle: string }[];
  /** De qué depende el valor. */
  precioTitulo: string;
  precio: string[];
  preguntas: FAQ[];
  mensajeWhatsApp: string;
  seo: { titulo: string; descripcion: string };
}

export const SERVICIOS: Servicio[] = [
  {
    slug: "paginas-web",
    nombre: "Páginas web",
    icono: FiLayout,
    corto: "Informativas, con catálogo, con carrito o en 3D",
    titular: "Una página web que explica tu negocio y deja que te escriban en un toque",
    entradilla:
      "Desde una página sencilla para que te encuentren hasta una con inventario, carrito de pedidos o una experiencia en 3D. Tú eliges hasta dónde llegar.",
    resumen:
      "Tu negocio bien explicado, con tus productos, tus trabajos y un botón de WhatsApp que ya lleva el mensaje escrito.",
    usosTitulo: "Lo que puede tener tu página",
    usos: [
      {
        titulo: "Catálogo que conversa",
        detalle: "Cada producto tiene su botón de WhatsApp y el mensaje llega con el nombre de lo que la persona quiere.",
      },
      {
        titulo: "Carrito de pedidos",
        detalle: "Tu cliente escoge varios productos y te envía el pedido completo en un solo mensaje.",
      },
      {
        titulo: "Inventario conectado",
        detalle: "Tus existencias se manejan en Google Sheets y la página avisa cuando algo se está agotando.",
      },
      {
        titulo: "Pruebas de tu trabajo",
        detalle: "Galería de videos, trabajos anteriores en el mapa, testimonios y tus publicaciones de Instagram.",
      },
      {
        titulo: "Experiencias en 3D",
        detalle: "Un producto o un plano que se gira, se acerca y se explora por partes, desde el navegador.",
      },
      {
        titulo: "Lista para Google",
        detalle: "Títulos, descripciones y mapa del sitio en orden para que Google pueda leerla completa.",
      },
    ],
    precioTitulo: "Planes y precios",
    precio: [
      "Los precios son de referencia. Te confirmamos el valor exacto antes de empezar, según el diseño y lo que necesites. En cada plan verás si la página puede publicarse sin pago mensual.",
    ],
    preguntas: [
      {
        id: "web-mensualidad",
        question: "¿Tengo que pagar una mensualidad por la página?",
        answer:
          "Si la página solo informa, normalmente no: puede publicarse en un servicio gratuito. Si recibe pedidos o maneja claves, necesita un alojamiento que permita ese uso, y antes de empezar te decimos si tiene algún costo. Los servicios gratuitos son de otras empresas y tienen sus propias reglas y límites; si cambian o tu página crece, se puede pasar a otro.",
      },
      {
        id: "web-dominio",
        question: "¿Necesito comprar un dominio?",
        answer:
          "No para empezar: una página que informa puede quedar publicada con una dirección gratuita. Si quieres que la dirección lleve solo el nombre de tu negocio (.com o .com.co), ese nombre se paga aparte, cada año, y la página se conecta a él.",
      },
      {
        id: "web-material",
        question: "¿Qué necesito tener listo?",
        answer:
          "Tu logo si ya lo tienes, fotos de lo que vendes y tus datos de contacto. Si te falta algo, cuéntanos y vemos juntos cómo resolverlo.",
      },
      {
        id: "web-crecer",
        question: "¿Puedo empezar con algo sencillo y crecer después?",
        answer:
          "Sí. Puedes comenzar con la página informativa y sumar más adelante el catálogo, el inventario o el carrito.",
      },
    ],
    mensajeWhatsApp: "Hola, quiero cotizar una página web para mi negocio.",
    seo: {
      titulo: "Páginas web para negocios y empresas",
      descripcion:
        "Diseño y desarrollo de páginas web: informativas, con catálogo y WhatsApp, con inventario, con carrito de pedidos o con experiencias 3D. Precios publicados.",
    },
  },
  {
    slug: "aplicativos-a-la-medida",
    nombre: "Aplicativos a la medida",
    icono: FiCpu,
    corto: "Programas hechos para la forma en que trabajas",
    titular: "Aplicativos hechos para la forma en que trabaja tu empresa",
    entradilla:
      "Programas de escritorio y sistemas web, que también se usan desde el celular, construidos desde cero para tu proceso. Tú no te adaptas al programa: el programa se adapta a ti.",
    resumen:
      "Si hoy lo resuelves con hojas de Excel, papeles y mensajes sueltos, lo convertimos en un programa que hace ese trabajo contigo.",
    usosTitulo: "Lo que podemos construir",
    usos: [
      {
        titulo: "Inventario y ventas",
        detalle: "Entradas, salidas, existencias mínimas y lo que se vendió hoy, en una sola pantalla.",
      },
      {
        titulo: "Cotizaciones y documentos",
        detalle: "Escoges, el programa calcula y sale un PDF con tu marca, listo para enviar.",
      },
      {
        titulo: "Clientes y agenda",
        detalle: "Quién es, qué le ofreciste, cuándo volver a llamarlo y qué quedó pendiente.",
      },
      {
        titulo: "Lectura de documentos",
        detalle: "Sacar datos de PDF, Excel o escaneos sin copiarlos a mano, como lo hace DeclaraSinMiedo.",
      },
      {
        titulo: "Cálculos con reglas",
        detalle: "Tarifas, topes, fechas y excepciones aplicadas siempre igual y con la explicación a la vista.",
      },
      {
        titulo: "Reportes y tableros",
        detalle: "Las cifras que revisas cada semana, listas sin tener que armarlas.",
      },
    ],
    precioTitulo: "De qué depende el valor",
    precio: [
      "Cuántos procesos cubre y cuántas pantallas necesita.",
      "Cuántas personas lo van a usar y si cada una ve cosas distintas.",
      "Con qué otros programas se tiene que conectar.",
      "Dónde funciona: en un computador, en internet o en ambos.",
      "Si hay información anterior que se deba pasar al sistema nuevo.",
    ],
    preguntas: [
      {
        id: "app-internet",
        question: "¿Puede funcionar sin internet?",
        answer:
          "Sí. DeclaraSinMiedo, por ejemplo, funciona completa en el computador de cada persona y guarda la información cifrada ahí mismo. También podemos hacerlo en línea, si varias personas trabajan a la vez.",
      },
      {
        id: "app-etapas",
        question: "¿Se puede hacer por etapas?",
        answer:
          "Sí, y suele ser lo más conveniente. Primero construimos lo indispensable para que empieces a usarlo y después agregamos lo demás.",
      },
      {
        id: "app-idea",
        question: "Solo tengo la idea, ¿sirve?",
        answer:
          "Sirve. Cuéntanos cómo haces el trabajo hoy y qué te quita más tiempo. De ahí sale la propuesta de lo que debe hacer el programa.",
      },
    ],
    mensajeWhatsApp: "Hola, quiero cotizar un aplicativo a la medida para mi empresa.",
    seo: {
      titulo: "Aplicativos y software a la medida",
      descripcion:
        "Desarrollo de aplicativos a la medida para empresas en Colombia: inventario, cotizaciones, clientes, lectura de documentos y reportes. Creadores de DeclaraSinMiedo.",
    },
  },
  {
    slug: "agentes-de-ia",
    nombre: "Agentes de IA",
    icono: FiMessageCircle,
    corto: "Atienden, buscan y hacen tareas por tu equipo",
    titular: "Agentes de IA que atienden, buscan y hacen tareas por tu equipo",
    entradilla:
      "Un asistente que responde con la información de tu empresa, hace la tarea completa y sabe cuándo pasarle la conversación a una persona.",
    resumen:
      "Responde a tus clientes, agenda, consulta tus documentos y deja lista la tarea. Lo delicado te lo pasa a ti.",
    usosTitulo: "Lo que puede hacer por ti",
    usos: [
      {
        titulo: "Atender clientes",
        detalle: "Resuelve las preguntas de siempre sobre precios, horarios y disponibilidad, a cualquier hora.",
      },
      {
        titulo: "Agendar y recordar",
        detalle: "Ofrece los espacios libres, reserva, cambia citas y envía el recordatorio.",
      },
      {
        titulo: "Consultar tus documentos",
        detalle: "Tu equipo pregunta en palabras normales y recibe la respuesta con la página de donde salió.",
      },
      {
        titulo: "Leer y ordenar",
        detalle: "Recibe correos, formularios o PDF, saca los datos importantes y los deja en su lugar.",
      },
      {
        titulo: "Preparar borradores",
        detalle: "Respuestas, cotizaciones o informes listos para que los revises y los envíes.",
      },
      {
        titulo: "Avisarte a tiempo",
        detalle: "Vigila lo que le pidas y te escribe solo cuando hace falta que decidas algo.",
      },
    ],
    precioTitulo: "De qué depende el valor",
    precio: [
      "Por dónde va a atender: tu página, WhatsApp o un canal interno.",
      "Qué información debe conocer y cada cuánto cambia.",
      "Qué tareas hace solo y con qué programas se conecta.",
      "Cuántas conversaciones esperas al mes. La IA cobra por uso, y te estimamos ese consumo antes de empezar.",
    ],
    preguntas: [
      {
        id: "ia-chatbot",
        question: "¿En qué se diferencia de un chatbot de menú?",
        answer:
          "Un chatbot de menú te hace escoger 1, 2 o 3. Un agente entiende lo que la persona escribe con sus palabras y puede completar la tarea: consultar, reservar, registrar o avisar.",
      },
      {
        id: "ia-errores",
        question: "¿Se puede equivocar?",
        answer:
          "Sí, como cualquier inteligencia artificial. Por eso lo limitamos a la información que tú apruebas, le indicamos cuándo decir que no sabe y dejamos que una persona confirme lo delicado.",
      },
      {
        id: "ia-whatsapp",
        question: "¿Funciona en WhatsApp?",
        answer:
          "Se puede conectar a WhatsApp Business. Meta cobra algunos tipos de mensajes según su propia tarifa, y eso lo revisamos contigo antes de empezar.",
      },
    ],
    mensajeWhatsApp: "Hola, quiero cotizar un agente de IA para mi empresa.",
    seo: {
      titulo: "Agentes de IA personalizados para empresas",
      descripcion:
        "Creamos agentes de inteligencia artificial que atienden clientes, agendan, consultan tus documentos y preparan tareas, con una persona al mando de lo delicado.",
    },
  },
  {
    slug: "videos-con-ia",
    nombre: "Videos con IA",
    icono: FiFilm,
    corto: "Promociones, presentaciones e invitaciones",
    titular: "Videos hechos con IA, en el estilo y con la voz que pide tu historia",
    entradilla:
      "Promociones, presentaciones de empresa, invitaciones y cuentos. Dibujados a mano, en 3D, en papel o en neón, con la voz que mejor le quede.",
    resumen:
      "Para vender, presentar tu empresa o invitar a una fiesta. Tú pones la historia; nosotros, el estilo, la voz y la música.",
    usosTitulo: "Para qué los piden",
    usos: [
      {
        titulo: "Promocionar un negocio",
        detalle: "Un comercial corto de tu producto, con textos en movimiento y listo para redes.",
      },
      {
        titulo: "Presentar tu empresa",
        detalle: "Qué haces y cómo lo haces, explicado para que cualquiera lo entienda.",
      },
      {
        titulo: "Invitar a un evento",
        detalle: "Bodas, cumpleaños, grados o lanzamientos, con nombres, fecha y lugar.",
      },
      {
        titulo: "Explicar algo difícil",
        detalle: "Un proceso, un servicio técnico o una app nueva, paso a paso y con imágenes.",
      },
      {
        titulo: "Mostrar un inmueble",
        detalle: "El apartamento o la casa en maqueta 3D, con lo que quieres destacar.",
      },
      {
        titulo: "Contar un cuento",
        detalle: "Una historia para tus hijos o tus alumnos, con personajes propios.",
      },
    ],
    precioTitulo: "De qué depende el valor",
    precio: [
      "Cuánto dura y cuántas escenas tiene.",
      "El estilo: una animación plana toma menos trabajo que una escena en 3D.",
      "Cuántas voces lleva.",
      "En qué formatos lo necesitas: vertical, horizontal o cuadrado.",
    ],
    preguntas: [
      {
        id: "vid-material",
        question: "¿Qué tengo que enviar?",
        answer:
          "Cuéntanos la historia o la idea, aunque sea en un audio. Si es para un negocio, envía también el logo, las fotos del producto y los datos que deben aparecer.",
      },
      {
        id: "vid-voces",
        question: "¿Las voces son de personas reales?",
        answer:
          "No. Son voces generadas con inteligencia artificial, y no imitan a ninguna persona. Puedes escucharlas en esta página y escoger la que prefieras.",
      },
      {
        id: "vid-publicar",
        question: "¿Dónde lo puedo publicar?",
        answer:
          "En redes sociales y en internet. Si lo necesitas para televisión o radio, dínoslo antes de empezar, porque cambia la licencia de la música. Algunas redes, como TikTok, piden marcar el contenido hecho con IA.",
      },
    ],
    mensajeWhatsApp: "Hola, quiero cotizar un video hecho con IA.",
    seo: {
      titulo: "Videos promocionales e invitaciones con IA",
      descripcion:
        "Videos hechos con inteligencia artificial para negocios, empresas y eventos: promociones, presentaciones e invitaciones en 3D, papel, dibujo o neón, con voces a elegir.",
    },
  },
];

export function servicioPorSlug(slug: string | undefined): Servicio | undefined {
  return SERVICIOS.find((s) => s.slug === slug);
}

/** Cómo se trabaja un proyecto, de principio a fin. */
export const PASOS_PROCESO = [
  {
    titulo: "Nos cuentas",
    detalle: "Por WhatsApp o por el formulario. No necesitas saber de tecnología: con la idea basta.",
  },
  {
    titulo: "Te proponemos",
    detalle: "Te decimos qué te conviene, qué incluye y cuánto cuesta. Todo antes de empezar.",
  },
  {
    titulo: "Lo hacemos contigo",
    detalle: "Ves los avances y pides ajustes mientras lo construimos.",
  },
  {
    titulo: "Te lo entregamos",
    detalle: "Funcionando, explicado y con garantía sobre el trabajo realizado.",
  },
];

export const PREGUNTAS_GENERALES: FAQ[] = [
  {
    id: "gen-saber",
    question: "No sé qué necesito exactamente, ¿me pueden orientar?",
    answer:
      "Sí. Cuéntanos qué quieres lograr o qué te está quitando tiempo, y te decimos si te conviene una página, un aplicativo, un agente, un video o algo más sencillo.",
  },
  {
    id: "gen-precio",
    question: "¿Cuánto cuesta un proyecto?",
    answer:
      "Las páginas web tienen precios publicados. Los aplicativos, los agentes y los videos se cotizan según lo que necesites. En todos los casos te confirmamos el valor antes de empezar.",
  },
  {
    id: "gen-ciudad",
    question: "¿Trabajan con clientes de otras ciudades?",
    answer:
      "Sí. Los servicios digitales se hacen y se entregan en línea. El soporte técnico de computadores sí es presencial, en Chía y la Sabana de Bogotá.",
  },
  {
    id: "gen-garantia",
    question: "¿El trabajo tiene garantía?",
    answer: "Sí. Cada trabajo que entregamos queda respaldado por una garantía sobre el servicio realizado.",
  },
  {
    id: "gen-soporte",
    question: "¿Todavía reparan computadores y venden repuestos?",
    answer:
      "Sí. El mantenimiento, los repuestos y las licencias siguen disponibles en la sección de soporte técnico, con los mismos precios de referencia.",
  },
];
