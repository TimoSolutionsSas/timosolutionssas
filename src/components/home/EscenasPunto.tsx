import type { CSSProperties } from "react";
import { FiCheck } from "react-icons/fi";
import { cn } from "@/utils/cn";

const espera = (segundos: number) => ({ "--llega": `${segundos}s` }) as CSSProperties;

const FILAS = [
  { concepto: "Salarios", valor: "$18.240.000", estado: "Coincide", bien: true },
  { concepto: "Cuenta de ahorros", valor: "$7.412.300", estado: "Coincide", bien: true },
  { concepto: "Rendimientos", valor: "$1.284.600", estado: "Falta declarar", bien: false },
];

/** Un aplicativo revisando datos, renglón por renglón. */
export function EscenaApp() {
  return (
    <div aria-hidden className="flex h-full items-center justify-center bg-[#0b2f6b] pb-[9%]">
      <div className="w-[74%] overflow-hidden rounded-[14px] bg-white text-[#14202e] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
        <p className="flex items-center justify-between gap-2 bg-[#071d42] px-[5%] py-2.5 text-[clamp(12px,1.15vw,15px)] font-semibold text-white">
          Cruce con la DIAN
          <span className="font-normal text-white/70">Datos de ejemplo</span>
        </p>
        <ul className="divide-y divide-[#e3eaf2]">
          {FILAS.map((f, i) => (
            <li
              key={f.concepto}
              style={espera(0.5 + i * 0.28)}
              className="llega flex items-center justify-between gap-2 px-[5%] py-[3.2%]"
            >
              <span className="min-w-0">
                <span className="block truncate text-[clamp(12px,1.2vw,16px)] font-semibold">{f.concepto}</span>
                <span className="block text-[clamp(11px,1.05vw,14px)] tabular-nums text-[#55636f]">{f.valor}</span>
              </span>
              <span className="relative shrink-0 text-[clamp(11px,1vw,13.5px)] font-semibold">
                <span
                  style={espera(1.7 + i * 0.55)}
                  className="se-va absolute inset-y-0 right-0 flex items-center whitespace-nowrap text-[#55636f]"
                >
                  Revisando
                </span>
                <span
                  style={espera(1.95 + i * 0.55)}
                  className={cn(
                    "llega block whitespace-nowrap rounded-md px-2 py-1",
                    f.bien ? "bg-[#e0f3ea] text-[#0b6144]" : "bg-[#fdeaea] text-[#a3221b]"
                  )}
                >
                  {f.estado}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Un agente cerrando una venta y dejando la tarea hecha. */
export function EscenaAgente() {
  const globo = "llega max-w-[82%] rounded-2xl px-[4.5%] py-[2.6%] leading-snug";
  return (
    <div aria-hidden className="flex h-full items-center justify-center bg-[#cfe0f4] pb-[9%]">
      <div className="flex w-[70%] flex-col gap-[2.5%] text-[clamp(13px,1.3vw,17px)] [&>*]:mb-2">
        <p style={espera(0.5)} className={cn(globo, "self-start rounded-bl-md bg-white text-[#0a1b33]")}>
          ¿Tienen los tenis blancos en talla 38?
        </p>
        <p style={espera(1.6)} className={cn(globo, "self-end rounded-br-md bg-[#0a5fb4] text-white")}>
          Sí, quedan 2 pares, a $189.900. ¿Te separo uno?
        </p>
        <p style={espera(2.9)} className={cn(globo, "self-start rounded-bl-md bg-white text-[#0a1b33]")}>
          Porfa, paso mañana
        </p>
        <p
          style={espera(4.1)}
          className="llega flex items-center gap-2 self-end rounded-full bg-[#0b2f6b] px-4 py-2 font-semibold text-white"
        >
          <FiCheck size={16} />
          Par separado
        </p>
        <p className="text-center text-[13px] text-[#3d5273]">Conversación de ejemplo</p>
      </div>
    </div>
  );
}
