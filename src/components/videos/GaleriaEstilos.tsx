import { useRef } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { BotonPausa } from "@/components/common/BotonPausa";
import { ClipEnBucle } from "@/components/common/ClipEnBucle";
import { ESTILOS } from "@/data/videos";

/** Tira de estilos. Se arrastra en celular; en computador también con flechas. */
export function GaleriaEstilos() {
  const tira = useRef<HTMLUListElement>(null);

  function mover(sentido: 1 | -1) {
    const el = tira.current;
    if (!el) return;
    el.scrollBy({ left: sentido * el.clientWidth * 0.7, behavior: "smooth" });
  }

  const claseFlecha =
    "focus-ring flex h-12 w-12 items-center justify-center !rounded-full border border-foreground/25 transition-colors hover:border-primary hover:text-primary";

  return (
    <div>
      <div className="overflow-x-clip">
        <ul
          ref={tira}
          tabIndex={0}
          aria-label="Estilos de video"
          className="sin-barra focus-ring flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-1 sm:scroll-px-8 sm:gap-5 sm:px-8 xl:scroll-px-[calc((100vw-1176px)/2)] xl:px-[calc((100vw-1176px)/2)]"
        >
          {ESTILOS.map((e) => (
            <li key={e.id} className="w-[62vw] max-w-[250px] shrink-0 snap-start">
              <div className="aspect-[9/16] overflow-hidden rounded-[18px] bg-background-alt">
                <ClipEnBucle
                  src={`/videos/estilos/${e.id}.mp4`}
                  poster={`/images/posters/estilo-${e.id}.webp`}
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{e.nombre}</h3>
              <p className="mt-0.5 text-foreground-muted">{e.idealPara}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="container-page mt-6 flex items-center justify-between">
        <BotonPausa className="-ml-3" />
        <div className="flex gap-2">
          <button type="button" onClick={() => mover(-1)} aria-label="Estilos anteriores" className={claseFlecha}>
            <FiArrowLeft size={20} />
          </button>
          <button type="button" onClick={() => mover(1)} aria-label="Más estilos" className={claseFlecha}>
            <FiArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
