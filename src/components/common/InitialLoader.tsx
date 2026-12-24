import { Logo } from "./Logo";

/** Se ve solo si la página tarda en descargarse. */
export function InitialLoader() {
  return (
    <div
      // El pre-renderizado busca este atributo para saber si una ruta se
      // quedó en el fallback de <Suspense> en vez de renderizar su contenido.
      data-initial-loader=""
      role="status"
      aria-label="Cargando"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
    >
      <Logo className="h-12 w-auto animate-pulse" />
    </div>
  );
}
