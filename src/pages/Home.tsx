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
import { VIDEO_EMPRESA } from "@/data/videos";
import { videoParaBuscadores } from "@/utils/videoParaBuscadores";

export function Home() {
  return (
    <>
      <SEO
        title="Desarrollo de software, páginas web, IA y videos"
        description="Timo Solutions (TI.MO SOLUTIONS): desarrollo de software e inteligencia artificial en Colombia. Páginas web, aplicativos a la medida, agentes de IA y videos con IA."
        path="/"
        jsonLd={videoParaBuscadores(VIDEO_EMPRESA)}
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
