import { SITE } from "@/config/site";

interface VideoPublicado {
  src: string;
  poster: string;
  titulo: string;
  resumen: string;
  duracionIso: string;
  /** Día en que se publicó en el sitio. */
  fecha: string;
}

/** Ficha del video para Google y otros buscadores (schema.org). */
export function videoParaBuscadores(v: VideoPublicado) {
  return {
    "@type": "VideoObject",
    name: v.titulo,
    description: v.resumen,
    thumbnailUrl: `${SITE.url}${v.poster}`,
    contentUrl: `${SITE.url}${v.src}`,
    uploadDate: v.fecha,
    duration: v.duracionIso,
  };
}
