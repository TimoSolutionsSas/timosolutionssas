import { Link } from "react-router-dom";
import { FiChevronRight, FiHome } from "react-icons/fi";
import { SITE } from "@/config/site";

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

/** Dirección completa, con la barra final que usa el sitio publicado. */
function direccion(path: string): string {
  const [ruta, consulta] = path.split("?");
  return `${SITE.url}${ruta.replace(/\/$/, "")}/${consulta ? `?${consulta}` : ""}`;
}

/** La misma ruta que ve el visitante, para que Google entienda qué va dentro de qué. */
function rutaParaBuscadores(items: BreadcrumbItem[]): string {
  const pasos: BreadcrumbItem[] = [{ label: "Inicio", path: "/" }, ...items];
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: pasos.map((paso, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: paso.label,
      ...(paso.path && { item: direccion(paso.path) }),
    })),
  }).replace(/</g, "\\u003c");
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
      <Link
        to="/"
        className="focus-ring flex items-center text-foreground-muted hover:text-primary"
        aria-label="Inicio"
      >
        <FiHome size={15} />
      </Link>
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-2">
          <FiChevronRight size={14} className="text-foreground-muted" />
          {item.path ? (
            <Link
              to={item.path}
              className="focus-ring text-foreground-muted hover:text-primary"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-foreground">{item.label}</span>
          )}
        </span>
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: rutaParaBuscadores(items) }}
      />
    </nav>
  );
}
