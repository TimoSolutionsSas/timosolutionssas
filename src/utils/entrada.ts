import { useEffect, useLayoutEffect, useRef } from "react";
import { prefiereMenosMovimiento } from "./movimiento";

/** useLayoutEffect avisa en consola durante el pre-renderizado. */
export const useEfectoVisual = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * sube: aparece desde abajo. titulo: sale de su propia línea de base.
 * punto: se abre como círculo.
 */
export type TipoEntrada = "sube" | "titulo" | "punto";

const CUADROS: Record<TipoEntrada, Keyframe[]> = {
  sube: [
    { opacity: 0, transform: "translateY(44px)" },
    { opacity: 1, transform: "none" },
  ],
  titulo: [
    { clipPath: "inset(0 -4% 100% -4%)", transform: "translateY(85%)" },
    { clipPath: "inset(-15% -4% -20% -4%)", transform: "none" },
  ],
  punto: [{ clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)" }],
};

const ESCALON = 85;

let observador: IntersectionObserver | null = null;

function entrar(el: HTMLElement, turno: number) {
  const tipo = (el.dataset.entra as TipoEntrada) ?? "sube";
  const quieto = prefiereMenosMovimiento();
  const espera = quieto ? 0 : turno * ESCALON;
  el.style.setProperty("--entra-espera", `${espera}ms`);
  delete el.dataset.entra;
  el.animate(quieto ? [{ opacity: 0 }, { opacity: 1 }] : CUADROS[tipo], {
    duration: quieto ? 350 : tipo === "punto" ? 1000 : 850,
    delay: espera,
    easing: tipo === "punto" ? "cubic-bezier(.72,0,.18,1)" : "cubic-bezier(.16,1,.3,1)",
    fill: "backwards",
  });
}

function vigilante(): IntersectionObserver {
  observador ??= new IntersectionObserver(
    (entradas, obs) => {
      // Lo que aparece a la vez entra escalonado, en el orden en que se lee.
      entradas
        .filter((e) => e.isIntersecting)
        .forEach((e, turno) => {
          obs.unobserve(e.target);
          entrar(e.target as HTMLElement, turno);
        });
    },
    { rootMargin: "0px 0px -9% 0px" }
  );
  return observador;
}

/**
 * Anima el elemento (o cada uno de sus hijos) la primera vez que se llega a él.
 * Solo esconde lo que está por debajo de la pantalla al montar: lo que ya se ve
 * se queda como está, y sin JavaScript no se esconde nada.
 */
export function useEntrada<T extends HTMLElement>(tipo: TipoEntrada = "sube", hijos = false) {
  const ref = useRef<T>(null);

  useEfectoVisual(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const piezas = (hijos ? Array.from(el.children) : [el]) as HTMLElement[];
    const borde = window.innerHeight * 0.95;
    const pendientes = piezas.filter((p) => p.getBoundingClientRect().top > borde);
    pendientes.forEach((p) => {
      p.dataset.entra = tipo;
      vigilante().observe(p);
    });

    return () =>
      pendientes.forEach((p) => {
        observador?.unobserve(p);
        delete p.dataset.entra;
      });
  }, [tipo, hijos]);

  return ref;
}
