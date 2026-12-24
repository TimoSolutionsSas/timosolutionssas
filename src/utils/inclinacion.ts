import type { PointerEvent } from "react";
import { prefiereMenosMovimiento } from "./movimiento";

/**
 * Inclina el elemento hacia el puntero, como una lámina que se sostiene en la
 * mano. Se usa junto con la clase "se-inclina", que suaviza el movimiento.
 */
export function inclinar(grados = 7) {
  return {
    onPointerMove(e: PointerEvent<HTMLElement>) {
      if (e.pointerType !== "mouse" || prefiereMenosMovimiento()) return;
      const caja = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - caja.left) / caja.width - 0.5;
      const y = (e.clientY - caja.top) / caja.height - 0.5;
      e.currentTarget.style.transform = `perspective(1000px) rotateX(${(-y * grados).toFixed(2)}deg) rotateY(${(x * grados).toFixed(2)}deg)`;
    },
    onPointerLeave(e: PointerEvent<HTMLElement>) {
      e.currentTarget.style.transform = "";
    },
  };
}
