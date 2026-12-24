import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { PASOS_PROCESO } from "@/data/servicios";
import { TituloSeccion } from "@/components/common/TituloSeccion";
import { useSinMovimiento } from "@/utils/movimiento";

interface PasoProps {
  numero: number;
  titulo: string;
  detalle: string;
  avance: MotionValue<number>;
  quieto: boolean;
}

/** Cada paso se enciende cuando la línea llega a él. */
function Paso({ numero, titulo, detalle, avance, quieto }: PasoProps) {
  const llegada = (numero - 1) / PASOS_PROCESO.length;
  const tramo = [Math.max(0, llegada - 0.06), llegada + 0.12];
  const opacity = useTransform(avance, tramo, [0.35, 1]);
  const scale = useTransform(avance, tramo, [0.55, 1]);

  return (
    <li className="relative pl-16 max-md:last:bg-background-alt md:pl-0">
      <motion.span
        aria-hidden
        style={quieto ? undefined : { scale }}
        className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-action text-lg font-semibold text-white ring-8 ring-background-alt md:relative"
      >
        {numero}
      </motion.span>
      <motion.div style={quieto ? undefined : { opacity }}>
        <h3 className="titulo-3 pt-2 md:pt-6">{titulo}</h3>
        <p className="mt-2 max-w-[34ch] leading-relaxed text-foreground-muted">{detalle}</p>
      </motion.div>
    </li>
  );
}

/**
 * Los cuatro pasos de un proyecto. Van numerados porque sí son una secuencia,
 * y la línea se llena al ritmo del desplazamiento.
 */
export function Proceso() {
  const lista = useRef<HTMLOListElement>(null);
  const quieto = useSinMovimiento();
  const { scrollYProgress } = useScroll({ target: lista, offset: ["start 0.9", "end 0.62"] });

  return (
    <section className="section-y bg-background-alt">
      <div className="container-page">
        <TituloSeccion className="max-w-[20ch]">Así trabajamos un proyecto</TituloSeccion>
        <ol ref={lista} className="relative mt-12 grid gap-10 md:grid-cols-4 md:gap-8">
          <span
            aria-hidden
            className="absolute bottom-6 left-[21px] top-6 w-0.5 bg-border md:bottom-auto md:left-0 md:right-[calc(25%-18px)] md:top-[21px] md:h-0.5 md:w-auto"
          />
          <motion.span
            aria-hidden
            style={{ scaleY: quieto ? 1 : scrollYProgress }}
            className="absolute bottom-6 left-[21px] top-6 w-0.5 origin-top bg-primary md:hidden"
          />
          <motion.span
            aria-hidden
            style={{ scaleX: quieto ? 1 : scrollYProgress }}
            className="absolute left-0 right-[calc(25%-18px)] top-[21px] hidden h-0.5 origin-left bg-primary md:block"
          />
          {PASOS_PROCESO.map((paso, i) => (
            <Paso key={paso.titulo} numero={i + 1} {...paso} avance={scrollYProgress} quieto={quieto} />
          ))}
        </ol>
      </div>
    </section>
  );
}
