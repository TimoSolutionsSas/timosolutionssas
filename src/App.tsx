import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { MotionConfig } from "framer-motion";
import { ToastProvider } from "@/components/common/Toast";
import { TransicionPunto } from "@/components/common/TransicionPunto";
import { RastroPuntero } from "@/components/common/RastroPuntero";
import { AppRoutes } from "@/routes";
import { useSinMovimiento } from "@/utils/movimiento";

/**
 * El build genera el HTML de cada ruta ya renderizado (ver
 * scripts/prerender.mjs), así que al abrir el sitio el contenido se ve antes
 * incluso de que cargue React. Por eso no hay pantalla de carga inicial.
 */
export default function App() {
  const quieto = useSinMovimiento();
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion={quieto ? "always" : "never"}>
        <ToastProvider>
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <TransicionPunto />
            <RastroPuntero />
            <AppRoutes />
          </BrowserRouter>
        </ToastProvider>
      </MotionConfig>
    </HelmetProvider>
  );
}
