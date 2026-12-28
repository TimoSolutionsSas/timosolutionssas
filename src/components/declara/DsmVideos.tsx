import { TituloSeccion } from "@/components/common/TituloSeccion";
import { CineVideo } from "@/components/common/CineVideo";
import { MiniaturaVideo } from "@/components/common/MiniaturaVideo";
import { VIDEOS_DECLARA } from "@/data/videos";
import { useEntrada } from "@/utils/entrada";
import { inclinar } from "@/utils/inclinacion";

export function DsmVideos() {
  const lista = useEntrada<HTMLUListElement>("sube", true);

  return (
    <section id="videos" className="bg-[#eef4fb] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <TituloSeccion className="tracking-normal max-w-[22ch] font-serif text-3xl font-semibold leading-tight text-[#071d42] sm:text-[38px]">
          Tu aliada a la hora de declarar
        </TituloSeccion>
        <p className="mt-4 max-w-[58ch] font-sans text-[17px] leading-relaxed text-[#3f5063]">
          Tres videos de menos de un minuto sobre lo que más preocupa: los papeles, la DIAN y tus datos.
        </p>

        <ul ref={lista} className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 sin-barra sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-7 sm:overflow-visible sm:px-0">
          {VIDEOS_DECLARA.map((video) => (
            <li key={video.src} {...inclinar(9)} className="se-inclina w-[74vw] max-w-[320px] shrink-0 snap-start sm:w-auto sm:max-w-none">
              <CineVideo
                video={video}
                etiqueta={`Ver el video ${video.titulo}, ${video.duracion}`}
                className="focus-ring group block w-full !rounded-[18px] text-left"
              >
                <MiniaturaVideo video={video} />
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
