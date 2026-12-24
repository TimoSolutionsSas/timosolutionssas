import type { IconType } from "react-icons";
import {
  FiBox,
  FiCpu,
  FiDatabase,
  FiHardDrive,
  FiKey,
  FiLayout,
  FiMonitor,
  FiMousePointer,
  FiRefreshCw,
  FiSettings,
  FiTool,
} from "react-icons/fi";
import type { CatalogCategory } from "@/types/product";

const ICONOS: Record<CatalogCategory, IconType> = {
  mantenimiento: FiTool,
  reparacion: FiSettings,
  "actualizacion-hardware": FiCpu,
  "instalacion-software": FiMonitor,
  "formateo-y-optimizacion": FiRefreshCw,
  "recuperacion-de-datos": FiDatabase,
  "paginas-web": FiLayout,
  laptops: FiMonitor,
  "computadores-de-escritorio": FiMonitor,
  repuestos: FiHardDrive,
  perifericos: FiMousePointer,
  "software-y-licencias": FiKey,
  accesorios: FiBox,
};

/** Ilustración de las fichas que no tienen foto. */
export function IconoCategoria({ categoria, size = 44 }: { categoria: CatalogCategory; size?: number }) {
  const Icono = ICONOS[categoria];
  return <Icono size={size} strokeWidth={1.4} aria-hidden />;
}
