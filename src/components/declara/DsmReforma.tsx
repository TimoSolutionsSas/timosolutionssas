import { CineVideo } from "@/components/common/CineVideo";
import { MiniaturaVideo } from "@/components/common/MiniaturaVideo";
import { TituloSeccion } from "@/components/common/TituloSeccion";
import { SITE } from "@/config/site";
import { VIDEO_REFORMA } from "@/data/videos";
import { useEntrada } from "@/utils/entrada";
import { inclinar } from "@/utils/inclinacion";
import { CAMBIOS_REFORMA } from "./dsmData";

/**
 * Qué cambia en la renta con la Ley 2646 de 2026: el video que lo explica y
 * las cifras, antes y después. Las cifras están en dsmData.ts.
 */
export function DsmReforma() {
  const claves = useEntrada<HTMLDListElement>("sube", true);

  return (
    <section id="reforma" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1.7fr_1fr] lg:grid-rows-[auto_1fr]">
          <div>
            <TituloSeccion className="tracking-normal max-w-[20ch] font-serif text-3xl font-semibold leading-tight text-[#071d42] sm:text-[38px]">
              La reforma ya es ley: esto cambia en tu renta
            </TituloSeccion>
            <p className="mt-4 max-w-[58ch] font-sans text-[17px] leading-relaxed text-[#3f5063]">
              La Ley 2646 cambia las reglas para lo que ganes desde enero de 2027, que se declara en
              2028. Más personas tendrán que declarar, y algunas pagarán por primera vez.
            </p>
          </div>

          <div
            {...inclinar(9)}
            className="se-inclina mx-auto w-full max-w-[320px] self-start lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            <CineVideo
              video={VIDEO_REFORMA}
              etiqueta={`Ver el video ${VIDEO_REFORMA.titulo}, ${VIDEO_REFORMA.duracion}`}
              className="focus-ring group block w-full !rounded-[18px] text-left"
            >
              <MiniaturaVideo video={VIDEO_REFORMA} />
              <span className="mt-4 block font-serif text-[21px] font-semibold leading-snug text-[#071d42]">
                {VIDEO_REFORMA.titulo}
              </span>
              <span className="mt-1 block font-sans text-[16px] leading-relaxed text-[#3f5063]">
                {VIDEO_REFORMA.resumen}
              </span>
            </CineVideo>
          </div>

          <div className="lg:col-start-1 lg:row-start-2">
            <table className="w-full border-collapse text-left font-sans text-[#071d42]">
              <thead>
                <tr className="border-b-2 border-[#071d42] text-[15px]">
                  <th scope="col" className="pb-3 pr-3 font-semibold">
                    Qué cambia
                  </th>
                  <th scope="col" className="w-[25%] pb-3 pr-3 font-semibold text-[#5a6b7f]">
                    Antes
                  </th>
                  <th scope="col" className="w-[27%] pb-3 font-semibold">
                    Desde 2027
                  </th>
                </tr>
              </thead>
              <tbody>
                {CAMBIOS_REFORMA.map((c) => (
                  <tr key={c.que} className="border-b border-[#d5e0ee] align-top">
                    <th scope="row" className="py-4 pr-4 font-normal">
                      <span className="block text-[16px] font-semibold leading-snug">{c.que}</span>
                      <span className="mt-1 block text-[14.5px] leading-snug text-[#5a6b7f]">
                        {c.detalle}
                      </span>
                    </th>
                    <td className="py-4 pr-3 text-[#5a6b7f]">
                      <span className="block text-[15.5px] leading-snug">{c.antes.pesos}</span>
                      <span className="mt-1 block text-[14px]">{c.antes.uvt}</span>
                    </td>
                    <td className="py-4">
                      <span className="block text-[16px] font-semibold leading-snug text-[#1257b4] sm:text-[17px]">
                        {c.ahora.pesos}
                      </span>
                      <span className="mt-1 block text-[14px] text-[#5a6b7f]">{c.ahora.uvt}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <dl ref={claves} className="mt-14 grid gap-x-12 gap-y-9 md:grid-cols-3">
          <div>
            <dt className="font-serif text-[21px] font-semibold leading-snug text-[#071d42]">
              Declarar no es lo mismo que pagar
            </dt>
            <dd className="mt-2 font-sans text-[16px] leading-relaxed text-[#3f5063]">
              Declarar es contarle a la DIAN cuánto ganaste. Con la ley nueva, en general pagas solo si
              después de los descuentos te quedan más de unos $40&nbsp;millones en el año.
            </dd>
          </div>
          <div>
            <dt className="font-serif text-[21px] font-semibold leading-snug text-[#071d42]">
              ¿Y lo que ganaste en 2026?
            </dt>
            <dd className="mt-2 font-sans text-[16px] leading-relaxed text-[#3f5063]">
              Lo declaras en 2027 con las reglas de antes: por ingresos, te toca desde unos $73,3&nbsp;millones en el año.
            </dd>
          </div>
          <div>
            <dt className="font-serif text-[21px] font-semibold leading-snug text-[#071d42]">
              DeclaraSinMiedo te acompaña
            </dt>
            <dd className="mt-2 font-sans text-[16px] leading-relaxed text-[#3f5063]">
              Hoy calcula 2025 y 2026. Para lo que ganes en 2027, se actualiza antes de que declares en
              2028.
            </dd>
            <dd className="mt-3">
              <a
                href={SITE.pruebaDeclara}
                className="focus-ring font-sans text-[16px] font-semibold text-[#1257b4] underline decoration-[#1257b4]/40 underline-offset-4 transition-colors hover:decoration-[#1257b4]"
              >
                Averigua gratis si debes declarar
              </a>
            </dd>
          </div>
        </dl>

        <p className="mt-12 max-w-[95ch] font-sans text-[14px] leading-relaxed text-[#5a6b7f]">
          Fuente: Ley 2646 del 24 de diciembre de 2026, artículos 47, 48, 52 y 54. La UVT es la medida
          con la que la DIAN fija los topes. Los pesos de la tabla usan la UVT de 2027 que propuso la
          DIAN ($55.673), todavía sin confirmar. Hay otras razones para declarar, como un patrimonio de
          más de 4.500 UVT, o consumos y consignaciones altos. Es información general y no reemplaza la
          asesoría de un contador. DeclaraSinMiedo es independiente: no es un servicio de la DIAN.
        </p>
      </div>
    </section>
  );
}
