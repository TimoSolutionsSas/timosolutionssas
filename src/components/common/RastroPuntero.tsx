import { useEffect } from "react";

/**
 * Le dice a cada elemento con la clase "se-llena" por dónde entró o salió el
 * puntero, para que su color se abra y se cierre desde ese lugar.
 */
export function RastroPuntero() {
  useEffect(() => {
    function anotar(evento: PointerEvent) {
      if (!(evento.target instanceof Element)) return;
      const el = evento.target.closest<HTMLElement>(".se-llena");
      if (!el) return;
      const otro = evento.relatedTarget;
      if (otro instanceof Node && el.contains(otro)) return;
      const caja = el.getBoundingClientRect();
      el.style.setProperty("--px", `${evento.clientX - caja.left}px`);
      el.style.setProperty("--py", `${evento.clientY - caja.top}px`);
    }
    document.addEventListener("pointerover", anotar, { passive: true });
    document.addEventListener("pointerout", anotar, { passive: true });
    return () => {
      document.removeEventListener("pointerover", anotar);
      document.removeEventListener("pointerout", anotar);
    };
  }, []);

  return null;
}
