export type ItemType = "servicio" | "producto";

export type ServiceCategory =
  | "mantenimiento"
  | "reparacion"
  | "actualizacion-hardware"
  | "instalacion-software"
  | "formateo-y-optimizacion"
  | "recuperacion-de-datos"
  | "paginas-web";

export type ProductCategory =
  | "laptops"
  | "computadores-de-escritorio"
  | "repuestos"
  | "perifericos"
  | "software-y-licencias"
  | "accesorios";

export type CatalogCategory = ServiceCategory | ProductCategory;

/**
 * Para qué se usa la página, que es lo que decide dónde se puede publicar
 * (ver src/config/alojamiento.ts).
 */
export type UsoWeb = "informa" | "pedidos" | "claves";

export type PriceType = "fijo" | "desde" | "cotizar" | "rango";

export interface CatalogItem {
  id: string;
  slug: string;
  sku: string;
  type: ItemType;
  category: CatalogCategory;
  name: string;
  brand?: string;
  price: number;
  priceMax?: number;
  priceType: PriceType;
  priceNote?: string;
  compareAtPrice?: number;
  description: string;
  shortDescription: string;
  /** Solo en los planes de páginas web. */
  paraQuien?: string;
  base?: string;
  usoWeb?: UsoWeb;
  features: string[];
  duration?: string;
  warranty?: string;
  images: string[];
  available: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  stock?: number;
  createdAt: string;
  relatedIds?: string[];
}
