import { useEffect } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";
import { precargarRuta } from "@/paginas";
import { abrirDesdePunto, puedeAbrirDesdePunto, puntoDelEvento } from "@/utils/transicionPunto";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Espera la descarga de la página, pero nunca deja un clic sin respuesta. */
const ESPERA_MAXIMA = 1500;

function sinBarraFinal(ruta: string) {
  return ruta.replace(/\/+$/, "") || "/";
}

function enlaceInterno(evento: Event): { enlace: HTMLAnchorElement; destino: URL } | null {
  const objetivo = evento.target;
  if (!(objetivo instanceof Element)) return null;

  const enlace = objetivo.closest<HTMLAnchorElement>("a[href]");
  if (!enlace || (enlace.target && enlace.target !== "_self")) return null;
  if (enlace.hasAttribute("download")) return null;

  const destino = new URL(enlace.href);
  if (destino.origin !== window.location.origin) return null;
  // Archivos sueltos (sitemap.xml, imágenes) no son páginas del sitio.
  if (/\.[a-z0-9]+$/i.test(destino.pathname)) return null;
  if (sinBarraFinal(destino.pathname) === sinBarraFinal(window.location.pathname)) return null;

  return { enlace, destino };
}

/**
 * Hace que toda navegación interna se abra como un punto desde el lugar del
 * clic. Escucha en el documento, en fase de captura, para que cualquier
 * <Link> del sitio lo tenga sin cambiar de componente: al cancelar el evento,
 * el <Link> deja de navegar por su cuenta y lo hace este componente.
 */
export function TransicionPunto() {
  const navigate = useNavigate();

  useEffect(() => {
    let turno = 0;

    async function alPulsar(evento: MouseEvent) {
      if (evento.defaultPrevented || evento.button !== 0) return;
      if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
      if (!puedeAbrirDesdePunto()) return;

      const interno = enlaceInterno(evento);
      if (!interno) return;

      evento.preventDefault();
      const origen = puntoDelEvento(evento, interno.enlace);
      const { pathname, search, hash } = interno.destino;
      const miTurno = ++turno;

      await Promise.race([
        precargarRuta(pathname).catch(() => undefined),
        new Promise((listo) => setTimeout(listo, ESPERA_MAXIMA)),
      ]);
      if (miTurno !== turno) return;

      abrirDesdePunto(origen, () => {
        flushSync(() => navigate(`${pathname.slice(BASE.length) || "/"}${search}${hash}`));
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      });
    }

    function alAcercarse(evento: Event) {
      const interno = enlaceInterno(evento);
      if (interno) precargarRuta(interno.destino.pathname).catch(() => undefined);
    }

    document.addEventListener("click", alPulsar, { capture: true });
    document.addEventListener("pointerover", alAcercarse, { passive: true });
    document.addEventListener("focusin", alAcercarse);
    return () => {
      document.removeEventListener("click", alPulsar, { capture: true });
      document.removeEventListener("pointerover", alAcercarse);
      document.removeEventListener("focusin", alAcercarse);
    };
  }, [navigate]);

  return null;
}
