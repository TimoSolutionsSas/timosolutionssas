import { useEffect, useRef, useState } from "react";
import { FiCheckCircle } from "react-icons/fi";
import { CONVERSACIONES, type Conversacion } from "@/data/conversaciones";
import { prefiereMenosMovimiento } from "@/utils/movimiento";
import { cn } from "@/utils/cn";

const PAUSA = 1050;

/**
 * Conversación que se va escribiendo. El texto completo está siempre en el
 * HTML; lo que cambia es cuánto se ve.
 */
function Chat({ conversacion, compacto }: { conversacion: Conversacion; compacto?: boolean }) {
  const total = conversacion.mensajes.length + 1;
  const [visibles, setVisibles] = useState(total);
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = caja.current;
    if (!el || prefiereMenosMovimiento()) return;

    let reloj: ReturnType<typeof setTimeout>;
    setVisibles(0);

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        observador.disconnect();
        const avanzar = (n: number) => {
          setVisibles(n);
          if (n < total) reloj = setTimeout(() => avanzar(n + 1), PAUSA);
        };
        reloj = setTimeout(() => avanzar(1), 350);
      },
      { threshold: 0.4 }
    );
    observador.observe(el);

    return () => {
      observador.disconnect();
      clearTimeout(reloj);
    };
  }, [conversacion, total]);

  return (
    <div ref={caja} className={cn("flex flex-col gap-2.5", compacto ? "text-[15px]" : "text-[16px]")}>
      {conversacion.mensajes.map((m, i) => (
        <p
          key={m.texto}
          className={cn(
            "max-w-[84%] rounded-2xl px-4 py-2.5 leading-snug transition-[opacity,transform] duration-300",
            m.de === "cliente"
              ? "self-start rounded-bl-md bg-white text-[#0a1b33]"
              : "self-end rounded-br-md bg-[#0a5fb4] text-white",
            i < visibles ? "opacity-100" : "translate-y-2 opacity-0"
          )}
        >
          <span className="sr-only">{m.de === "cliente" ? "Cliente: " : "Agente: "}</span>
          {m.texto}
        </p>
      ))}
      <p
        className={cn(
          "mt-2 flex items-start gap-2.5 border-t border-[#0b2f6b]/15 pt-3.5 text-[15px] font-semibold text-[#0b2f6b] transition-opacity duration-500",
          visibles >= total ? "opacity-100" : "opacity-0"
        )}
      >
        <FiCheckCircle className="mt-0.5 shrink-0 text-whatsapp" size={18} aria-hidden />
        {conversacion.resultado}
      </p>
    </div>
  );
}

/** Versión de una sola conversación, para el escenario de la portada. */
export function DemoAgenteCorta() {
  return (
    <div className="flex h-full flex-col justify-center bg-[#dbe8f7] p-5 sm:p-8">
      <div className="mx-auto w-full max-w-[460px]">
        <Chat conversacion={CONVERSACIONES[0]} compacto />
        <p className="mt-4 text-[14px] text-[#3d5273]">Conversación de ejemplo</p>
      </div>
    </div>
  );
}

/** Versión con varios negocios para escoger. */
export function DemoAgente() {
  const [actual, setActual] = useState(CONVERSACIONES[0]);

  return (
    <div className="overflow-hidden rounded-[20px] bg-[#dbe8f7]">
      <div
        role="group"
        aria-label="Tipo de negocio"
        className="sin-barra flex gap-1 overflow-x-auto border-b border-[#0b2f6b]/15 p-2"
      >
        {CONVERSACIONES.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c.id === actual.id}
            onClick={() => setActual(c)}
            className={cn(
              "focus-ring min-h-11 shrink-0 !rounded-[10px] px-4 font-semibold transition-colors",
              c.id === actual.id ? "bg-[#0b2f6b] text-white" : "text-[#0b2f6b] hover:bg-white/70"
            )}
          >
            {c.negocio}
          </button>
        ))}
      </div>
      <div className="min-h-[430px] p-5 sm:p-7">
        <Chat key={actual.id} conversacion={actual} />
      </div>
      <p className="px-5 pb-5 text-[14px] text-[#3d5273] sm:px-7">
        Conversaciones de ejemplo. Las de tu agente saldrán de tu información.
      </p>
    </div>
  );
}
