import { CineVideo } from "@/components/common/CineVideo";
import { MiniaturaVideo } from "@/components/common/MiniaturaVideo";
import { TituloSeccion } from "@/components/common/TituloSeccion";
import { SITE } from "@/config/site";
import { VIDEO_EXOGENA } from "@/data/videos";
import { useEntrada } from "@/utils/entrada";
import { inclinar } from "@/utils/inclinacion";

/** Del 2 al 4 son los pasos de la prueba gratuita ("¿Cómo descargo mi exógena?"): si cambia la DIAN, cambian los dos. */
const PASOS = [
  "Entra a dian.gov.co escribiendo tú mismo la dirección: así evitas las páginas falsas.",
  "Elige «A nombre propio» y entra con tu documento y tu contraseña de la DIAN.",
  "Entra a «Consultar información exógena», acepta las condiciones y elige el año que vas a declarar.",
  "Toca «Consultar» y luego «Guardar»: se descarga un archivo de Excel.",
];

/**
 * Cómo se descarga la información exógena, con su video. La prueba gratuita y
 * la página del servicio enlazan aquí (#exogena).
 */
export function DsmExogena() {
  const pasos = useEntrada<HTMLOListElement>("sube", true);

  return (
    <section id="exogena" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1.7fr_1fr] lg:grid-rows-[auto_1fr]">
          <div>
            <TituloSeccion className="tracking-normal max-w-[20ch] font-serif text-3xl font-semibold leading-tight text-[#071d42] sm:text-[38px]">
              Descarga tu exógena, paso a paso
            </TituloSeccion>
            <p className="mt-4 max-w-[58ch] font-sans text-[17px] leading-relaxed text-[#3f5063]">
              Es el Excel en el que la DIAN reúne lo que bancos, empleadores y otras entidades le
              reportaron sobre ti. Necesitas estar inscrito en el RUT y tener tu usuario de la DIAN
              habilitado.
            </p>
          </div>

          <div
            {...inclinar(9)}
            className="se-inclina mx-auto w-full max-w-[320px] self-start lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            <CineVideo
              video={VIDEO_EXOGENA}
              etiqueta={`Ver el video ${VIDEO_EXOGENA.titulo}, ${VIDEO_EXOGENA.duracion}`}
              className="focus-ring group block w-full !rounded-[18px] text-left"
            >
              <MiniaturaVideo video={VIDEO_EXOGENA} />
              <span className="mt-4 block font-serif text-[21px] font-semibold leading-snug text-[#071d42]">
                {VIDEO_EXOGENA.titulo}
              </span>
              <span className="mt-1 block font-sans text-[16px] leading-relaxed text-[#3f5063]">
                {VIDEO_EXOGENA.resumen}
              </span>
            </CineVideo>
          </div>

          <div className="lg:col-start-1 lg:row-start-2">
            <ol ref={pasos} className="grid gap-4">
              {PASOS.map((paso, i) => (
                <li key={paso} className="flex gap-4 border-b border-[#d5e0ee] pb-4 font-sans text-[16px] leading-relaxed text-[#071d42]">
                  <span
                    aria-hidden
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#071d42] text-[15px] font-semibold tabular-nums text-white"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{paso}</span>
                </li>
              ))}
            </ol>

            <p className="mt-8 max-w-[58ch] font-sans text-[17px] leading-relaxed text-[#3f5063]">
              ¿Ya la tienes? Súbela en la prueba gratuita y mira al instante si debes declarar. Se lee en
              tu navegador: el archivo no sale de tu computador.
            </p>
            <a
              href={SITE.pruebaDeclara}
              className="focus-ring mt-5 inline-flex items-center rounded-md bg-[#1668d6] px-5 py-3 font-sans text-[16px] font-semibold text-white transition-colors hover:bg-[#1257b4]"
            >
              Subir mi exógena gratis
            </a>
          </div>
        </div>

        <p className="mt-12 max-w-[95ch] font-sans text-[14px] leading-relaxed text-[#5a6b7f]">
          Las pantallas del video están recreadas, con datos inventados. Tu contraseña solo se escribe en
          la página de la DIAN: nunca la pedimos. DeclaraSinMiedo es independiente: no es un servicio de la
          DIAN.
        </p>
      </div>
    </section>
  );
}
