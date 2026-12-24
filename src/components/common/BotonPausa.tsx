import { FiPause, FiPlay } from "react-icons/fi";
import { alternarMovimiento, useMovimientoEnPausa } from "@/utils/movimiento";
import { cn } from "@/utils/cn";

/** Pausa o activa el movimiento en todo el sitio, y lo recuerda. */
export function BotonPausa({ className }: { className?: string }) {
  const enPausa = useMovimientoEnPausa();
  return (
    <button
      type="button"
      onClick={alternarMovimiento}
      className={cn(
        "focus-ring inline-flex min-h-10 items-center gap-2 !rounded-[10px] px-3 text-[15px] font-medium text-foreground-muted transition-colors hover:text-foreground",
        className
      )}
    >
      {enPausa ? <FiPlay size={15} aria-hidden /> : <FiPause size={15} aria-hidden />}
      {enPausa ? "Activar movimiento" : "Pausar movimiento"}
    </button>
  );
}
