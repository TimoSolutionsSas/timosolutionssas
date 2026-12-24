import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";
import { assetUrl } from "@/utils/assetUrl";
import { puntoDelEvento } from "@/utils/transicionPunto";
import { videoSegunPantalla } from "@/utils/videoSegunPantalla";

export interface VideoParaCine {
  src: string;
  poster: string;
  titulo: string;
}

interface CineVideoProps {
  video: VideoParaCine;
  className?: string;
  children: ReactNode;
  /** Nombre accesible del botón, si el contenido no alcanza a decirlo. */
  etiqueta?: string;
}

/**
 * Botón que abre un video vertical, con sonido, a pantalla completa. Usa
 * <dialog>: el navegador se encarga de Escape, del foco y de dejar quieto lo
 * que queda detrás. Se abre como un punto desde el lugar del clic.
 */
export function CineVideo({ video, className, children, etiqueta }: CineVideoProps) {
  const [abierto, setAbierto] = useState(false);
  const dialogo = useRef<HTMLDialogElement>(null);
  const origen = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = dialogo.current;
    if (!abierto || !el) return;

    el.style.setProperty("--punto-x", `${origen.current.x}px`);
    el.style.setProperty("--punto-y", `${origen.current.y}px`);
    el.showModal();

    const desplazamiento = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = desplazamiento;
    };
  }, [abierto]);

  function abrir(evento: MouseEvent<HTMLButtonElement>) {
    origen.current = puntoDelEvento(evento, evento.currentTarget);
    setAbierto(true);
  }

  return (
    <>
      <button type="button" onClick={abrir} aria-label={etiqueta} className={className}>
        {children}
      </button>

      {abierto &&
        createPortal(
          <dialog
            ref={dialogo}
            aria-label={video.titulo}
            className="cine sobre-oscuro"
            onClose={() => setAbierto(false)}
            onClick={(e) => e.target === e.currentTarget && dialogo.current?.close()}
          >
            <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-3 p-3 sm:p-6">
              <div className="pointer-events-auto flex w-full max-w-[1100px] items-center justify-between gap-4">
                <p className="titulo-3">{video.titulo}</p>
                <button
                  type="button"
                  onClick={() => dialogo.current?.close()}
                  className="focus-ring inline-flex min-h-11 items-center gap-2 !rounded-[10px] border border-white/30 px-4 font-semibold hover:border-white"
                >
                  <FiX size={18} aria-hidden />
                  Cerrar
                </button>
              </div>
              <video
                src={assetUrl(
                  videoSegunPantalla(video.src, Math.min(window.innerWidth, (window.innerHeight * 9) / 16))
                )}
                poster={assetUrl(video.poster)}
                controls
                autoPlay
                playsInline
                className="pointer-events-auto aspect-[9/16] min-h-0 max-w-full flex-1 rounded-[14px] bg-black object-contain"
              />
            </div>
          </dialog>,
          document.body
        )}
    </>
  );
}
