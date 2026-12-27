import { PuntoAlojamiento } from "@/components/servicios/PuntoAlojamiento";
import type { UsoWeb } from "@/types/product";
import { useEntrada } from "@/utils/entrada";

const CASOS: { uso: UsoWeb; titulo: string; detalle: string }[] = [
  {
    uso: "informa",
    titulo: "Si tu página informa",
    detalle:
      "Cuenta quién eres, muestra lo que haces y lleva a tus clientes a tu WhatsApp. Puede publicarse en un servicio gratuito, sin pago mensual y con una dirección gratuita.",
  },
  {
    uso: "pedidos",
    titulo: "Si recibe pedidos o maneja claves",
    detalle:
      "Necesita un alojamiento que permita ese uso. Antes de empezar te decimos cuál te conviene y si tiene algún costo.",
  },
];

/** Responde la duda que más frena a quien quiere una página. */
export function Mensualidad() {
  const partes = useEntrada<HTMLDivElement>("sube", true);
  return (
    <div id="mensualidad" className="mt-8 scroll-mt-28 rounded-[24px] bg-background-alt px-6 py-10 sm:px-10 md:py-14">
      <h3 className="titulo-2 max-w-[22ch]">¿Hay que pagar mensualidad por la página?</h3>
      <div ref={partes} className="mt-8 grid gap-8 md:grid-cols-2 md:gap-14">
        {CASOS.map(({ uso, titulo, detalle }) => (
          <div key={uso}>
            <h4 className="titulo-3 flex items-start gap-3">
              <PuntoAlojamiento uso={uso} className="h-4 w-4" />
              {titulo}
            </h4>
            <p className="mt-3 max-w-[52ch] leading-relaxed text-foreground-muted">{detalle}</p>
          </div>
        ))}
      </div>
      <div className="mt-9 border-t border-border pt-6">
        <p className="max-w-[86ch] leading-relaxed text-foreground-muted">
          El nombre propio (.com o .com.co) es opcional y se paga cada año a la empresa que lo registra. Los
          servicios gratuitos son de otras empresas y tienen sus propias reglas y límites.
        </p>
      </div>
    </div>
  );
}
