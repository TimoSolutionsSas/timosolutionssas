import { useEffect } from "react";
import { flushSync } from "react-dom";
import { abrirDesdePunto, type PuntoDeOrigen } from "@/utils/transicionPunto";
import { useLocalStorage } from "./useLocalStorage";

export function useDarkMode() {
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  const [isDark, setIsDark] = useLocalStorage<boolean>(
    "timo-dark-mode",
    prefersDark
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  /** El tema nuevo se abre desde el botón, con el mismo gesto del sitio. */
  function toggleDarkMode(origen: PuntoDeOrigen) {
    abrirDesdePunto(origen, () => {
      flushSync(() => setIsDark((prev) => !prev));
      document.documentElement.classList.toggle("dark", !isDark);
    });
  }

  return { isDark, toggleDarkMode };
}
