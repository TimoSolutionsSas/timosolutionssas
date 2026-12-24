import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { InitialLoader } from "@/components/common/InitialLoader";
import { MainLayout } from "@/layouts/MainLayout";
import { Home } from "@/pages/Home";
import { NotFound } from "@/pages/NotFound";
import {
  About,
  Catalog,
  Contact,
  DeclaraSinMiedo,
  Laptop3D,
  Privacidad,
  ProductDetail,
  ServicioDetalle,
  Servicios,
} from "@/paginas";

/**
 * Árbol de rutas, sin el router que lo envuelve. El navegador lo monta bajo
 * <BrowserRouter> (src/App.tsx) y el paso de pre-renderizado lo monta bajo
 * <StaticRouter> (src/entry-server.tsx) para generar el HTML estático de cada
 * URL. Compartir este archivo evita que las dos listas de rutas se separen.
 */

export function AppRoutes() {
  return (
    <Suspense fallback={<InitialLoader />}>
      <Routes>
        {/* Fuera de MainLayout a propósito: la experiencia 3D ocupa toda la
            pantalla y DeclaraSinMiedo tiene su propia identidad visual. */}
        <Route path="/laptop-3d" element={<Laptop3D />} />
        <Route path="/declarasinmiedo" element={<DeclaraSinMiedo />} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/servicios/:slug" element={<ServicioDetalle />} />
          <Route path="/nosotros" element={<About />} />
          <Route path="/catalogo" element={<Catalog />} />
          <Route path="/catalogo/:slug" element={<ProductDetail />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/privacidad" element={<Privacidad />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
