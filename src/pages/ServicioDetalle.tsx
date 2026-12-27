import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { FiPlay } from "react-icons/fi";
import { SEO } from "@/components/common/SEO";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { CampoDePuntos } from "@/components/common/CampoDePuntos";
import { CineVideo } from "@/components/common/CineVideo";
import { EnlaceWhatsApp } from "@/components/common/EnlaceWhatsApp";
import { SectionHeading } from "@/components/common/SectionHeading";
import { TituloSeccion } from "@/components/common/TituloSeccion";
import { DemoAgente } from "@/components/demos/DemoAgente";
import { DemoApp } from "@/components/demos/DemoApp";
import { DemoVideo } from "@/components/demos/DemoVideo";
import { DemoWeb } from "@/components/demos/DemoWeb";
import { Mensualidad } from "@/components/servicios/Mensualidad";
import { PlanesWeb } from "@/components/servicios/PlanesWeb";
import { Cierre } from "@/components/shared/Cierre";
import { Preguntas } from "@/components/shared/Preguntas";
import { Proceso } from "@/components/shared/Proceso";
import { ArmaTuVideo } from "@/components/videos/ArmaTuVideo";
import { GaleriaEstilos } from "@/components/videos/GaleriaEstilos";
import { UsosConClip } from "@/components/videos/UsosConClip";
import { Voces } from "@/components/videos/Voces";
import { SITE } from "@/config/site";
import { SERVICIOS, servicioPorSlug, type Servicio, type ServicioSlug } from "@/data/servicios";
import { VIDEO_PRINCIPAL } from "@/data/videos";
import { NotFound } from "@/pages/NotFound";
import { assetUrl } from "@/utils/assetUrl";
import { useEntrada } from "@/utils/entrada";
import { inclinar } from "@/utils/inclinacion";

/* ───────────── La muestra que abre cada página ───────────── */

function Marco({ children, alto = "h-[430px] sm:h-[500px]" }: { children: ReactNode; alto?: string }) {
  return <div className={`${alto} overflow-hidden rounded-[24px]`}>{children}</div>;
}

const MUESTRAS: Record<ServicioSlug, ReactNode> = {
  "paginas-web": (
    <Marco>
      <DemoWeb />
    </Marco>
  ),
  "aplicativos-a-la-medida": (
    <Marco>
      <DemoApp />
    </Marco>
  ),
  "agentes-de-ia": <DemoAgente />,
  "videos-con-ia": (
    <Marco alto="h-[300px] sm:h-[500px]">
      <DemoVideo />
    </Marco>
  ),
};

/* ───────────── Lo propio de cada servicio ───────────── */

function PropioWeb() {
  const partes = useEntrada<HTMLDivElement>("sube", true);
  return (
    <section className="section-y border-t border-border">
      <div ref={partes} className="container-page grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <img
          src={assetUrl("/images/products/plano-electrico-3d.webp")}
          alt="Concepto de una página con un plano eléctrico en 3D separado por capas"
          loading="lazy"
          decoding="async"
          width={1280}
          height={720}
          className="w-full rounded-[20px]"
        />
        <div>
          <h2 className="titulo-2">Cuando una foto no alcanza, se puede tocar</h2>
          <p className="entradilla mt-5">
            Así imaginamos un plano eléctrico en 3D: se separa por capas, y cada pieza se explica y se
            cotiza al tocarla. Si quieres probar uno que ya funciona, abre nuestro portátil en 3D.
          </p>
          <Link to="/laptop-3d" className="enlace mt-6 inline-block text-lg">
            Abrir el portátil en 3D
          </Link>
        </div>
      </div>
    </section>
  );
}

function PropioApp() {
  const partes = useEntrada<HTMLDivElement>("sube", true);
  return (
    <section className="sobre-oscuro bg-[#071d42] py-20 text-white md:py-24">
      <div ref={partes} className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <h2 className="max-w-[16ch] font-serif text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.08]">
          La prueba es una aplicación nuestra: DeclaraSinMiedo
        </h2>
        <div>
          <p className="text-[18px] leading-relaxed text-[#c3d6ef]">
            La diseñamos y la construimos nosotros. Lee certificados y archivos de la DIAN, cruza la
            información, aplica las reglas del Estatuto Tributario y explica cada resultado. Todo cifrado
            y sin salir del computador.
          </p>
          <p className="mt-4 text-[18px] leading-relaxed text-[#c3d6ef]">
            Ese mismo cuidado es el que ponemos en tu aplicativo: que calcule bien, que se entienda y que
            proteja la información.
          </p>
          <Link
            to="/declarasinmiedo"
            className="focus-ring mt-8 inline-flex min-h-[54px] items-center !rounded-[10px] se-llena bg-white px-6 text-[17px] font-semibold text-[#071d42] [--llena:#cfe2fb]"
          >
            Conocer DeclaraSinMiedo
          </Link>
        </div>
      </div>
    </section>
  );
}

const REGLAS_AGENTE = [
  {
    titulo: "Responde con lo que tú apruebas",
    detalle: "Tus precios, tus horarios, tus manuales. Si la respuesta no está ahí, lo dice en vez de inventarla.",
  },
  {
    titulo: "Pide permiso para lo delicado",
    detalle: "Tú decides qué hace solo y qué debe esperar a que una persona lo confirme.",
  },
  {
    titulo: "Sabe cuándo pasar la conversación",
    detalle: "Una queja, un caso médico o un cliente que pide hablar con alguien llegan a tu equipo con todo el contexto.",
  },
];

function PropioAgente() {
  const reglas = useEntrada<HTMLUListElement>("sube", true);
  return (
    <section className="section-y border-t border-border">
      <div className="container-page">
        <TituloSeccion className="max-w-[20ch]">Tres reglas que le ponemos a cada agente</TituloSeccion>
        <ul ref={reglas} className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
          {REGLAS_AGENTE.map((r) => (
            <li key={r.titulo} className="regla pt-6">
              <h3 className="titulo-3">{r.titulo}</h3>
              <p className="mt-3 leading-relaxed text-foreground-muted">{r.detalle}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PropioVideo() {
  return (
    <>
      <section className="section-y border-t border-border">
        <div className="container-page">
          <SectionHeading
            title="Escoge el estilo"
            description="Fragmentos de nuestro video «Todo empieza con un punto». Un video puede quedarse en un solo estilo o pasar por varios."
          />
        </div>
        <GaleriaEstilos />
      </section>
      <section className="pb-16 md:pb-24">
        <div className="container-page">
          <TituloSeccion className="mb-8">Escucha las voces</TituloSeccion>
          <Voces />
        </div>
      </section>
      <section id="arma-tu-video" className="section-y bg-background-alt">
        <div className="container-page">
          <SectionHeading
            title="Arma tu video"
            description="Escoge tres cosas y envíanos la idea. El mensaje de WhatsApp sale escrito."
          />
          <ArmaTuVideo />
        </div>
      </section>
    </>
  );
}

const PROPIOS: Record<ServicioSlug, () => JSX.Element> = {
  "paginas-web": PropioWeb,
  "aplicativos-a-la-medida": PropioApp,
  "agentes-de-ia": PropioAgente,
  "videos-con-ia": PropioVideo,
};

/* ───────────── Datos para buscadores ───────────── */

function datosEstructurados(s: Servicio) {
  const servicio = {
    "@type": "Service",
    name: s.nombre,
    description: s.seo.descripcion,
    url: `${SITE.url}/servicios/${s.slug}/`,
    provider: { "@id": `${SITE.url}/#empresa` },
    areaServed: { "@type": "Country", name: "Colombia" },
  };
  if (s.slug !== "videos-con-ia") return servicio;
  return {
    "@graph": [
      servicio,
      {
        "@type": "VideoObject",
        name: VIDEO_PRINCIPAL.titulo,
        description: VIDEO_PRINCIPAL.descripcion,
        thumbnailUrl: `${SITE.url}${VIDEO_PRINCIPAL.poster}`,
        contentUrl: `${SITE.url}${VIDEO_PRINCIPAL.src}`,
        uploadDate: VIDEO_PRINCIPAL.fecha,
        duration: VIDEO_PRINCIPAL.duracionIso,
      },
    ],
  };
}

function Usos({ servicio }: { servicio: Servicio }) {
  const lista = useEntrada<HTMLDListElement>("sube", true);
  if (servicio.slug === "videos-con-ia") {
    return <UsosConClip titulo={servicio.usosTitulo} usos={servicio.usos} />;
  }
  return (
    <div className="container-page">
      <TituloSeccion>{servicio.usosTitulo}</TituloSeccion>
      <dl ref={lista} className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {servicio.usos.map((uso) => (
          <div key={uso.titulo} className="regla pt-6">
            <dt className="text-xl font-semibold leading-snug">{uso.titulo}</dt>
            <dd className="mt-2 leading-relaxed text-foreground-muted">{uso.detalle}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function ServicioDetalle() {
  const { slug } = useParams<{ slug: string }>();
  const servicio = servicioPorSlug(slug);
  if (!servicio) return <NotFound />;

  const Propio = PROPIOS[servicio.slug];
  const otros = SERVICIOS.filter((s) => s.slug !== servicio.slug);

  return (
    <>
      <SEO
        title={servicio.seo.titulo}
        description={servicio.seo.descripcion}
        path={`/servicios/${servicio.slug}`}
        jsonLd={datosEstructurados(servicio)}
      />

      <header className="relative isolate">
        <CampoDePuntos className="text-primary [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="container-page pb-16 pt-8 md:pb-24 lg:pb-16 lg:pt-6">
          <Breadcrumbs items={[{ label: "Servicios", path: "/servicios" }, { label: servicio.nombre }]} />
          <div className="mt-8 grid items-center gap-12 lg:mt-3 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <h1 className="titulo-1 !text-[clamp(2.1rem,3.9vw,3.4rem)] lg:!text-[min(3.9vw,7svh,3.4rem)]">{servicio.titular}</h1>
              <p className="entradilla mt-6 max-w-[54ch]">{servicio.entradilla}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <EnlaceWhatsApp mensaje={servicio.mensajeWhatsApp}>Cotizar por WhatsApp</EnlaceWhatsApp>
                {servicio.slug === "videos-con-ia" ? (
                  <CineVideo
                    video={VIDEO_PRINCIPAL}
                    className="focus-ring inline-flex min-h-[54px] items-center gap-3 !rounded-[10px] px-4 text-[17px] font-semibold transition-colors hover:text-primary"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-action text-white">
                      <FiPlay size={16} className="ml-0.5" aria-hidden />
                    </span>
                    Ver un video completo ({VIDEO_PRINCIPAL.duracion})
                  </CineVideo>
                ) : (
                  <a href="#precio" className="enlace px-3 text-[17px]">
                    {servicio.slug === "paginas-web" ? "Ver planes y precios" : "De qué depende el valor"}
                  </a>
                )}
              </div>
            </div>
            <div {...inclinar(5)} className="se-inclina">
              {MUESTRAS[servicio.slug]}
            </div>
          </div>
        </div>
      </header>

      <section className="section-y bg-background-alt">
        <Usos servicio={servicio} />
      </section>

      <Propio />

      <section id="precio" className="section-y border-t border-border">
        {servicio.slug === "paginas-web" ? (
          <div className="container-page">
            <SectionHeading title={servicio.precioTitulo} description={servicio.precio[0]} />
            <PlanesWeb />
            <Mensualidad />
          </div>
        ) : (
          <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <TituloSeccion>{servicio.precioTitulo}</TituloSeccion>
              <p className="entradilla mt-5 max-w-[40ch]">
                Cada proyecto es distinto, así que se cotiza. Te confirmamos el valor antes de empezar.
              </p>
            </div>
            <ul className="divide-y divide-border border-y border-border text-lg">
              {servicio.precio.map((p) => (
                <li key={p} className="py-4 leading-snug">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <Proceso />
      <Preguntas titulo={`Preguntas sobre ${servicio.nombre.toLowerCase().replace("ia", "IA")}`} faqs={servicio.preguntas} />

      <nav aria-label="Otros servicios" className="border-t border-border">
        <ul className="container-page grid md:grid-cols-3">
          {otros.map((o) => (
            <li key={o.slug} className="border-border max-md:border-b max-md:last:border-b-0 md:border-l md:first:border-l-0">
              <Link
                to={`/servicios/${o.slug}`}
                className="focus-ring se-llena group block h-full px-5 py-8 transition-colors duration-300 [--llena:rgb(var(--color-action))] hover:text-white md:px-8 md:py-10"
              >
                <span className="titulo-3 block">{o.nombre}</span>
                <span className="mt-1 block text-foreground-muted transition-colors duration-300 group-hover:text-white/90">{o.corto}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Cierre mensaje={servicio.mensajeWhatsApp} servicio={servicio.slug} />
    </>
  );
}
