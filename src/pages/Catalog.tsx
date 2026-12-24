import { useEffect, useMemo, useRef, useState } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import { FiFilter, FiX } from "react-icons/fi";
import { SEO } from "@/components/common/SEO";
import { EncabezadoPagina } from "@/components/common/EncabezadoPagina";
import { EnlaceWhatsApp } from "@/components/common/EnlaceWhatsApp";
import { TituloSeccion } from "@/components/common/TituloSeccion";
import { Pagination } from "@/components/common/Pagination";
import { ProductCard } from "@/components/product/Card";
import { Filters, type CatalogFiltersState } from "@/components/product/Filters";
import { productRepository } from "@/services/productRepository";
import { MAX_PRICE_RANGE, type SortOption } from "@/config/catalog";
import { useDebounce } from "@/hooks/useDebounce";
import { useEntrada } from "@/utils/entrada";
import benefits from "@/data/benefits.json";
import faqs from "@/data/faqs.json";
import { Preguntas } from "@/components/shared/Preguntas";
import type { CatalogCategory, ItemType } from "@/types/product";

const PAGE_SIZE = 12;

const MENSAJE_SOPORTE = "Hola, necesito soporte técnico para mi computador.";

/** Soporte técnico, repuestos y licencias. Conserva la dirección /catalogo. */
export default function Catalog() {
  const [searchParams] = useSearchParams();
  // Enlaces anteriores al catálogo de páginas web. Se decide aquí, antes de
  // montar los filtros, porque ellos reescriben los parámetros de la dirección.
  if (searchParams.get("categoria") === "paginas-web") {
    return <Navigate to="/servicios/paginas-web" replace />;
  }
  return <SoporteTecnico />;
}

function SoporteTecnico() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState<CatalogFiltersState>({
    type: (searchParams.get("tipo") as ItemType) || "todos",
    category: (searchParams.get("categoria") as CatalogCategory) || "todas",
    brand: searchParams.get("marca") || "todas",
    maxPrice: Number(searchParams.get("precio")) || MAX_PRICE_RANGE,
    search: searchParams.get("buscar") || "",
    sort: (searchParams.get("orden") as SortOption) || "best-sellers",
  });
  const [page, setPage] = useState(Number(searchParams.get("pagina")) || 1);
  const resultados = useRef<HTMLDivElement>(null);
  const ventajas = useEntrada<HTMLDListElement>("sube", true);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const debouncedSearch = useDebounce(filters.search, 300);
  const brands = useMemo(() => productRepository.getBrands(), []);

  const filteredItems = useMemo(
    () =>
      productRepository
        .getAll({
          type: filters.type === "todos" ? undefined : filters.type,
          category: filters.category === "todas" ? undefined : filters.category,
          brand: filters.brand === "todas" ? undefined : filters.brand,
          maxPrice: filters.maxPrice,
          search: debouncedSearch,
          sort: filters.sort,
        })
        // Las páginas web tienen su propia sección en /servicios/paginas-web.
        .filter((item) => item.category !== "paginas-web"),
    [
      filters.type,
      filters.category,
      filters.brand,
      filters.maxPrice,
      filters.sort,
      debouncedSearch,
    ]
  );

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  useEffect(() => {
    setPage(1);
  }, [
    filters.type,
    filters.category,
    filters.brand,
    filters.maxPrice,
    filters.sort,
    debouncedSearch,
  ]);

  useEffect(() => {
    const params: Record<string, string> = {};
    if (filters.type !== "todos") params.tipo = filters.type;
    if (filters.category !== "todas") params.categoria = filters.category;
    if (filters.brand !== "todas") params.marca = filters.brand;
    if (filters.maxPrice !== MAX_PRICE_RANGE)
      params.precio = String(filters.maxPrice);
    if (debouncedSearch) params.buscar = debouncedSearch;
    if (filters.sort !== "best-sellers") params.orden = filters.sort;
    if (currentPage !== 1) params.pagina = String(currentPage);
    setSearchParams(params, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, debouncedSearch, currentPage]);

  function handleFilterChange(patch: Partial<CatalogFiltersState>) {
    setFilters((prev) => ({ ...prev, ...patch }));
  }

  function handleReset() {
    setFilters({
      type: "todos",
      category: "todas",
      brand: "todas",
      maxPrice: MAX_PRICE_RANGE,
      search: "",
      sort: "best-sellers",
    });
  }

  return (
    <>
      <SEO
        title="Soporte técnico, repuestos y licencias"
        description="Mantenimiento, reparación y mejora de computadores en Chía y la Sabana de Bogotá. Repuestos, memorias, discos SSD y licencias con precios de referencia."
        path="/catalogo"
      />

      <EncabezadoPagina
        migas={[{ label: "Soporte técnico" }]}
        titulo="Soporte técnico para tu computador"
        entradilla="Mantenimiento, mejoras, repuestos y licencias en Chía y la Sabana de Bogotá. La revisión básica no tiene costo."
      >
        <EnlaceWhatsApp mensaje={MENSAJE_SOPORTE} className="mt-7">
          Pedir una revisión
        </EnlaceWhatsApp>
      </EncabezadoPagina>

      <section className="section-y">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <Filters
                filters={filters}
                brands={brands}
                maxPriceLimit={MAX_PRICE_RANGE}
                onChange={handleFilterChange}
                onReset={handleReset}
              />
            </div>
          </aside>

          <div ref={resultados} className="scroll-mt-24">
            <div className="mb-6 flex items-center justify-between lg:justify-end">
              <button
                onClick={() => setIsMobileFiltersOpen(true)}
                className="focus-ring flex min-h-11 items-center gap-2 !rounded-[10px] border border-foreground/25 px-4 font-medium lg:hidden"
              >
                <FiFilter size={16} /> Filtros
              </button>
              <p className="text-foreground-muted" aria-live="polite">
                {filteredItems.length}{" "}
                {filteredItems.length === 1 ? "resultado" : "resultados"}
              </p>
            </div>

            {paginatedItems.length === 0 ? (
              <div className="flex flex-col items-center gap-3 rounded-[14px] border border-dashed border-border py-20 text-center">
                <p className="font-display text-lg font-semibold">
                  No encontramos resultados
                </p>
                <p className="text-foreground-muted">
                  Quita algún filtro o prueba con otra palabra.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {paginatedItems.map((item) => (
                  <ProductCard key={item.id} item={item} />
                ))}
              </div>
            )}

            <div className="mt-10">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(nueva) => {
                  setPage(nueva);
                  resultados.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-background-alt">
        <div className="container-page">
          <TituloSeccion className="max-w-[20ch]">Cómo atendemos tu equipo</TituloSeccion>
          <dl ref={ventajas} className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div key={b.id} className="regla pt-6">
                <dt className="text-xl font-semibold leading-snug">{b.title}</dt>
                <dd className="mt-2 leading-relaxed text-foreground-muted">{b.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Preguntas titulo="Preguntas sobre soporte técnico" faqs={faqs} />

      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-[95] flex lg:hidden">
          <div
            className="absolute inset-0 bg-secondary/70 backdrop-blur-sm"
            onClick={() => setIsMobileFiltersOpen(false)}
          />
          <div className="relative ml-auto flex h-full w-full max-w-sm flex-col overflow-y-auto bg-background p-6">
            <button
              onClick={() => setIsMobileFiltersOpen(false)}
              aria-label="Cerrar filtros"
              className="focus-ring mb-4 ml-auto flex h-10 w-10 items-center justify-center rounded-full hover:bg-background-alt"
            >
              <FiX size={20} />
            </button>
            <Filters
              filters={filters}
              brands={brands}
              maxPriceLimit={MAX_PRICE_RANGE}
              onChange={handleFilterChange}
              onReset={handleReset}
            />
          </div>
        </div>
      )}
    </>
  );
}
