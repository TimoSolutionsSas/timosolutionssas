import { Link } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import { EnlaceWhatsApp } from "@/components/common/EnlaceWhatsApp";
import { productRepository } from "@/services/productRepository";
import { WHATSAPP_MESSAGES } from "@/config/site";
import { useEntrada } from "@/utils/entrada";
import { formatItemPrice } from "@/utils/formatPrice";

/**
 * Los planes salen del catálogo (src/data/products.json): el precio se cambia
 * en un solo lugar.
 */
export function PlanesWeb() {
  const planes = [...productRepository.getAll({ category: "paginas-web" })].sort(
    (a, b) => a.price - b.price
  );

  const lista = useEntrada<HTMLUListElement>("sube", true);

  return (
    <ul ref={lista}>
      {planes.map((plan) => (
        <li
          key={plan.id}
          className="regla grid gap-x-10 gap-y-5 py-8 lg:grid-cols-[1.25fr_1.25fr_auto]"
        >
          <div>
            <h3 className="titulo-3">{plan.name}</h3>
            <p className="mt-2 max-w-[46ch] leading-relaxed text-foreground-muted">
              {plan.shortDescription}
            </p>
          </div>
          <ul className="grid content-start gap-2">
            {plan.features.slice(0, 4).map((f) => (
              <li key={f} className="flex gap-2.5 leading-snug">
                <FiCheck size={18} aria-hidden className="mt-0.5 shrink-0 text-primary" />
                {f}
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-start gap-3 lg:w-[210px]">
            <p className="font-display text-[22px] font-semibold leading-tight">{formatItemPrice(plan)}</p>
            <EnlaceWhatsApp mensaje={WHATSAPP_MESSAGES.servicio(plan.name, plan.sku)} size="md">
              Cotizar este plan
            </EnlaceWhatsApp>
            <Link to={`/catalogo/${plan.slug}`} className="enlace">
              Ver todo lo que incluye
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
