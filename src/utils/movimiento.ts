import { useSyncExternalStore } from "react";

/**
 * Interruptor único del movimiento del sitio: videos en bucle, transiciones y
 * animaciones. Si nadie lo ha tocado manda el sistema operativo ("reducir
 * movimiento"); si el visitante elige, manda su elección y se recuerda. La
 * lectura inicial también está en index.html, para que valga desde el primer
 * pintado.
 */

type Aviso = () => void;

const CLAVE = "timo-movimiento";
const avisos = new Set<Aviso>();

/** true: quiere movimiento. false: lo pausó. null: no ha elegido. */
let eleccion: boolean | null | undefined;

function leerEleccion(): boolean | null {
  if (eleccion === undefined) {
    try {
      const guardada = window.localStorage.getItem(CLAVE);
      eleccion = guardada === "si" ? true : guardada === "no" ? false : null;
    } catch {
      eleccion = null;
    }
  }
  return eleccion;
}

export function prefiereMenosMovimiento(): boolean {
  if (typeof window === "undefined") return false;
  const elegido = leerEleccion();
  if (elegido !== null) return !elegido;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function buclesEnPausa(): boolean {
  if (prefiereMenosMovimiento()) return true;
  if (leerEleccion()) return false;
  // Con el ahorro de datos activo, los videos esperan a que alguien los pida.
  const conexion = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(conexion?.saveData);
}

function suscribir(aviso: Aviso) {
  avisos.add(aviso);
  return () => avisos.delete(aviso);
}

export function elegirMovimiento(conMovimiento: boolean) {
  eleccion = conMovimiento;
  try {
    window.localStorage.setItem(CLAVE, eleccion ? "si" : "no");
  } catch {
    // Sin almacenamiento, la elección dura lo que dure la visita.
  }
  document.documentElement.toggleAttribute("data-quieto", !eleccion);
  avisos.forEach((aviso) => aviso());
}

export function alternarMovimiento() {
  elegirMovimiento(buclesEnPausa());
}

function convieneInvitar(): boolean {
  return leerEleccion() === null && prefiereMenosMovimiento();
}

/** true cuando el sistema apagó el movimiento y el visitante no ha escogido. */
export function useInvitarMovimiento(): boolean {
  return useSyncExternalStore(suscribir, convieneInvitar, () => false);
}

/** true cuando los bucles deben estar quietos. En el servidor, quietos. */
export function useMovimientoEnPausa(): boolean {
  return useSyncExternalStore(suscribir, buclesEnPausa, () => true);
}

/** true cuando no debe haber animaciones ni transiciones. */
export function useSinMovimiento(): boolean {
  return useSyncExternalStore(suscribir, prefiereMenosMovimiento, () => false);
}
