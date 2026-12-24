import { FiPause, FiPlay } from "react-icons/fi";
import { VOCES } from "@/data/videos";
import { useEntrada } from "@/utils/entrada";
import { useVoz } from "./useVoz";

/** Alturas fijas (de 0 a 1) para que el dibujo de la voz no cambie al recargar. */
const ONDA = [0.3, 0.55, 0.9, 0.6, 1, 0.45, 0.75, 0.35, 0.85, 0.5, 0.95, 0.4, 0.65, 0.3];

/** Las voces de los videos, para escuchar antes de escoger. */
export function Voces() {
  const { sonando, alternar } = useVoz();
  const lista = useEntrada<HTMLUListElement>("sube", true);

  return (
    <ul ref={lista} className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
      {VOCES.map((v) => {
        const activa = sonando === v.id;
        return (
          <li key={v.id} className="border-t border-border">
            <button
              type="button"
              onClick={() => alternar(v.id)}
              aria-pressed={activa}
              aria-label={`${activa ? "Detener" : "Escuchar"} la voz ${v.nombre.toLowerCase()}. ${v.uso}`}
              data-sonando={activa}
              className="focus-ring group flex w-full items-center gap-4 py-5 text-left"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-action text-white transition-transform duration-300 group-hover:scale-105">
                {activa ? <FiPause size={21} aria-hidden /> : <FiPlay size={21} className="ml-0.5" aria-hidden />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-lg font-semibold">{v.nombre}</span>
                  <span className="text-[15px] text-foreground-muted">{v.uso}</span>
                </span>
                <span aria-hidden className="mt-2 flex h-6 items-center gap-[3px]">
                  {ONDA.map((alto, i) => (
                    <span
                      key={i}
                      style={{ height: `${alto * 100}%`, animationDelay: `${(i % 5) * -0.13}s` }}
                      className="barra-voz w-[5px] rounded-full bg-primary/60 group-data-[sonando=true]:bg-primary"
                    />
                  ))}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
