import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { BotonPausa } from "@/components/common/BotonPausa";
import { ClipEnBucle } from "@/components/common/ClipEnBucle";
import { ESTILOS } from "@/data/videos";
import { useMovimientoEnPausa } from "@/utils/movimiento";
import { cn } from "@/utils/cn";

const TOTAL = ESTILOS.length;
const CADA = 4500;

/** Distancia más corta al del centro: el carrusel da la vuelta. */
function distancia(i: number, centro: number) {
  const d = (((i - centro) % TOTAL) + TOTAL) % TOTAL;
  return d > TOTAL / 2 ? d - TOTAL : d;
}

function posicion(d: number): CSSProperties {
  const lejos = Math.abs(d);
  return {
    // Cada lámina se aleja, gira hacia el centro y se mete detrás de la anterior.
    transform: `translateX(-50%) translateX(${d * 74 - Math.sign(d) * Math.max(0, lejos - 1) * 13}%) translateZ(${-lejos * 130}px) rotateY(${Math.max(-2, Math.min(2, d)) * -19}deg)`,
    zIndex: 10 - lejos,
    opacity: lejos > 3 ? 0 : 1,
    pointerEvents: lejos > 3 ? "none" : undefined,
  };
}

/**
 * Estilos de video en un carrusel con profundidad. Avanza solo hasta que
 * alguien lo toca; se mueve con las flechas, arrastrando o tocando una lámina.
 * Solo andan el del centro y sus vecinos, para no trabar el equipo.
 */
export function GaleriaEstilos() {
  const [centro, setCentro] = useState(2);
  const [tocado, setTocado] = useState(false);
  const [aLaVista, setALaVista] = useState(false);
  const enPausa = useMovimientoEnPausa();
  const escenario = useRef<HTMLDivElement>(null);
  const arrastre = useRef<{ x: number; movio: boolean } | null>(null);

  useEffect(() => {
    const el = escenario.current;
    if (!el) return;
    const observador = new IntersectionObserver(([e]) => setALaVista(e.isIntersecting), { threshold: 0.4 });
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  useEffect(() => {
    if (enPausa || tocado || !aLaVista) return;
    const reloj = setTimeout(() => setCentro((c) => (c + 1) % TOTAL), CADA);
    return () => clearTimeout(reloj);
  }, [centro, enPausa, tocado, aLaVista]);

  function ir(i: number) {
    setTocado(true);
    setCentro(((i % TOTAL) + TOTAL) % TOTAL);
  }

  function alSoltar(e: PointerEvent) {
    const inicio = arrastre.current;
    if (!inicio) return;
    const recorrido = e.clientX - inicio.x;
    if (Math.abs(recorrido) > 40) {
      inicio.movio = true;
      ir(centro - Math.sign(recorrido) * Math.max(1, Math.round(Math.abs(recorrido) / 220)));
    }
  }

  const estilo = ESTILOS[centro];
  const claseFlecha =
    "focus-ring se-llena flex h-12 w-12 shrink-0 items-center justify-center !rounded-full border border-foreground/25 transition-colors [--llena:rgb(var(--color-action))] hover:text-white";

  return (
    <div role="group" aria-roledescription="carrusel" aria-label="Estilos de video" className="overflow-x-clip">
      <div
        ref={escenario}
        onPointerDown={(e) => (arrastre.current = { x: e.clientX, movio: false })}
        onPointerUp={alSoltar}
        onPointerCancel={() => (arrastre.current = null)}
        className="relative h-[calc(var(--lamina)*16/9)] cursor-grab touch-pan-y select-none [--lamina:min(58vw,290px)] [perspective:1300px] active:cursor-grabbing"
      >
        <ul className="absolute inset-0 [transform-style:preserve-3d]">
          {ESTILOS.map((e, i) => {
            const d = distancia(i, centro);
            return (
              <li
                key={e.id}
                style={posicion(d)}
                className="lamina absolute left-1/2 top-0 h-full w-[var(--lamina)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(.3,.1,.1,1)]"
              >
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label={`${e.nombre}: ${e.idealPara}`}
                  onClick={() => !arrastre.current?.movio && ir(i)}
                  className="relative block h-full w-full overflow-hidden rounded-[20px] bg-background-alt shadow-[0_40px_70px_-35px_rgba(0,0,0,0.7)]"
                >
                  <ClipEnBucle
                    src={`/videos/estilos/${e.id}.mp4`}
                    poster={`/images/posters/estilo-${e.id}.webp`}
                    activo={Math.abs(d) <= 1}
                    className="pointer-events-none"
                  />
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-0 bg-[#04101f] transition-opacity duration-700",
                      d === 0 ? "opacity-0" : Math.abs(d) === 1 ? "opacity-30" : "opacity-60"
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="container-page mt-8 flex flex-col items-center gap-5">
        <div className="flex w-full max-w-[560px] items-center justify-between gap-4">
          <button type="button" onClick={() => ir(centro - 1)} aria-label="Estilo anterior" className={claseFlecha}>
            <FiArrowLeft size={20} />
          </button>
          <div aria-live={tocado ? "polite" : "off"} className="overflow-hidden text-center">
            <div key={estilo.id} data-activa="true">
              <h3 className="llega titulo-3 !text-[clamp(1.35rem,2.2vw,1.8rem)]">{estilo.nombre}</h3>
              <p style={{ "--llega": "0.08s" } as CSSProperties} className="llega mt-1 text-foreground-muted">
                {estilo.idealPara}
              </p>
            </div>
          </div>
          <button type="button" onClick={() => ir(centro + 1)} aria-label="Estilo siguiente" className={claseFlecha}>
            <FiArrowRight size={20} />
          </button>
        </div>
        <BotonPausa />
      </div>
    </div>
  );
}
