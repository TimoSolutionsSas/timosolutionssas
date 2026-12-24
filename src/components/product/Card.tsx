import { Link } from "react-router-dom";
import type { CatalogItem } from "@/types/product";
import { formatItemPrice } from "@/utils/formatPrice";
import { useEntrada } from "@/utils/entrada";
import { whatsAppUrlForItem } from "@/utils/whatsapp";
import { CATEGORY_LABELS } from "@/config/catalog";
import { Badge } from "@/components/common/Badge";
import { clasesBoton } from "@/components/common/clasesBoton";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";
import { IconoCategoria } from "./IconoCategoria";

export function ProductCard({ item }: { item: CatalogItem }) {
  const image = item.images[0];
  const tarjeta = useEntrada<HTMLElement>();

  return (
    <article ref={tarjeta} className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-border bg-background transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-card-hover">
      <div className="relative">
        <ImageWithFallback
          src={image}
          alt={item.name}
          icon={<IconoCategoria categoria={item.category} />}
          className={image ? "aspect-[16/9] w-full object-cover" : "h-28 w-full"}
        />
        {(item.isNew || item.isBestSeller || !item.available) && (
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {item.isNew && <Badge variant="success">Nuevo</Badge>}
            {item.isBestSeller && <Badge variant="muted">Más pedido</Badge>}
            {!item.available && <Badge variant="error">No disponible</Badge>}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[15px] text-foreground-muted">{CATEGORY_LABELS[item.category]}</p>
        <h3 className="mt-1 text-lg font-semibold leading-snug">
          <Link
            to={`/catalogo/${item.slug}`}
            className="focus-ring transition-colors hover:text-primary"
          >
            {item.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-[15.5px] leading-relaxed text-foreground-muted">
          {item.shortDescription}
        </p>
        <p className="mt-4 text-xl font-semibold">{formatItemPrice(item)}</p>
        <div className="mt-4 flex items-center gap-2">
          <a
            href={whatsAppUrlForItem(item)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Cotizar ${item.name} por WhatsApp`}
            className={clasesBoton("whatsapp", "sm", "flex-1")}
          >
            Cotizar
          </a>
          <Link
            to={`/catalogo/${item.slug}`}
            aria-label={`Ver detalle de ${item.name}`}
            className={clasesBoton("outline", "sm", "flex-1")}
          >
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  );
}
