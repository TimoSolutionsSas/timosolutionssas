import { TituloSeccion } from "@/components/common/TituloSeccion";
import { FiPlay } from "react-icons/fi";
import { CineVideo } from "@/components/common/CineVideo";
import { VIDEOS_DECLARA } from "@/data/videos";
import { assetUrl } from "@/utils/assetUrl";
import { useEntrada } from "@/utils/entrada";
import { inclinar } from "@/utils/inclinacion";

export function DsmVideos() {
  const lista = useEntrada<HTMLUListElement>("sube", true);

  return (
    <section id="videos" className="bg-[#eef4fb] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <TituloSeccion className="tracking-normal max-w-[22ch] font-serif text-3xl font-semibold leading-tight text-[#071d42] sm:text-[38px]">
          Míralo en menos de un minuto
        </TituloSeccion>
        <p className="mt-4 max-w-[58ch] font-sans text-[17px] leading-relaxed text-[#3f5063]">
          Tres videos cortos sobre lo que más preocupa: los papeles, la DIAN y tus datos.
        </p>

        <ul ref={lista} className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 sin-barra sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-7 sm:overflow-visible sm:px-0">
          {VIDEOS_DECLARA.map((video) => (
            <li key={video.src} {...inclinar(9)} className="se-inclina w-[74vw] max-w-[320px] shrink-0 snap-start sm:w-auto sm:max-w-none">
              <CineVideo
                video={video}
                etiqueta={`Ver el video ${video.titulo}, ${video.duracion}`}
                className="focus-ring group block w-full !rounded-[18px] text-left"
              >
                <span className="relative block aspect-[9/14] overflow-hidden rounded-[18px] bg-[#071d42] shadow-[0_36px_60px_-36px_rgba(7,29,66,0.9)]">
                  <img
                    src={assetUrl(video.poster)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-4 left-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1668d6] text-white transition-transform duration-300 group-hover:scale-110">
                    <FiPlay size={21} className="ml-0.5" aria-hidden />
                  </span>
                  <span className="absolute bottom-7 right-4 rounded-md bg-[#071d42]/85 px-2 py-0.5 font-sans text-[14px] font-semibold tabular-nums text-white">
                    {video.duracion}
                  </span>
                </span>
                <span className="mt-4 block font-serif text-[21px] font-semibold leading-snug text-[#071d42]">
                  {video.titulo}
                </span>
                <span className="mt-1 block font-sans text-[16px] leading-relaxed text-[#3f5063]">
                  {video.resumen}
                </span>
              </CineVideo>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
