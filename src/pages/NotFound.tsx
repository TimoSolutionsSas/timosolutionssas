import { Link } from "react-router-dom";
import { SEO } from "@/components/common/SEO";
import { clasesBoton } from "@/components/common/clasesBoton";
import { SERVICIOS } from "@/data/servicios";

export function NotFound() {
  return (
    <>
      <SEO
        title="Página no encontrada"
        description="La página que buscas no existe o cambió de dirección."
        path="/404"
        noindex
      />
      <section className="container-page flex min-h-[64vh] flex-col items-start justify-center py-16">
        <h1 className="titulo-1 max-w-[16ch]">Esta página no existe</h1>
        <p className="entradilla mt-5 max-w-[48ch]">
          Puede que el enlace esté mal escrito o que la página haya cambiado de dirección. Quizás buscabas
          una de estas:
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-lg">
          {SERVICIOS.map((s) => (
            <li key={s.slug}>
              <Link to={`/servicios/${s.slug}`} className="enlace">
                {s.nombre}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/declarasinmiedo" className="enlace">
              DeclaraSinMiedo
            </Link>
          </li>
        </ul>
        <Link to="/" className={clasesBoton("primary", "lg", "mt-10")}>
          Ir al inicio
        </Link>
      </section>
    </>
  );
}
