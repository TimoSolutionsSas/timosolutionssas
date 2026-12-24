import { useEffect, useRef } from "react";
import { assetUrl } from "@/utils/assetUrl";
import { useMovimientoEnPausa } from "@/utils/movimiento";
import { videoSegunPantalla } from "@/utils/videoSegunPantalla";
import { cn } from "@/utils/cn";

interface ClipEnBucleProps {
  src: string;
  poster: string;
  /** Qué se ve. Vacío si el texto de al lado ya lo dice. */
  descripcion?: string;
  /** Hay una versión de 720 px junto al archivo. */
  conLiviano?: boolean;
  /** Permite tener varios en pantalla y que solo anden los que se miran. */
  activo?: boolean;
  className?: string;
}

/**
 * Video corto, mudo y en bucle. Solo se descarga y se reproduce mientras se ve
 * en pantalla, y se queda en su imagen fija si el visitante pausó el
 * movimiento o su sistema pide menos animaciones.
 */
export function ClipEnBucle({
  src,
  poster,
  descripcion = "",
  conLiviano = false,
  activo = true,
  className,
}: ClipEnBucleProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const cargado = useRef("");
  const enPausa = useMovimientoEnPausa();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (enPausa || !activo) {
      video.pause();
      return;
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          if (cargado.current !== src) {
            cargado.current = src;
            video.src = assetUrl(conLiviano ? videoSegunPantalla(src, video.clientWidth) : src);
          }
          // El navegador puede negarse (ahorro de batería): queda la imagen.
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );
    observador.observe(video);
    return () => observador.disconnect();
  }, [enPausa, activo, src, conLiviano]);

  return (
    <video
      ref={ref}
      poster={assetUrl(poster)}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      tabIndex={-1}
      aria-hidden={descripcion ? undefined : true}
      aria-label={descripcion || undefined}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}
