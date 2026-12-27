import { ALOJAMIENTO } from "@/config/alojamiento";
import type { UsoWeb } from "@/types/product";
import { cn } from "@/utils/cn";

/**
 * El punto de la marca como señal: lleno si la página puede publicarse sin pago
 * mensual, vacío si falta confirmarlo. Siempre va junto al texto que lo dice.
 */
export function PuntoAlojamiento({ uso, className }: { uso: UsoWeb; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "mt-[0.35em] h-3 w-3 shrink-0 rounded-full border-2 border-primary",
        ALOJAMIENTO[uso].gratuito && "bg-primary",
        className
      )}
    />
  );
}
