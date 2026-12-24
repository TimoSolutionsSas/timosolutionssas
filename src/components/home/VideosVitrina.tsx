import { Link } from "react-router-dom";
import { SectionHeading } from "@/components/common/SectionHeading";
import { GaleriaEstilos } from "@/components/videos/GaleriaEstilos";
import { Voces } from "@/components/videos/Voces";

/** Muestra de estilos y voces en la portada. */
export function VideosVitrina() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading
          title="Un video en el estilo y con la voz que quieras"
          description="Todos estos fragmentos salen de un mismo video nuestro. El tuyo puede llevar uno solo o combinar varios."
        />
      </div>
      <GaleriaEstilos />
      <div className="container-page mt-14">
        <h3 className="titulo-3 mb-6">Escucha las voces</h3>
        <Voces />
        <Link to="/servicios/videos-con-ia" className="enlace mt-8 inline-block text-lg">
          Armar mi video
        </Link>
      </div>
    </section>
  );
}
