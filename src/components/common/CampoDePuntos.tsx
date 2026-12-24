import { useEffect, useRef } from "react";
import { useSinMovimiento } from "@/utils/movimiento";
import { EVENTO_ONDA } from "@/utils/onda";
import { cn } from "@/utils/cn";

const PASO = 30;
const RADIO = 1.15;
const ALCANCE = 170;
/** Cuadros justos para un fondo: más solo cuando alguien mueve el puntero. */
const CUADRO_VIVO = 1000 / 30;
const CUADRO_CALMA = 1000 / 14;

/**
 * El punto de la marca hecho superficie: una trama que respira, crece cerca del
 * puntero y deja pasar una onda con cada clic. Toma el color del texto
 * (text-primary, text-white...). Quieta, es una trama de imprenta.
 */
export function CampoDePuntos({ className = "text-primary" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const quieto = useSinMovimiento();

  useEffect(() => {
    const lienzo = ref.current;
    const ctx = lienzo?.getContext("2d");
    if (!lienzo || !ctx) return;

    let ancho = 0;
    let alto = 0;
    let color = "";
    let cuadro = 0;
    let ultimo = 0;
    let visible = false;
    const raton = { x: -999, y: -999, fuerza: 0, dentro: false, mx: -999, my: -999 };
    let ondas: { x: number; y: number; desde: number }[] = [];

    function medir() {
      const densidad = Math.min(window.devicePixelRatio || 1, 1.5);
      ancho = lienzo!.clientWidth;
      alto = lienzo!.clientHeight;
      lienzo!.width = Math.round(ancho * densidad);
      lienzo!.height = Math.round(alto * densidad);
      ctx!.setTransform(densidad, 0, 0, densidad, 0, 0);
      color = getComputedStyle(lienzo!).color;
    }

    function pintar(ahora: number) {
      ctx!.clearRect(0, 0, ancho, alto);
      ctx!.fillStyle = color;
      const t = ahora / 1000;
      for (let y = PASO / 2; y < alto; y += PASO) {
        for (let x = PASO / 2; x < ancho; x += PASO) {
          const respiro = (Math.sin(x * 0.011 + y * 0.017 - t * 0.9) + 1) / 2;
          let crece = respiro * 0.75;
          let brillo = 0.13 + respiro * 0.13;
          let px = x;
          let py = y;

          if (raton.fuerza > 0.01) {
            const dx = x - raton.x;
            const dy = y - raton.y;
            const d = Math.hypot(dx, dy);
            if (d < ALCANCE) {
              const f = (1 - d / ALCANCE) ** 2 * raton.fuerza;
              crece += f * 4.6;
              brillo += f * 0.6;
              px += (dx / (d || 1)) * f * 9;
              py += (dy / (d || 1)) * f * 9;
            }
          }
          for (const o of ondas) {
            const edad = (ahora - o.desde) / 1000;
            const lejos = Math.abs(Math.hypot(x - o.x, y - o.y) - edad * 620);
            if (lejos < 80) {
              const f = (1 - lejos / 80) * Math.max(0, 1 - edad / 1.5);
              crece += f * 3.4;
              brillo += f * 0.45;
            }
          }

          ctx!.globalAlpha = Math.min(brillo, 0.85);
          ctx!.beginPath();
          ctx!.arc(px, py, RADIO + crece, 0, Math.PI * 2);
          ctx!.fill();
        }
      }
    }

    function ciclo(ahora: number) {
      cuadro = requestAnimationFrame(ciclo);
      const vivo = raton.dentro || raton.fuerza > 0.02 || ondas.length > 0;
      if (ahora - ultimo < (vivo ? CUADRO_VIVO : CUADRO_CALMA) - 2) return;
      ultimo = ahora;
      raton.fuerza += ((raton.dentro ? 1 : 0) - raton.fuerza) * 0.14;
      raton.x += (raton.mx - raton.x) * 0.28;
      raton.y += (raton.my - raton.y) * 0.28;
      ondas = ondas.filter((o) => ahora - o.desde < 1500);
      pintar(ahora);
    }

    function andar() {
      cancelAnimationFrame(cuadro);
      if (visible && !quieto) cuadro = requestAnimationFrame(ciclo);
    }

    function alMover(e: PointerEvent) {
      if (!visible || e.pointerType !== "mouse") return;
      const caja = lienzo!.getBoundingClientRect();
      raton.mx = e.clientX - caja.left;
      raton.my = e.clientY - caja.top;
      const dentro = raton.my > -40 && raton.my < caja.height + 40;
      if (dentro && !raton.dentro && raton.fuerza < 0.05) {
        raton.x = raton.mx;
        raton.y = raton.my;
      }
      raton.dentro = dentro;
    }

    function agregarOnda(x: number, y: number) {
      if (!visible) return;
      const caja = lienzo!.getBoundingClientRect();
      ondas = [...ondas.slice(-2), { x: x - caja.left, y: y - caja.top, desde: performance.now() }];
    }
    const alPulsar = (e: PointerEvent) => agregarOnda(e.clientX, e.clientY);
    const alLlegarOnda = (e: Event) => {
      const { x, y } = (e as CustomEvent<{ x: number; y: number }>).detail;
      agregarOnda(x, y);
    };

    function repintar() {
      medir();
      pintar(quieto ? 0 : performance.now());
    }

    const tamano = new ResizeObserver(repintar);
    tamano.observe(lienzo);
    // El color cambia con el tema claro u oscuro.
    const tema = new MutationObserver(repintar);
    tema.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const vista = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting;
      andar();
    });
    vista.observe(lienzo);

    if (!quieto) {
      window.addEventListener("pointermove", alMover, { passive: true });
      window.addEventListener("pointerdown", alPulsar, { passive: true });
      window.addEventListener(EVENTO_ONDA, alLlegarOnda);
    }
    return () => {
      cancelAnimationFrame(cuadro);
      tamano.disconnect();
      tema.disconnect();
      vista.disconnect();
      window.removeEventListener("pointermove", alMover);
      window.removeEventListener("pointerdown", alPulsar);
      window.removeEventListener(EVENTO_ONDA, alLlegarOnda);
    };
  }, [quieto]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 h-full w-full", className)}
    />
  );
}
