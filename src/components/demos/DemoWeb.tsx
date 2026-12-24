import { assetUrl } from "@/utils/assetUrl";

/** Ventana de navegador con un trabajo real del sitio: el portátil en 3D. */
export function DemoWeb() {
  return (
    <div className="flex h-full items-center bg-[#cfe0f4] p-5 sm:p-8">
      <figure className="w-full">
        <div className="overflow-hidden rounded-[12px] border border-[#0b2f6b]/20 bg-white shadow-[0_30px_60px_-30px_rgba(11,47,107,0.55)]">
          <div className="flex items-center gap-3 border-b border-[#0b2f6b]/10 bg-[#f2f6fb] px-4 py-2.5">
            <span aria-hidden className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-2.5 w-2.5 rounded-full bg-[#0b2f6b]/20" />
              ))}
            </span>
            <span className="truncate rounded-md bg-white px-3 py-0.5 text-[13px] text-[#3d5273]">
              timosolutionssas.com/laptop-3d
            </span>
          </div>
          <img
            src={assetUrl("/images/trabajos/portatil-3d.webp")}
            alt="Portátil abierto por capas en 3D, con cada pieza señalada"
            loading="lazy"
            decoding="async"
            width={1280}
            height={720}
            className="aspect-video w-full object-cover"
          />
        </div>
        <figcaption className="mt-4 text-[15px] leading-snug text-[#24406a]">
          Un portátil en 3D que se gira y se explora por piezas.
        </figcaption>
      </figure>
    </div>
  );
}
