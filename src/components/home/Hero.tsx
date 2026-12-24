import { useEffect, useLayoutEffect, useRef } from "react";
import { FiPlay } from "react-icons/fi";
import { WHATSAPP_MESSAGES } from "@/config/site";
import { VIDEO_PRINCIPAL } from "@/data/videos";
import { BotonPausa } from "@/components/common/BotonPausa";
import { CineVideo } from "@/components/common/CineVideo";
import { ClipEnBucle } from "@/components/common/ClipEnBucle";
import { EnlaceWhatsApp } from "@/components/common/EnlaceWhatsApp";
import { prefiereMenosMovimiento, useSinMovimiento } from "@/utils/movimiento";

// useLayoutEffect avisa en consola durante el pre-renderizado.
const useEfectoVisual = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** La caída del punto se ve una vez por visita, no cada vez que se vuelve. */
let yaCayo = false;

/**
 * El punto final del título cae, crece y se abre: adentro están los videos.
 * Es la frase de la marca ("Toda historia empieza con un punto") hecha imagen,
 * y el mismo gesto con el que después se abren todas las páginas.
 */
export function Hero() {
  const puntoTitulo = useRef<HTMLSpanElement>(null);
  const circulo = useRef<HTMLDivElement>(null);
  const tapa = useRef<HTMLDivElement>(null);
  const quieto = useSinMovimiento();

  useEfectoVisual(() => {
    const grande = circulo.current;
    const chico = puntoTitulo.current;
    if (!grande || !chico || !tapa.current) return;

    grande.dataset.listo = "";
    if (yaCayo || prefiereMenosMovimiento()) return;
    yaCayo = true;

    const de = chico.getBoundingClientRect();
    const a = grande.getBoundingClientRect();
    const escala = de.width / a.width;
    const dx = de.left + de.width / 2 - (a.left + a.width / 2);
    const dy = de.top + de.height / 2 - (a.top + a.height / 2);

    grande.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(${escala})`, easing: "cubic-bezier(.5,0,.9,.6)" },
        {
          transform: `translate(${dx}px, ${dy + 90}px) scale(${escala * 1.15})`,
          offset: 0.32,
          easing: "cubic-bezier(.6,0,.1,1)",
        },
        { transform: "none" },
      ],
      { duration: 1500, delay: 250, fill: "backwards" }
    );
    tapa.current.animate([{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], {
      duration: 1650,
      delay: 250,
      fill: "backwards",
    });
    // Depende de `quieto` para que el punto caiga si alguien activa el movimiento.
  }, [quieto]);

  return (
    <section className="overflow-x-clip">
      <div className="container-page grid items-center gap-10 pb-14 pt-10 lg:min-h-[min(calc(100svh-116px),780px)] lg:grid-cols-[1.12fr_1fr] lg:gap-6 lg:py-10">
        <div className="relative z-10">
          <h1 className="titulo-1">
            Páginas web, aplicativos, agentes de IA y videos hechos para tu{" "}
            <span className="whitespace-nowrap">
              empresa
              <span
                ref={puntoTitulo}
                aria-hidden
                className="ml-[0.07em] inline-block h-[0.19em] w-[0.19em] rounded-full bg-primary"
              />
            </span>
          </h1>
          <p className="entradilla mt-6 max-w-[48ch]">
            Cuéntanos qué necesitas. Te decimos qué te conviene, qué incluye y cuánto cuesta antes de
            empezar.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <EnlaceWhatsApp mensaje={WHATSAPP_MESSAGES.general}>Cotizar por WhatsApp</EnlaceWhatsApp>
            <CineVideo
              video={VIDEO_PRINCIPAL}
              className="focus-ring inline-flex min-h-[54px] items-center gap-3 !rounded-[10px] px-4 text-[17px] font-semibold transition-colors hover:text-primary"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-action text-white">
                <FiPlay size={16} className="ml-0.5" aria-hidden />
              </span>
              Ver el video ({VIDEO_PRINCIPAL.duracion})
            </CineVideo>
          </div>
        </div>

        <div className="relative mx-auto w-[min(88vw,520px)] max-lg:-mr-[8vw] max-lg:ml-auto lg:mx-0 lg:w-[min(46vw,calc(100svh-150px),660px)] lg:justify-self-end xl:-mr-12">
          <div
            ref={circulo}
            className="punto-portada relative aspect-square overflow-hidden rounded-full bg-action will-change-transform"
          >
            <ClipEnBucle src="/videos/punto.mp4" poster="/images/posters/punto.webp" />
            <CineVideo
              video={VIDEO_PRINCIPAL}
              etiqueta={`Ver el video ${VIDEO_PRINCIPAL.titulo}, con sonido`}
              className="group absolute inset-0 rounded-full outline-none focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-white"
            >
              <span className="absolute bottom-[9%] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-[10px] bg-secondary/80 px-4 py-2 text-[15px] font-semibold text-white transition-colors group-hover:bg-secondary">
                <FiPlay size={15} aria-hidden />
                Ver con sonido
              </span>
            </CineVideo>
            <div ref={tapa} aria-hidden className="pointer-events-none absolute inset-0 bg-action opacity-0" />
          </div>
          <BotonPausa className="mt-2 max-lg:ml-2 lg:absolute lg:-bottom-9 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2" />
        </div>
      </div>
    </section>
  );
}
