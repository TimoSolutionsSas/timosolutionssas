import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiPlay } from "react-icons/fi";
import { WHATSAPP_MESSAGES } from "@/config/site";
import { SERVICIOS, type ServicioSlug } from "@/data/servicios";
import { VIDEO_EMPRESA, VIDEO_PRINCIPAL } from "@/data/videos";
import { BotonPausa } from "@/components/common/BotonPausa";
import { CampoDePuntos } from "@/components/common/CampoDePuntos";
import { CineVideo } from "@/components/common/CineVideo";
import { ClipEnBucle } from "@/components/common/ClipEnBucle";
import { EnlaceWhatsApp } from "@/components/common/EnlaceWhatsApp";
import { useEfectoVisual } from "@/utils/entrada";
import { prefiereMenosMovimiento, useSinMovimiento } from "@/utils/movimiento";
import { lanzarOnda } from "@/utils/onda";
import { cn } from "@/utils/cn";
import { EscenaAgente, EscenaApp } from "./EscenasPunto";

/** La caída del punto se ve una vez por visita, no cada vez que se vuelve. */
let yaCayo = false;

/** Lo que dice el título y cuánto dura cada escena, en segundos. */
const ESCENAS: { slug: ServicioSlug; palabra: string; coma?: boolean; dura: number }[] = [
  { slug: "paginas-web", palabra: "Páginas web", coma: true, dura: 7 },
  { slug: "aplicativos-a-la-medida", palabra: "aplicativos", coma: true, dura: 6.5 },
  { slug: "agentes-de-ia", palabra: "agentes de IA", dura: 7 },
  { slug: "videos-con-ia", palabra: "videos", dura: 9 },
];

const nombreDe = (slug: ServicioSlug) => SERVICIOS.find((s) => s.slug === slug)!.nombre;

const PILDORA =
  "absolute bottom-[8%] left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-[10px] bg-secondary/85 px-4 py-2 text-[15px] font-semibold text-white";

/**
 * El punto final del título cae, crece y se abre: adentro está cada servicio,
 * al mismo tiempo que se marca su nombre en el título. Es la frase de la marca
 * ("Toda historia empieza con un punto") hecha imagen, y el mismo gesto con el
 * que después se abren todas las páginas.
 */
export function Hero() {
  const seccion = useRef<HTMLElement>(null);
  const puntoTitulo = useRef<HTMLSpanElement>(null);
  const circulo = useRef<HTMLDivElement>(null);
  const tapa = useRef<HTMLDivElement>(null);
  const [{ actual, previo }, setEscena] = useState({ actual: 0, previo: 0 });
  const [aLaVista, setALaVista] = useState(true);
  const [encima, setEncima] = useState(false);
  const quieto = useSinMovimiento();

  const { scrollYProgress } = useScroll({ target: seccion, offset: ["start start", "end start"] });
  const baja = useTransform(scrollYProgress, [0, 1], [0, 130]);

  function mostrar(i: number) {
    setEscena((e) => (e.actual === i ? e : { actual: i, previo: e.actual }));
  }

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
    const centro = { x: a.left + a.width / 2, y: a.top + a.height / 2 };
    const dx = de.left + de.width / 2 - centro.x;
    const dy = de.top + de.height / 2 - centro.y;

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
    // El golpe del punto se siente en toda la trama.
    const reloj = setTimeout(() => lanzarOnda(centro.x + dx, centro.y + dy + 90), 730);
    return () => clearTimeout(reloj);
    // Depende de `quieto` para que el punto caiga si alguien activa el movimiento.
  }, [quieto]);

  useEffect(() => {
    const el = circulo.current;
    if (!el) return;
    const observador = new IntersectionObserver(([e]) => setALaVista(e.isIntersecting), { threshold: 0.3 });
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  const contenido: Record<ServicioSlug, (activa: boolean) => ReactNode> = {
    "paginas-web": (activa) => (
      <ClipEnBucle
        src="/videos/portatil-3d-cuadrado.mp4"
        poster="/images/posters/portatil-3d-cuadrado.webp"
        activo={activa}
      />
    ),
    "aplicativos-a-la-medida": () => <EscenaApp />,
    "agentes-de-ia": () => <EscenaAgente />,
    "videos-con-ia": (activa) => (
      <ClipEnBucle src="/videos/punto.mp4" poster="/images/posters/punto.webp" conLiviano activo={activa} />
    ),
  };

  const escena = ESCENAS[actual];

  return (
    <section ref={seccion} className="relative isolate overflow-x-clip">
      <CampoDePuntos className="text-primary [mask-image:linear-gradient(to_bottom,black_70%,transparent)]" />
      <div className="container-page grid items-center gap-10 pb-14 pt-10 lg:min-h-[min(calc(100svh-118px),780px)] lg:grid-cols-[1.12fr_1fr] lg:gap-6 lg:py-3">
        <div className="relative z-10">
          <h1 className="titulo-1 !leading-[1.1] lg:!text-[min(4.5vw,7.9svh,4.1rem)]" data-detenida={!aLaVista || encima}>
            {ESCENAS.map((e, i) => (
              <Fragment key={e.slug}>
                <span className="whitespace-nowrap">
                  {i === ESCENAS.length - 1 && "y "}
                  <span
                    className={cn(
                      "relative inline-block transition-colors duration-500",
                      i === actual && "text-primary"
                    )}
                  >
                    {e.palabra}
                    {i === actual && (
                      <span
                        aria-hidden
                        style={{ "--dura": `${e.dura}s` } as CSSProperties}
                        onAnimationEnd={() => mostrar((actual + 1) % ESCENAS.length)}
                        className="raya-escena absolute -bottom-[0.03em] left-0 h-[0.055em] w-full rounded-full bg-primary"
                      />
                    )}
                  </span>
                  {e.coma && ","}
                </span>{" "}
              </Fragment>
            ))}
            hechos para tu{" "}
            <span className="whitespace-nowrap">
              empresa
              <span
                ref={puntoTitulo}
                aria-hidden
                className="ml-[0.07em] inline-block h-[0.19em] w-[0.19em] rounded-full bg-primary"
              />
            </span>
          </h1>
          <p className="entradilla mt-6 max-w-[48ch] lg:mt-4">
            Cuéntanos qué necesitas. Te decimos qué te conviene, qué incluye y cuánto cuesta antes de
            empezar.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-6">
            <EnlaceWhatsApp mensaje={WHATSAPP_MESSAGES.general}>Cotizar por WhatsApp</EnlaceWhatsApp>
            <CineVideo
              video={VIDEO_EMPRESA}
              className="focus-ring group inline-flex min-h-[54px] items-center gap-3 !rounded-[10px] px-4 text-[17px] font-semibold transition-colors hover:text-primary"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-action text-white transition-transform duration-300 group-hover:scale-110">
                <FiPlay size={16} className="ml-0.5" aria-hidden />
              </span>
              Mira qué hacemos ({VIDEO_EMPRESA.duracion})
            </CineVideo>
          </div>
        </div>

        <motion.div
          style={quieto ? undefined : { y: baja }}
          className="relative mx-auto w-[min(88vw,520px)] max-lg:-mr-[8vw] max-lg:ml-auto lg:mx-0 lg:w-[min(46vw,calc(100svh-215px),620px)] lg:justify-self-end xl:-mr-8"
        >
          <div
            ref={circulo}
            onPointerEnter={(e) => e.pointerType === "mouse" && setEncima(true)}
            onPointerLeave={() => setEncima(false)}
            className="punto-portada relative isolate aspect-square rounded-full bg-action [clip-path:circle(50%)]"
          >
            {ESCENAS.map((e, i) => (
              <div
                key={e.slug}
                data-activa={i === actual}
                style={{ "--punto-x": "0%", "--punto-y": "50%" } as CSSProperties}
                className={cn(
                  "absolute inset-0",
                  i === actual && "z-[2]",
                  i === actual && actual !== previo && "se-abre",
                  i === previo && i !== actual && "z-[1]",
                  i !== actual && i !== previo && "invisible"
                )}
                onAnimationEnd={(ev) =>
                  // Ya abierta, la escena anterior deja de pintarse debajo.
                  ev.target === ev.currentTarget && setEscena((x) => ({ ...x, previo: x.actual }))
                }
              >
                {contenido[e.slug](i === actual)}
              </div>
            ))}

            {escena.slug === "videos-con-ia" ? (
              <CineVideo
                video={VIDEO_PRINCIPAL}
                etiqueta={`Ver el video ${VIDEO_PRINCIPAL.titulo}, con sonido`}
                className="absolute inset-0 z-10 rounded-full outline-none focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-white"
              >
                <span className={PILDORA}>
                  <FiPlay size={15} aria-hidden />
                  Ver con sonido
                </span>
              </CineVideo>
            ) : (
              <Link
                to={`/servicios/${escena.slug}`}
                className="absolute inset-0 z-10 rounded-full outline-none focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-white"
              >
                <span className={PILDORA}>Ver {nombreDe(escena.slug).toLowerCase().replace("ia", "IA")}</span>
              </Link>
            )}
            <div ref={tapa} aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-action opacity-0" />
          </div>

          <div className="mt-3 flex items-center justify-center gap-1">
            <div role="group" aria-label="Qué se muestra en el círculo" className="flex">
              {ESCENAS.map((e, i) => (
                <button
                  key={e.slug}
                  type="button"
                  aria-label={nombreDe(e.slug)}
                  aria-pressed={i === actual}
                  onClick={() => mostrar(i)}
                  className="focus-ring group flex h-10 w-9 items-center justify-center"
                >
                  <span
                    className={cn(
                      "h-2.5 w-2.5 rounded-full transition-[transform,background-color] duration-300 group-hover:bg-primary",
                      i === actual ? "scale-150 bg-primary" : "bg-foreground/30"
                    )}
                  />
                </button>
              ))}
            </div>
            <BotonPausa />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
