import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiPlay } from "react-icons/fi";
import { VERSIONES } from "@/components/declara/dsmData";
import { CineVideo } from "@/components/common/CineVideo";
import { EnlaceWhatsApp } from "@/components/common/EnlaceWhatsApp";
import { WHATSAPP_MESSAGES } from "@/config/site";
import { VIDEOS_DECLARA } from "@/data/videos";
import { assetUrl } from "@/utils/assetUrl";
import { useSinMovimiento } from "@/utils/movimiento";

const PERSONAL = VERSIONES[0];
const PROFESIONAL = VERSIONES[1];

const RAZONES = [
  {
    titulo: "Lee tus certificados",
    detalle: "Bancos, empleador, fondos y la información exógena. Tú confirmas cada valor.",
  },
  {
    titulo: "Compara con lo que ya sabe la DIAN",
    detalle: "Te muestra qué falta, qué está repetido y qué no coincide.",
  },
  {
    titulo: "Se queda en tu computador",
    detalle: "Funciona sin nube y guarda todo cifrado. Nadie más ve tus cifras.",
  },
];

/**
 * DeclaraSinMiedo, la aplicación estrella. La sección se abre como punto a
 * medida que se baja, y usa la serifa y el azul marino propios del producto.
 */
export function DeclaraEstrella() {
  const seccion = useRef<HTMLElement>(null);
  const quieto = useSinMovimiento();
  const [animar, setAnimar] = useState(false);
  const { scrollYProgress } = useScroll({ target: seccion, offset: ["start 0.95", "start 0.25"] });
  const clipPath = useTransform(scrollYProgress, (p) => `circle(${8 + p * p * 142}% at 50% 90px)`);

  // El recorte se activa ya en el navegador: sin JavaScript, la sección se ve
  // completa.
  useEffect(() => setAnimar(!quieto), [quieto]);

  return (
    <section ref={seccion} aria-labelledby="titulo-declara" className="sobre-oscuro relative">
      <motion.div style={animar ? { clipPath } : undefined} className="bg-[#071d42] text-white">
        <div className="container-page grid gap-14 py-20 md:py-28 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-20">
          <div>
            <p className="font-serif text-[22px] font-semibold text-[#a9cbf6]">DeclaraSinMiedo</p>
            <h2
              id="titulo-declara"
              className="mt-3 max-w-[17ch] font-serif text-[clamp(2.3rem,4.6vw,4rem)] font-semibold leading-[1.06]"
            >
              Tu declaración de renta, con cada cifra explicada
            </h2>
            <p className="mt-6 max-w-[54ch] text-[18px] leading-relaxed text-[#c3d6ef]">
              Es nuestra aplicación propia. Hace el trabajo mecánico de la declaración y te deja por
              escrito de dónde salió cada número.
            </p>

            <ul className="mt-9 grid gap-6 sm:grid-cols-3">
              {RAZONES.map((r) => (
                <li key={r.titulo} className="border-t-2 border-[#4f8fe0] pt-4">
                  <h3 className="text-[17px] font-semibold leading-snug [font-stretch:100%]">{r.titulo}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-[#c3d6ef]">{r.detalle}</p>
                </li>
              ))}
            </ul>

            <p className="mt-9 max-w-[58ch] text-[17px] leading-relaxed">
              Revisar tus documentos es gratis. Para ver el resultado final, la licencia Personal cuesta{" "}
              <strong className="font-semibold">{PERSONAL.precio}</strong> y dura 3 años. Para contadores
              está la {PROFESIONAL.nombre}.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/declarasinmiedo"
                className="focus-ring inline-flex min-h-[54px] items-center !rounded-[10px] bg-white px-6 text-[17px] font-semibold text-[#071d42] transition-colors hover:bg-[#cfe2fb]"
              >
                Conocer DeclaraSinMiedo
              </Link>
              <EnlaceWhatsApp mensaje={WHATSAPP_MESSAGES.demoDeclara}>Pedir una demostración</EnlaceWhatsApp>
            </div>
            <p className="mt-6 text-[14.5px] text-[#9fb8d8]">
              Aplicación independiente: no es un servicio de la DIAN.
            </p>
          </div>

          <CineVideo
            video={VIDEOS_DECLARA[0]}
            etiqueta={`Ver el video ${VIDEOS_DECLARA[0].titulo}, ${VIDEOS_DECLARA[0].duracion}`}
            className="focus-ring group relative mx-auto block aspect-[9/14] w-full max-w-[340px] overflow-hidden !rounded-[22px] text-left"
          >
            <img
              src={assetUrl(VIDEOS_DECLARA[0].poster)}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-x-4 bottom-4 flex items-center gap-3.5 rounded-[14px] bg-white p-3 text-[#071d42]">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1668d6] text-white">
                <FiPlay size={19} className="ml-0.5" aria-hidden />
              </span>
              <span className="leading-snug">
                <span className="block font-semibold">{VIDEOS_DECLARA[0].titulo}</span>
                <span className="block text-[15px] text-[#3f5779]">
                  Míralo en {VIDEOS_DECLARA[0].duracion.replace("0:", "")} segundos
                </span>
              </span>
            </span>
          </CineVideo>
        </div>
      </motion.div>
    </section>
  );
}
