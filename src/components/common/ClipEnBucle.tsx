import { useEffect, useRef } from "react";
import { assetUrl } from "@/utils/assetUrl";
import { useMovimientoEnPausa } from "@/utils/movimiento";
import { cn } from "@/utils/cn";

interface ClipEnBucleProps {
  src: string;
  poster: string;
  /** Qué se ve. Vacío si el texto de al lado ya lo dice. */
  descripcion?: string;
  className?: string;
}

/**
 * Video corto, mudo y en bucle. Solo se descarga y se reproduce mientras se ve
 * en pantalla, y se queda en su imagen fija si el visitante pausó el
 * movimiento o su sistema pide menos animaciones.
 */
export function ClipEnBucle({ src, poster, descripcion = "", className }: ClipEnBucleProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const enPausa = useMovimientoEnPausa();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (enPausa) {
      video.pause();
      return;
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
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
  }, [enPausa]);

  return (
    <video
      ref={ref}
      src={assetUrl(src)}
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
