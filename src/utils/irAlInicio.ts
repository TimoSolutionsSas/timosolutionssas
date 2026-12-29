/** Al cambiar de página: lleva a la sección del enlace (#reforma) o, si no hay, arriba. */
export function irAlInicio(hash: string) {
  const seccion = hash ? document.getElementById(hash.slice(1)) : null;
  if (seccion) seccion.scrollIntoView({ behavior: "instant" as ScrollBehavior });
  else window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}

const GESTOS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

/**
 * Al entrar directo con un enlace a una sección (/declarasinmiedo/#exogena), el
 * navegador salta a ella antes de que lleguen las letras del sitio. Con ellas, lo
 * de arriba se encoge y la sección queda debajo de la barra. Cuando la página
 * termina de cargar se vuelve a la sección, salvo que la persona ya se haya movido.
 */
export function sostenerSeccionDelEnlace() {
  const hash = window.location.hash;
  if (!hash || !document.getElementById(hash.slice(1))) return;

  let movida = false;
  const marcar = () => {
    movida = true;
  };
  GESTOS.forEach((gesto) => window.addEventListener(gesto, marcar, { passive: true }));

  const volver = () => {
    GESTOS.forEach((gesto) => window.removeEventListener(gesto, marcar));
    if (!movida && window.location.hash === hash) irAlInicio(hash);
  };
  const alCargar = () => {
    document.fonts.ready.then(() => requestAnimationFrame(volver), volver);
  };

  if (document.readyState === "complete") alCargar();
  else window.addEventListener("load", alCargar, { once: true });
}
