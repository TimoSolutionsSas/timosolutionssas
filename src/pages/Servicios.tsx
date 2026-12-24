import { Link } from "react-router-dom";
import { SEO } from "@/components/common/SEO";
import { EncabezadoPagina } from "@/components/common/EncabezadoPagina";
import { TituloSeccion } from "@/components/common/TituloSeccion";
import { PanelesServicios } from "@/components/servicios/PanelesServicios";
import { Cierre } from "@/components/shared/Cierre";
import { Preguntas } from "@/components/shared/Preguntas";
import { Proceso } from "@/components/shared/Proceso";
import { PREGUNTAS_GENERALES, SERVICIOS, type ServicioSlug } from "@/data/servicios";
import { useEntrada } from "@/utils/entrada";

/** Lo que la gente dice cuando todavía no sabe el nombre del servicio. */
const NECESIDADES: { frase: string; slug: ServicioSlug }[] = [
  { frase: "Quiero que me encuentren en internet y me escriban", slug: "paginas-web" },
  { frase: "Quiero mostrar mis productos y recibir pedidos", slug: "paginas-web" },
  { frase: "Todo lo llevo en Excel y ya no me da", slug: "aplicativos-a-la-medida" },
  { frase: "Copio los mismos datos una y otra vez", slug: "aplicativos-a-la-medida" },
  { frase: "Me escriben tanto que no alcanzo a responder", slug: "agentes-de-ia" },
  { frase: "Mi equipo pierde tiempo buscando en documentos", slug: "agentes-de-ia" },
  { frase: "Necesito que mi promoción se vea en redes", slug: "videos-con-ia" },
  { frase: "Voy a hacer una fiesta y quiero una invitación distinta", slug: "videos-con-ia" },
];

export default function Servicios() {
  const necesidades = useEntrada<HTMLUListElement>("sube", true);

  return (
    <>
      <SEO
        title="Servicios digitales"
        description="Páginas web, aplicativos a la medida, agentes de IA y videos con IA. Compara los servicios de TI.MO SOLUTIONS y encuentra el que resuelve lo que necesitas."
        path="/servicios"
      />
      <EncabezadoPagina
        migas={[{ label: "Servicios" }]}
        titulo="Servicios digitales para tu negocio o tu empresa"
        entradilla="Si ya sabes qué buscas, entra directo. Si no, más abajo puedes escoger la frase que más se parece a lo que te pasa."
      />

      <section className="section-y !pt-10 md:!pt-14">
        <div className="container-page">
          <PanelesServicios />
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-page">
          <TituloSeccion className="max-w-[18ch]">¿Cuál se parece a lo que te pasa?</TituloSeccion>
          <ul ref={necesidades} className="mt-10 grid gap-3 md:grid-cols-2">
            {NECESIDADES.map(({ frase, slug }) => {
              const servicio = SERVICIOS.find((s) => s.slug === slug)!;
              return (
                <li key={frase}>
                  <Link
                    to={`/servicios/${slug}`}
                    className="focus-ring se-llena group flex h-full flex-col justify-between gap-1.5 !rounded-[14px] border border-border bg-background p-5 transition-colors duration-300 [--llena:rgb(var(--color-action))] hover:border-action hover:text-white sm:flex-row sm:items-center sm:gap-6"
                  >
                    <span className="text-lg leading-snug">{frase}</span>
                    <span className="shrink-0 font-semibold text-primary transition-colors duration-300 group-hover:text-white sm:max-w-[9.5rem] sm:text-right">
                      {servicio.nombre}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Proceso />
      <Preguntas titulo="Antes de empezar" faqs={PREGUNTAS_GENERALES} />
      <Cierre />
    </>
  );
}
