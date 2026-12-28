interface ConexionNavegador {
  saveData?: boolean;
  effectiveType?: string;
}

/** El visitante pidió ahorrar datos o su conexión es lenta (no todos los navegadores lo dicen). */
function conexionLimitada(): boolean {
  const conexion = (navigator as Navigator & { connection?: ConexionNavegador }).connection;
  return Boolean(conexion?.saveData || (conexion?.effectiveType && conexion.effectiveType !== "4g"));
}

const liviano = (src: string) => src.replace(/\.mp4$/, "-720.mp4");

/** Para el video que se abre a pantalla completa: Full HD, salvo en conexiones limitadas. */
export function videoFullHd(src: string): string {
  return conexionLimitada() ? liviano(src) : src;
}

/**
 * Para los clips de la página. Los videos de 1080 px tienen una versión de 720 junto a ellos (nombre-720.mp4).
 * Se entrega la liviana cuando la pantalla no alcanza a mostrar la diferencia:
 * se ve igual y no traba equipos modestos u ocupados.
 *
 * @param ancho Ancho en pantalla, en píxeles CSS.
 */
export function videoSegunPantalla(src: string, ancho: number): string {
  const necesita = ancho * (window.devicePixelRatio || 1);
  return conexionLimitada() || necesita <= 800 ? liviano(src) : src;
}
