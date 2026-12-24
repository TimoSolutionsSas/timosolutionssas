import { lazy, useState, type ComponentType } from "react";

type Cargador = () => Promise<{ default: ComponentType }>;

export interface PaginaDiferida {
  (): JSX.Element;
  precargar: () => Promise<void>;
}

/**
 * React.lazy con precarga. Si el archivo de la página ya se descargó, la
 * dibuja de una vez, sin pasar por el cargador de <Suspense>. Eso permite dos
 * cosas: que la transición entre páginas muestre la página nueva y no un
 * cargador, y que quien entra directo a una ruta no vea parpadear el HTML
 * pre-renderizado.
 */
export function paginaDiferida(cargar: Cargador): PaginaDiferida {
  let Lista: ComponentType | null = null;

  const guardar = async () => {
    const modulo = await cargar();
    Lista = modulo.default;
    return modulo;
  };

  const ConEspera = lazy(guardar);

  // La elección se fija al montar: cambiar de tipo de componente a mitad de
  // camino desmontaría la página y perdería su estado.
  const Pagina = () => {
    const [Contenido] = useState<ComponentType>(() => Lista ?? ConEspera);
    return <Contenido />;
  };

  Pagina.precargar = async () => {
    if (!Lista) await guardar();
  };

  return Pagina;
}
