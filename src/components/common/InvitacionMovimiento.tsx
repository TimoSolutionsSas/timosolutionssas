import { FiPlay } from "react-icons/fi";
import { elegirMovimiento, useInvitarMovimiento } from "@/utils/movimiento";
import { cn } from "@/utils/cn";
import { clasesBoton } from "./clasesBoton";

/**
 * Hay equipos que piden menos movimiento sin que su dueño lo sepa (en Windows
 * basta con apagar las animaciones). La página lo respeta, pero lo dice y deja
 * cambiarlo ahí mismo. No vuelve a salir después de escoger.
 */
export function InvitacionMovimiento({ flotante = false }: { flotante?: boolean }) {
  if (!useInvitarMovimiento()) return null;

  return (
    <section
      aria-label="Movimiento de la página"
      className={cn(
        "border-border bg-background-alt text-foreground",
        flotante
          ? "fixed bottom-4 left-4 right-4 z-40 rounded-[14px] border shadow-card-hover sm:right-auto"
          : "border-b"
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] leading-snug",
          flotante ? "p-4" : "container-page justify-center py-1"
        )}
      >
        <p>Ves esta página quieta porque tu equipo tiene apagadas las animaciones.</p>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => elegirMovimiento(true)}
            className={clasesBoton("primary", "sm", "!min-h-9 !py-1")}
          >
            <FiPlay size={14} aria-hidden />
            Verla en movimiento
          </button>
          <button
            type="button"
            onClick={() => elegirMovimiento(false)}
            className={clasesBoton("ghost", "sm", "!min-h-9 !py-1")}
          >
            Dejarla quieta
          </button>
        </div>
      </div>
    </section>
  );
}
