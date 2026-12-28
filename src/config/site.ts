import type { NavLink } from "@/interfaces/navigation";

export const SITE = {
  name: "TI.MO SOLUTIONS",
  // Así lo dice y lo busca la gente: "Timo", una sola palabra.
  nombreHablado: "Timo Solutions",
  // Quien responde ante la ley. Mientras la sociedad no esté inscrita en la
  // Cámara de Comercio, es la persona natural que trabaja con la marca.
  legalName: "Jonny Alejandro Timote Moya",
  nit: "1192799126-7",
  tagline: "Páginas web, aplicativos, agentes de IA y videos",
  lema: "Toda historia empieza con un punto.",
  description:
    "Creamos páginas web, aplicativos a la medida, agentes de IA y videos hechos con IA. Somos los creadores de DeclaraSinMiedo, la aplicación para preparar la declaración de renta.",
  //url: "https://timosolutionssas.github.io/timosolutionssas",
  url: "https://www.timosolutionssas.com",
  email: "gerencia@timosolutionssas.com",
  // Prueba gratuita «¿Debo declarar renta?»: una página aparte, con su propio dominio.
  pruebaDeclara: "https://declarasinmiedo.timosolutionssas.com/",
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || "573203935186",
  address: {
    line: "Conjunto San Valentín, Barrio El Cairo",
    city: "Chía",
    region: "Cundinamarca",
    country: "Colombia",
    full: "Conjunto San Valentín, Barrio El Cairo, Chía, Cundinamarca, Colombia",
  },
  serviceArea:
    "Chía y toda la Sabana de Bogotá. Atención de emergencias fuera de Chía con tarifa adicional.",
  hours: {
    weekdays: "Lunes a sábado: 7:00 a.m. – 5:00 p.m.",
    note: "Atendemos casos urgentes en la Sabana de Bogotá fuera de horario, con un costo adicional por la urgencia.",
  },
  social: {
    tiktok: "https://www.tiktok.com/@timosolutions",
  },
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Servicios", path: "/servicios" },
  { label: "DeclaraSinMiedo", path: "/declarasinmiedo" },
  { label: "Soporte técnico", path: "/catalogo" },
  { label: "Nosotros", path: "/nosotros" },
  { label: "Contacto", path: "/contacto" },
];

export const WHATSAPP_MESSAGES = {
  general: "Hola, vi la página de TI.MO SOLUTIONS y quiero cotizar un proyecto.",
  demoDeclara:
    "Hola, vi la página de DeclaraSinMiedo y quiero agendar una demostración de la aplicación.",
  catalogo: "Hola, quiero conocer el catálogo de productos y servicios.",
  servicio: (nombre: string, sku: string) =>
    `Hola, quiero cotizar este servicio: ${nombre} (código ${sku}).`,
  producto: (nombre: string, sku: string) =>
    `Hola, deseo información sobre este producto: ${nombre} (código ${sku}).`,
  compra: (nombre: string, sku: string) =>
    `Hola, quiero comprar: ${nombre} (código ${sku}). ¿Me ayudas con el proceso?`,
  soporteUrgente:
    "Hola, tengo un problema urgente con mi equipo, ¿me pueden ayudar?",
  laptop3d:
    "Hola, vi la experiencia 3D del portátil en la página y quiero información sobre actualizar mi equipo.",
  contacto: "Hola, vi la página de TI.MO SOLUTIONS y quiero más información.",
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.whatsappNumber}?text=${encoded}`;
}
