import { Link } from "react-router-dom";
import { SEO } from "@/components/common/SEO";
import { CineVideo } from "@/components/common/CineVideo";
import { EncabezadoPagina } from "@/components/common/EncabezadoPagina";
import { MiniaturaVideo } from "@/components/common/MiniaturaVideo";
import { TituloSeccion } from "@/components/common/TituloSeccion";
import { Cierre } from "@/components/shared/Cierre";
import { VIDEO_EMPRESA } from "@/data/videos";
import { useEntrada } from "@/utils/entrada";
import { inclinar } from "@/utils/inclinacion";

const PRINCIPIOS = [
  {
    titulo: "Claridad antes que tecnicismos",
    detalle: "Te explicamos qué vamos a hacer y por qué, en palabras que puedas repetirle a otra persona.",
  },
  {
    titulo: "El precio se sabe antes",
    detalle: "Confirmamos el valor antes de empezar. Si algo cambia en el camino, lo hablamos primero.",
  },
  {
    titulo: "Tu información es tuya",
    detalle: "La tratamos con cuidado. En DeclaraSinMiedo lo llevamos al extremo: los datos ni siquiera salen de tu computador.",
  },
  {
    titulo: "Respondemos por lo que hacemos",
    detalle: "Cada trabajo queda con garantía. Si algo no quedó como esperabas, escríbenos y lo resolvemos.",
  },
];

export default function About() {
  const historia = useEntrada<HTMLDivElement>("sube", true);
  const principios = useEntrada<HTMLDListElement>("sube", true);

  return (
    <>
      <SEO
        title="Nosotros"
        description="TI.MO SOLUTIONS (Timo Solutions) es una empresa colombiana de desarrollo de software e inteligencia artificial, en Chía. Creamos páginas web, aplicativos, agentes de IA y videos, y somos los creadores de DeclaraSinMiedo."
        path="/nosotros"
      />
      <EncabezadoPagina
        migas={[{ label: "Nosotros" }]}
        titulo="Hacemos tecnología que se deja entender"
        entradilla="Somos una empresa colombiana de desarrollo de software e inteligencia artificial, de Chía. Creamos páginas web, aplicativos, agentes de IA y videos para negocios que quieren avanzar sin enredarse."
      />

      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_300px] lg:grid-rows-[auto_1fr] lg:gap-x-20">
          <TituloSeccion className="self-start">Nuestra historia</TituloSeccion>
          <div ref={historia} className="entradilla flex max-w-[62ch] flex-col gap-5">
            <p>
              Empezamos reparando y mejorando computadores en Chía. Ahí aprendimos lo más importante: la
              gente no quiere saber cómo funciona la máquina, quiere que alguien le explique con claridad
              y le resuelva.
            </p>
            <p>
              Con esa idea creamos DeclaraSinMiedo, una aplicación que ayuda a preparar la declaración de
              renta y explica de dónde sale cada cifra. Construirla nos llevó a lo que hacemos hoy:
              convertir trabajos enredados en herramientas sencillas.
            </p>
            <p>
              Seguimos prestando soporte técnico en la Sabana de Bogotá, y nuestros servicios digitales se
              hacen en línea. La empresa la fundó y la dirige Jonny Alejandro Timote Moya, que también
              desarrolla DeclaraSinMiedo.
            </p>
            <Link to="/declarasinmiedo" className="enlace self-start text-lg">
              Conocer DeclaraSinMiedo
            </Link>
          </div>
          <div {...inclinar(9)} className="se-inclina w-full max-w-[300px] self-start lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <CineVideo
              video={VIDEO_EMPRESA}
              etiqueta={`Ver el video ${VIDEO_EMPRESA.titulo}, ${VIDEO_EMPRESA.duracion}`}
              className="focus-ring group block w-full !rounded-[18px] text-left"
            >
              <MiniaturaVideo video={VIDEO_EMPRESA} />
              <span className="titulo-3 mt-4 block">Mira qué hacemos</span>
              <span className="mt-1.5 block leading-relaxed text-foreground-muted">{VIDEO_EMPRESA.resumen}</span>
            </CineVideo>
          </div>
        </div>
      </section>

      <section className="section-y bg-background-alt">
        <div className="container-page">
          <TituloSeccion className="max-w-[18ch]">Lo que puedes esperar de nosotros</TituloSeccion>
          <dl ref={principios} className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {PRINCIPIOS.map((p) => (
              <div key={p.titulo} className="regla pt-6">
                <dt className="titulo-3">{p.titulo}</dt>
                <dd className="mt-2.5 max-w-[52ch] leading-relaxed text-foreground-muted">{p.detalle}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Cierre />
    </>
  );
}
