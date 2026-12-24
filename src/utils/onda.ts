export const EVENTO_ONDA = "timo:onda";

/** Lanza una onda en los campos de puntos visibles, desde un lugar de la pantalla. */
export function lanzarOnda(x: number, y: number) {
  window.dispatchEvent(new CustomEvent(EVENTO_ONDA, { detail: { x, y } }));
}
