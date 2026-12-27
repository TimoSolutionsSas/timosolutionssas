import { Link } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import { EnlaceWhatsApp } from "@/components/common/EnlaceWhatsApp";
import { PuntoAlojamiento } from "@/components/servicios/PuntoAlojamiento";
import { ALOJAMIENTO } from "@/config/alojamiento";
import { productRepository } from "@/services/productRepository";
import { WHATSAPP_MESSAGES } from "@/config/site";
import { useEntrada } from "@/utils/entrada";
import { formatItemPrice } from "@/utils/formatPrice";

const MAXIMO = 6;

/**
 * Lo que este plan agrega. Lo que hereda de otro ya lo dice su frase "base",
 * así que esos renglones no se repiten aquí (en la ficha del plan sí están).
 */
function loPropio(features: string[]): string[] {
  return features.filter((f) => !f.startsWith("Incluye todas las funciones")).slice(0, MAXIMO);
}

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
          className="regla grid gap-x-10 gap-y-6 py-9 lg:grid-cols-[1.1fr_1.4fr_auto]"
        >
          <div>
            <h3 className="titulo-3">{plan.name}</h3>
            <p className="mt-2 max-w-[40ch] leading-relaxed text-foreground-muted">
              {plan.paraQuien ?? plan.shortDescription}
            </p>
          </div>
          <div>
            {plan.base && <p className="mb-3 font-semibold leading-snug">{plan.base}</p>}
            <ul className="grid content-start gap-2">
              {loPropio(plan.features).map((f) => (
                <li key={f} className="flex gap-2.5 leading-snug">
                  <FiCheck size={18} aria-hidden className="mt-0.5 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-3 lg:w-[236px]">
            <p className="font-display text-[22px] font-semibold leading-tight">{formatItemPrice(plan)}</p>
            {plan.usoWeb && (
              <a
                href="#mensualidad"
                className="focus-ring flex min-h-11 items-start gap-2.5 py-1 leading-snug hover:text-primary lg:min-h-0"
              >
                <PuntoAlojamiento uso={plan.usoWeb} />
                {ALOJAMIENTO[plan.usoWeb].etiqueta}
              </a>
            )}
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
