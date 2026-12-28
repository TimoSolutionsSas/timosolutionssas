import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { irAlInicio } from "@/utils/irAlInicio";

export function useScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    irAlInicio(window.location.hash);
  }, [pathname]);
}
