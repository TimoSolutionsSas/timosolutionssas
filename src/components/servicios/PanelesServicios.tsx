import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { DEMOS } from "@/components/demos";
import { SERVICIOS, type Servicio, type ServicioSlug } from "@/data/servicios";
import { useSinMovimiento } from "@/utils/movimiento";
import { cn } from "@/utils/cn";

/** Cada panel lleva el color de fondo de su propia muestra. */
const PIEL: Record<ServicioSlug, { panel: string; texto: string; boton: string }> = {
  "paginas-web": {
    panel: "bg-[#cfe0f4] text-[#0a1b33]",
    texto: "text-[#24406a]",
    boton: "bg-[#0b2f6b] text-white [--llena:#0a5fb4]",
  },
  "aplicativos-a-la-medida": {
    panel: "sobre-oscuro bg-[#0b2f6b] text-white",
    texto: "text-white/85",
    boton: "bg-white text-[#071d42] [--llena:#cfe2fb]",
  },
  "agentes-de-ia": {
    panel: "bg-[#dbe8f7] text-[#0a1b33]",
    texto: "text-[#24406a]",
    boton: "bg-[#0b2f6b] text-white [--llena:#0a5fb4]",
  },
  "videos-con-ia": {
    panel: "sobre-oscuro bg-secondary text-white ring-1 ring-white/15",
    texto: "text-white/85",
    boton: "bg-white text-[#071d42] [--llena:#cfe2fb]",
  },
};

interface PanelProps {
  servicio: Servicio;
  indice: number;
  avance: MotionValue<number>;
  quieto: boolean;
}

function Panel({ servicio, indice, avance, quieto }: PanelProps) {
  const Demo = DEMOS[servicio.slug];
  const piel = PIEL[servicio.slug];
  const ultimo = SERVICIOS.length - 1;
  // El panel se aleja un poco por cada uno que se le monta encima.
  const scale = useTransform(avance, [indice / SERVICIOS.length, 1], [1, 1 - (ultimo - indice) * 0.035]);

  return (
    <li className="lg:sticky" style={{ top: `${92 + indice * 16}px` }}>
      <motion.article
        style={quieto ? undefined : { scale }}
        className={cn(
          "grid origin-top overflow-hidden rounded-[26px] shadow-[0_-24px_60px_-30px_rgba(4,14,32,0.55)] lg:h-[min(70vh,540px)] lg:grid-cols-[1fr_1.15fr]",
          piel.panel
        )}
      >
        <div className="flex flex-col items-start justify-center p-7 sm:p-10 lg:p-12">
          <h2 className="titulo-2">{servicio.nombre}</h2>
          <p className={cn("mt-4 max-w-[42ch] text-[18px] leading-relaxed", piel.texto)}>{servicio.resumen}</p>
          <Link
            to={`/servicios/${servicio.slug}`}
            className={cn(
              "focus-ring se-llena mt-7 inline-flex min-h-[54px] items-center !rounded-[10px] px-6 text-[17px] font-semibold",
              piel.boton
            )}
          >
            Ver {servicio.nombre.toLowerCase().replace("ia", "IA")}
          </Link>
        </div>
        <div
          className={cn(
            "overflow-hidden lg:h-auto",
            servicio.slug === "agentes-de-ia" ? "h-auto" : "h-[340px] sm:h-[440px]"
          )}
        >
          <Demo />
        </div>
      </motion.article>
    </li>
  );
}

/** Los servicios como láminas grandes que se apilan al bajar. */
export function PanelesServicios() {
  const lista = useRef<HTMLUListElement>(null);
  const quieto = useSinMovimiento();
  const { scrollYProgress } = useScroll({ target: lista, offset: ["start 92px", "end end"] });

  return (
    <ul ref={lista} className="grid gap-6 lg:gap-10">
      {SERVICIOS.map((s, i) => (
        <Panel key={s.slug} servicio={s} indice={i} avance={scrollYProgress} quieto={quieto} />
      ))}
    </ul>
  );
}
