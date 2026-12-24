import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { DEMOS } from "@/components/demos";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SERVICIOS } from "@/data/servicios";
import { cn } from "@/utils/cn";
import { useSinMovimiento } from "@/utils/movimiento";

/**
 * Los cuatro servicios. En pantalla grande, el texto avanza a la izquierda y
 * a la derecha queda fijo un escenario que se abre, como punto, con la
 * muestra del servicio que se está leyendo. En celular, cada servicio lleva su
 * muestra debajo.
 */
export function ServiciosEscenario() {
  const [{ actual, previo }, setEscena] = useState({ actual: 0, previo: 0 });
  const bloques = useRef<(HTMLElement | null)[]>([]);
  const columna = useRef<HTMLDivElement>(null);
  const quieto = useSinMovimiento();
  const { scrollYProgress } = useScroll({ target: columna, offset: ["start center", "end center"] });
  const suave = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
  const avance = quieto ? scrollYProgress : suave;
  const top = useTransform(avance, (p) => `${p * 100}%`);

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          const i = bloques.current.indexOf(entrada.target as HTMLElement);
          setEscena((e) => (e.actual === i ? e : { actual: i, previo: e.actual }));
        }
      },
      // Franja estrecha en el centro: solo un bloque la toca a la vez.
      { rootMargin: "-49% 0px -49% 0px" }
    );
    bloques.current.forEach((b) => b && observador.observe(b));
    return () => observador.disconnect();
  }, []);

  return (
    <section className="section-y border-t border-border">
      <div className="container-page">
        <SectionHeading
          title="Qué podemos hacer por ti"
          description="Cuatro servicios que funcionan por separado o juntos: una página con un agente que atiende, o un aplicativo que se presenta con su propio video."
        />

        <div className="lg:grid lg:grid-cols-[1fr_1.18fr] lg:gap-16">
          <div ref={columna} className="relative lg:pl-12">
            <span aria-hidden className="absolute inset-y-0 left-[7px] hidden w-0.5 bg-border lg:block">
              <motion.span style={{ scaleY: avance }} className="block h-full w-full origin-top bg-primary" />
              <motion.span
                style={{ top }}
                className="absolute left-1/2 -ml-2 -mt-2 h-4 w-4 rounded-full bg-primary ring-[6px] ring-primary/20"
              />
            </span>
            {SERVICIOS.map((s, i) => {
              const Demo = DEMOS[s.slug];
              return (
                <article
                  key={s.slug}
                  ref={(el) => {
                    bloques.current[i] = el;
                  }}
                  className="pb-16 lg:flex lg:min-h-[68vh] lg:flex-col lg:justify-center lg:pb-0"
                >
                  <div
                    className={cn(
                      "transition-[opacity,transform] duration-500 ease-out",
                      i !== actual && "lg:translate-x-3 lg:opacity-40"
                    )}
                  >
                    <h3 className="titulo-2">{s.nombre}</h3>
                    <p className="entradilla mt-4 max-w-[44ch]">{s.resumen}</p>
                    <Link to={`/servicios/${s.slug}`} className="enlace mt-6 inline-block text-lg">
                      Ver {s.nombre.toLowerCase().replace("ia", "IA")}
                    </Link>
                  </div>
                  <div
                    className={cn(
                      "mt-8 overflow-hidden rounded-[20px] sm:h-[520px] lg:hidden",
                      // La conversación crece con su texto; las demás tienen alto fijo.
                      s.slug === "agentes-de-ia" ? "h-auto" : "h-[400px]",
                      s.slug === "videos-con-ia" && "h-[300px]"
                    )}
                  >
                    <Demo />
                  </div>
                </article>
              );
            })}
          </div>

          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-236px)] h-[540px] max-h-[calc(100vh-110px)] overflow-hidden rounded-[24px] bg-background-alt">
              {SERVICIOS.map((s, i) => {
                const Demo = DEMOS[s.slug];
                return (
                  <div
                    key={s.slug}
                    className={cn(
                      "absolute inset-0",
                      i === actual && "z-20",
                      i === actual && actual !== previo && "se-abre",
                      i === previo && i !== actual && "z-10",
                      i !== actual && i !== previo && "invisible"
                    )}
                  >
                    <Demo />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
