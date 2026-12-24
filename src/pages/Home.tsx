import { SEO } from "@/components/common/SEO";
import { Hero } from "@/components/home/Hero";
import { ServiciosEscenario } from "@/components/home/ServiciosEscenario";
import { DeclaraEstrella } from "@/components/home/DeclaraEstrella";
import { VideosVitrina } from "@/components/home/VideosVitrina";
import { SoporteBanda } from "@/components/home/SoporteBanda";
import { Cierre } from "@/components/shared/Cierre";
import { Preguntas } from "@/components/shared/Preguntas";
import { Proceso } from "@/components/shared/Proceso";
import { PREGUNTAS_GENERALES } from "@/data/servicios";

export function Home() {
  return (
    <>
      <SEO
        title="Páginas web, aplicativos, agentes de IA y videos"
        description="Creamos páginas web, aplicativos a la medida, agentes de IA y videos hechos con IA para negocios y empresas. Creadores de DeclaraSinMiedo."
        path="/"
      />
      <Hero />
      <DeclaraEstrella />
      <ServiciosEscenario />
      <VideosVitrina />
      <Proceso />
      <Preguntas titulo="Lo que suelen preguntarnos" faqs={PREGUNTAS_GENERALES} />
      <SoporteBanda />
      <Cierre />
    </>
  );
}
