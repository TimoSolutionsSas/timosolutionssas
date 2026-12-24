import { Link } from "react-router-dom";
import { EnlaceWhatsApp } from "@/components/common/EnlaceWhatsApp";
import { WHATSAPP_MESSAGES } from "@/config/site";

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
  return (
    <section className="sobre-oscuro relative overflow-hidden bg-[#0a5fb4] text-white">
      {/* El punto, tan cerca que ya es el fondo. */}
      <span
        aria-hidden
        className="absolute -right-[14vw] top-1/2 aspect-square w-[62vw] max-w-[860px] -translate-y-1/2 rounded-full bg-[#0b2f6b]"
      />
      <div className="container-page relative py-20 md:py-28">
        <h2 className="titulo-1 max-w-[17ch]">{titulo}</h2>
        <p className="mt-6 max-w-[46ch] text-[19px] leading-relaxed text-white/90">{detalle}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <EnlaceWhatsApp mensaje={mensaje} className="ring-1 ring-white/50">
            Cotizar por WhatsApp
          </EnlaceWhatsApp>
          <Link
            to={servicio ? `/contacto?servicio=${servicio}` : "/contacto"}
            className="focus-ring inline-flex min-h-[54px] items-center !rounded-[10px] bg-white px-6 text-[17px] font-semibold text-[#071a3a] transition-colors hover:bg-[#cfe2fb]"
          >
            Llenar el formulario
          </Link>
        </div>
      </div>
    </section>
  );
}
