import { SITE } from "@/config/site";
import { cn } from "@/utils/cn";
import {
  PALABRA_PUNTO,
  PALABRA_SOLUTIONS,
  PALABRA_TIMO,
  SIMBOLO,
  SIMBOLO_PUNTO,
} from "./logoTrazos";

interface LogoProps {
  className?: string;
  /** Sobre fondo marino: letras blancas y punto azul claro. */
  claro?: boolean;
}

/** Símbolo y nombre en una línea. El punto lleva siempre el azul vivo. */
export function Logo({ className, claro = false }: LogoProps) {
  const punto = claro ? "fill-accent" : "fill-[#0a6cc4] dark:fill-accent";
  return (
    <svg
      viewBox="0 0 484 100"
      role="img"
      aria-label={SITE.name}
      fillRule="evenodd"
      className={cn(claro ? "fill-white" : "fill-[#0b2f6b] dark:fill-white", className)}
    >
      <path d={SIMBOLO} />
      <circle cx={SIMBOLO_PUNTO.cx} cy={SIMBOLO_PUNTO.cy} r={SIMBOLO_PUNTO.r} className={punto} />
      <g transform="translate(165 5) scale(0.9)">
        <path d={PALABRA_TIMO} />
        <circle cx={PALABRA_PUNTO.cx} cy={PALABRA_PUNTO.cy} r={PALABRA_PUNTO.r} className={punto} />
        <path d={PALABRA_SOLUTIONS} />
      </g>
    </svg>
  );
}
