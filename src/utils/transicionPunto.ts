import { prefiereMenosMovimiento } from "./movimiento";

interface DocumentoConTransicion {
  startViewTransition?: (cambio: () => void) => { finished: Promise<void> };
}

export interface PuntoDeOrigen {
  x: number;
  y: number;
}

export function puedeAbrirDesdePunto(): boolean {
  return (
    typeof document !== "undefined" &&
    typeof (document as DocumentoConTransicion).startViewTransition === "function" &&
    !prefiereMenosMovimiento()
  );
}

/**
 * Aplica un cambio de pantalla abriéndolo como un círculo desde `origen`.
 * `cambio` debe actualizar el DOM de forma síncrona (flushSync si es React).
 * Donde el navegador no lo soporte, el cambio ocurre igual, sin animación.
 */
export function abrirDesdePunto(origen: PuntoDeOrigen, cambio: () => void) {
  if (!puedeAbrirDesdePunto()) {
    cambio();
    return;
  }

  const { innerWidth: ancho, innerHeight: alto } = window;
  const radio = Math.hypot(
    Math.max(origen.x, ancho - origen.x),
    Math.max(origen.y, alto - origen.y)
  );

  const raiz = document.documentElement;
  raiz.style.setProperty("--vt-x", `${origen.x}px`);
  raiz.style.setProperty("--vt-y", `${origen.y}px`);
  raiz.style.setProperty("--vt-r", `${Math.ceil(radio)}px`);

  (document as DocumentoConTransicion)
    .startViewTransition!(cambio)
    // Otra navegación a mitad de camino cancela la animación; no es un error.
    .finished.catch(() => undefined);
}

/** Centro del elemento, o el lugar exacto del clic si vino del ratón. */
export function puntoDelEvento(
  evento: Pick<MouseEvent, "clientX" | "clientY">,
  elemento: Element
): PuntoDeOrigen {
  if (evento.clientX || evento.clientY) {
    return { x: evento.clientX, y: evento.clientY };
  }
  const caja = elemento.getBoundingClientRect();
  return { x: caja.left + caja.width / 2, y: caja.top + caja.height / 2 };
}
