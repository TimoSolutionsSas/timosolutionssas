import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";
import { CampoDePuntos } from "./CampoDePuntos";

interface EncabezadoPaginaProps {
  migas: BreadcrumbItem[];
  titulo: string;
  entradilla?: string;
  children?: ReactNode;
}

/** Inicio de las páginas interiores. */
export function EncabezadoPagina({ migas, titulo, entradilla, children }: EncabezadoPaginaProps) {
  return (
    <header className="relative isolate border-b border-border bg-background-alt">
      <CampoDePuntos className="text-primary [mask-image:linear-gradient(to_right,transparent,black_65%)]" />
      <div className="container-page pb-12 pt-8 md:pb-16 md:pt-10">
        <Breadcrumbs items={migas} />
        <h1 className="titulo-1 mt-8 max-w-[22ch]">{titulo}</h1>
        {entradilla && <p className="entradilla mt-5 max-w-[60ch]">{entradilla}</p>}
        {children}
      </div>
    </header>
  );
}
