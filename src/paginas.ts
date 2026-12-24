import { paginaDiferida, type PaginaDiferida } from "@/utils/paginaDiferida";

/**
 * Páginas que se descargan aparte. Solo la portada va en el archivo principal;
 * cada una de estas se baja cuando alguien se acerca a su enlace (ver
 * TransicionPunto).
 */
export const Servicios = paginaDiferida(() => import("@/pages/Servicios"));
export const ServicioDetalle = paginaDiferida(() => import("@/pages/ServicioDetalle"));
export const About = paginaDiferida(() => import("@/pages/About"));
export const Catalog = paginaDiferida(() => import("@/pages/Catalog"));
export const ProductDetail = paginaDiferida(() => import("@/pages/ProductDetail"));
export const Contact = paginaDiferida(() => import("@/pages/Contact"));
export const Privacidad = paginaDiferida(() => import("@/pages/Privacidad"));
export const DeclaraSinMiedo = paginaDiferida(() => import("@/pages/DeclaraSinMiedo"));
// Three.js solo se descarga si alguien visita esta ruta.
export const Laptop3D = paginaDiferida(() => import("@/pages/Laptop3D"));

const PRECARGAS: [RegExp, PaginaDiferida][] = [
  [/^\/servicios$/, Servicios],
  [/^\/servicios\/[^/]+$/, ServicioDetalle],
  [/^\/nosotros$/, About],
  [/^\/catalogo$/, Catalog],
  [/^\/catalogo\/[^/]+$/, ProductDetail],
  [/^\/contacto$/, Contact],
  [/^\/privacidad$/, Privacidad],
  [/^\/declarasinmiedo$/, DeclaraSinMiedo],
  [/^\/laptop-3d$/, Laptop3D],
];

/** Descarga la página de una ruta antes de mostrarla. */
export async function precargarRuta(pathname: string): Promise<void> {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const ruta = pathname.slice(base.length).replace(/\/+$/, "") || "/";
  const encontrada = PRECARGAS.find(([patron]) => patron.test(ruta));
  await encontrada?.[1].precargar();
}
