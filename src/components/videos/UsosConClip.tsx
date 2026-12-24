import { useState, type CSSProperties } from "react";
import { ClipEnBucle } from "@/components/common/ClipEnBucle";
import { TituloSeccion } from "@/components/common/TituloSeccion";
import { ESTILOS } from "@/data/videos";
import { useEntrada } from "@/utils/entrada";
import { cn } from "@/utils/cn";

/** Un estilo que le va bien a cada uso, en el orden de `usos`. */
const CLIPS = ["cartel", "personajes", "papel", "dibujo", "explicativo", "plastilina"];

interface UsosConClipProps {
  titulo: string;
  usos: { titulo: string; detalle: string }[];
}

/** Para qué se piden los videos: al pasar por cada uso se abre un ejemplo. */
export function UsosConClip({ titulo, usos }: UsosConClipProps) {
  const [{ actual, previo }, setMuestra] = useState({ actual: 0, previo: 0 });
  const lista = useEntrada<HTMLUListElement>("sube", true);
  const estilo = ESTILOS.find((e) => e.id === CLIPS[actual]);

  function mostrar(i: number) {
    setMuestra((m) => (m.actual === i ? m : { actual: i, previo: m.actual }));
  }

  return (
    <div className="container-page grid items-center gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
      <div>
        <TituloSeccion>{titulo}</TituloSeccion>
        <ul ref={lista} className="mt-8">
          {usos.map((uso, i) => (
            <li key={uso.titulo} className="regla">
              <button
                type="button"
                aria-pressed={i === actual}
                onClick={() => mostrar(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && mostrar(i)}
                onFocus={() => mostrar(i)}
                className="focus-ring group block w-full py-5 text-left"
              >
                <span
                  className={cn(
                    "block text-xl font-semibold leading-snug transition-[color,transform] duration-300",
                    i === actual ? "translate-x-3 text-primary" : "group-hover:translate-x-3"
                  )}
                >
                  {uso.titulo}
                </span>
                <span className="mt-1.5 block max-w-[58ch] leading-relaxed text-foreground-muted">{uso.detalle}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <figure className="mx-auto w-full max-w-[290px]">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[22px] bg-secondary shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
          {CLIPS.map((id, i) => (
            <div
              key={id}
              style={{ "--punto-x": "0%", "--punto-y": `${10 + i * 16}%` } as CSSProperties}
              className={cn(
                "absolute inset-0",
                i === actual && "z-[2]",
                i === actual && actual !== previo && "se-abre",
                i === previo && i !== actual && "z-[1]",
                i !== actual && i !== previo && "invisible"
              )}
            >
              <ClipEnBucle
                src={`/videos/estilos/${id}.mp4`}
                poster={`/images/posters/estilo-${id}.webp`}
                activo={i === actual}
              />
            </div>
          ))}
        </div>
        <figcaption className="mt-4 text-center text-foreground-muted">Estilo: {estilo?.nombre.toLowerCase()}</figcaption>
      </figure>
    </div>
  );
}
