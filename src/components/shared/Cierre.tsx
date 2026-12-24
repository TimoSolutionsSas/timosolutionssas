import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { EnlaceWhatsApp } from "@/components/common/EnlaceWhatsApp";
import { WHATSAPP_MESSAGES } from "@/config/site";
import { useEntrada } from "@/utils/entrada";
import { useSinMovimiento } from "@/utils/movimiento";

interface CierreProps {
  titulo?: string;
  detalle?: string;
  mensaje?: string;
  /** Servicio que llega ya escogido en el formulario. */
  servicio?: string;
}

/** Invitación final de cada página. */
export function Cierre({
  titulo = "Toda historia empieza con un punto. ¿Ponemos el tuyo?",
  detalle = "Cuéntanos la idea con tus palabras. Te respondemos con una propuesta clara.",
  mensaje = WHATSAPP_MESSAGES.general,
  servicio,
}: CierreProps) {
  const seccion = useRef<HTMLElement>(null);
  const contenido = useEntrada<HTMLDivElement>("sube", true);
  const quieto = useSinMovimiento();
  const { scrollYProgress } = useScroll({ target: seccion, offset: ["start 0.95", "end 1"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.04, 1]);

  return (
    <section ref={seccion} className="sobre-oscuro relative overflow-hidden bg-[#0a5fb4] text-white">
      {/* El punto, que se acerca al bajar hasta volverse el fondo. */}
      <span aria-hidden className="absolute -right-[14vw] top-1/2 aspect-square w-[62vw] max-w-[860px] -translate-y-1/2">
        <motion.span
          style={quieto ? undefined : { scale }}
          className="block h-full w-full rounded-full bg-[#0b2f6b]"
        />
      </span>
      <div ref={contenido} className="container-page relative py-20 md:py-28">
        <h2 className="titulo-1 max-w-[17ch]">{titulo}</h2>
        <p className="mt-6 max-w-[46ch] text-[19px] leading-relaxed text-white/90">{detalle}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <EnlaceWhatsApp mensaje={mensaje} className="ring-1 ring-white/50">
            Cotizar por WhatsApp
          </EnlaceWhatsApp>
          <Link
            to={servicio ? `/contacto?servicio=${servicio}` : "/contacto"}
            className="focus-ring inline-flex min-h-[54px] items-center !rounded-[10px] se-llena bg-white px-6 text-[17px] font-semibold text-[#071a3a] [--llena:#cfe2fb]"
          >
            Llenar el formulario
          </Link>
        </div>
      </div>
    </section>
  );
}
