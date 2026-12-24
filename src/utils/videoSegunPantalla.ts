interface ConexionNavegador {
  saveData?: boolean;
}

/**
 * Los videos de 1080 px tienen una versión de 720 junto a ellos (nombre-720.mp4).
 * Se entrega la liviana cuando la pantalla no alcanza a mostrar la diferencia:
 * se ve igual y no traba equipos modestos u ocupados.
 *
 * @param ancho Ancho en pantalla, en píxeles CSS.
 */
export function videoSegunPantalla(src: string, ancho: number): string {
  const conexion = (navigator as Navigator & { connection?: ConexionNavegador }).connection;
  const necesita = ancho * (window.devicePixelRatio || 1);
  return conexion?.saveData || necesita <= 800 ? src.replace(/\.mp4$/, "-720.mp4") : src;
}
