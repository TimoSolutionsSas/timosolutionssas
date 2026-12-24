import { Link } from "react-router-dom";

/** Franja de DeclaraSinMiedo, la aplicación estrella, sobre todas las páginas. */
export function AvisoDeclara() {
  return (
    <Link
      to="/declarasinmiedo"
      className="sobre-oscuro group block bg-[#071d42] text-white outline-offset-[-4px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-accent"
    >
      <span className="container-page flex min-h-11 flex-wrap items-center justify-center gap-x-3 py-2 text-center text-[15px] leading-snug">
        <span className="font-serif text-[17px] font-semibold">DeclaraSinMiedo</span>
        <span className="hidden text-[#c3d6ef] md:inline">
          Prepara tu declaración de renta y entiende de dónde sale cada cifra.
        </span>
        <span className="font-semibold underline decoration-white/40 decoration-2 underline-offset-4 transition-colors group-hover:decoration-white">
          Revisa tus papeles gratis
        </span>
      </span>
    </Link>
  );
}
