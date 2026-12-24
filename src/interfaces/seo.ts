export interface SEOProps {
  title: string;
  description: string;
  path?: string;
  /** Ruta dentro de public/, por ejemplo "/images/compartir.png". */
  image?: string;
  noindex?: boolean;
  type?: "website" | "product" | "article";
  /** Datos estructurados de schema.org, sin "@context". */
  jsonLd?: Record<string, unknown>;
}
