import type { UsoWeb } from "@/types/product";

/**
 * Dónde se puede publicar cada tipo de página. Los textos viven solo aquí para
 * que el panel de planes, la ficha de cada plan y la explicación digan lo mismo.
 *
 * Por qué se separan: el alojamiento gratuito de GitHub Pages no admite tiendas,
 * sitios dedicados a facilitar ventas ni el envío de claves.
 * https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
 */
interface Alojamiento {
  /** Si la página puede publicarse en un servicio gratuito. */
  gratuito: boolean;
  etiqueta: string;
  detalle: string;
}

export const ALOJAMIENTO: Record<UsoWeb, Alojamiento> = {
  informa: {
    gratuito: true,
    etiqueta: "Puede publicarse sin pago mensual",
    detalle:
      "Como esta página informa y no vende en línea, puede publicarse en un servicio gratuito y con una dirección gratuita. El nombre propio (.com o .com.co) es opcional y se paga aparte, cada año.",
  },
  pedidos: {
    gratuito: false,
    etiqueta: "El alojamiento se confirma antes de empezar",
    detalle:
      "Como esta página recibe pedidos, necesita un alojamiento que permita ese uso. Antes de empezar te decimos cuál te conviene y si tiene algún costo.",
  },
  claves: {
    gratuito: false,
    etiqueta: "El alojamiento se confirma antes de empezar",
    detalle:
      "Como esta página maneja claves e información de tu negocio, necesita un alojamiento que permita ese uso. Antes de empezar te decimos cuál te conviene y si tiene algún costo.",
  },
};
