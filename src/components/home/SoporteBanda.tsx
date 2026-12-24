import { Link } from "react-router-dom";
import { FiTool } from "react-icons/fi";
import { useEntrada } from "@/utils/entrada";

/** La línea de computadores, presente pero en segundo plano. */
export function SoporteBanda() {
  const partes = useEntrada<HTMLDivElement>("sube", true);
  return (
    <section className="border-t border-border">
      <div ref={partes} className="container-page flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-5">
          <FiTool size={28} aria-hidden className="mt-1 shrink-0 text-primary" />
          <div>
            <h2 className="titulo-3">¿Lo que necesita ayuda es tu computador?</h2>
            <p className="mt-1.5 max-w-[62ch] text-foreground-muted">
              También hacemos mantenimiento y vendemos repuestos y licencias, en Chía y la Sabana de
              Bogotá. La revisión básica no tiene costo.
            </p>
          </div>
        </div>
        <Link to="/catalogo" className="enlace shrink-0 text-lg">
          Ir a soporte técnico
        </Link>
      </div>
    </section>
  );
}
