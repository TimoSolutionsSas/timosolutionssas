import type { ReactNode } from "react";
import { useEntrada } from "@/utils/entrada";
import { cn } from "@/utils/cn";

/** Título de sección que sale de su línea de base al llegar a él. */
export function TituloSeccion({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useEntrada<HTMLHeadingElement>("titulo");
  return (
    <h2 ref={ref} className={cn("titulo-2", className)}>
      {children}
    </h2>
  );
}
