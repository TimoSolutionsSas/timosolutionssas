/** Al cambiar de página: lleva a la sección del enlace (#reforma) o, si no hay, arriba. */
export function irAlInicio(hash: string) {
  const seccion = hash ? document.getElementById(hash.slice(1)) : null;
  if (seccion) seccion.scrollIntoView({ behavior: "instant" as ScrollBehavior });
  else window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}
