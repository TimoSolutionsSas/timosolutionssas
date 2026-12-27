import { useParams } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { FiCheck, FiClock, FiShield, FiTag } from "react-icons/fi";
import { SEO } from "@/components/common/SEO";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Gallery } from "@/components/product/Gallery";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { productRepository } from "@/services/productRepository";
import { ALOJAMIENTO } from "@/config/alojamiento";
import { CATEGORY_LABELS } from "@/config/catalog";
import { formatItemPrice } from "@/utils/formatPrice";
import { whatsAppUrlForItem, whatsAppUrlForPurchase } from "@/utils/whatsapp";
import { IconoCategoria } from "@/components/product/IconoCategoria";
import { PuntoAlojamiento } from "@/components/servicios/PuntoAlojamiento";
import { NotFound } from "@/pages/NotFound";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const item = slug ? productRepository.getBySlug(slug) : undefined;

  if (!item) return <NotFound />;

  const related = productRepository.getRelated(item, 4);
  const isService = item.type === "servicio";
  const esPaginaWeb = item.category === "paginas-web";

  return (
    <>
      <SEO
        title={item.name}
        description={item.shortDescription}
        path={`/catalogo/${item.slug}`}
        type="product"
      />

      <section className="pb-16 pt-8 md:pt-10">
        <div className="container-page">
          <Breadcrumbs
            items={
              esPaginaWeb
                ? [
                    { label: "Servicios", path: "/servicios" },
                    { label: "Páginas web", path: "/servicios/paginas-web" },
                    { label: item.name },
                  ]
                : [
                    { label: "Soporte técnico", path: "/catalogo" },
                    {
                      label: CATEGORY_LABELS[item.category],
                      path: `/catalogo?categoria=${item.category}`,
                    },
                    { label: item.name },
                  ]
            }
          />

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div
            >
              <Gallery
                images={item.images}
                name={item.name}
                icono={<IconoCategoria categoria={item.category} size={96} />}
              />
            </div>

            <div
              className="flex flex-col gap-5"
            >
              <div className="flex flex-wrap gap-2">
                <Badge variant={isService ? "primary" : "accent"}>
                  {isService ? "Servicio" : "Producto"}
                </Badge>
                {item.isNew && <Badge variant="success">Nuevo</Badge>}
                {item.isBestSeller && <Badge variant="muted">Más pedido</Badge>}
                {!item.available && <Badge variant="error">No disponible</Badge>}
              </div>

              <h1
                className="titulo-2"
              >
                {item.name}
              </h1>

              <div className="flex items-center gap-3">
                <span className="font-display text-3xl font-semibold">
                  {formatItemPrice(item)}
                </span>
                <span className="text-[15px] text-foreground-muted">
                  Código {item.sku}
                </span>
              </div>

              {item.priceNote && (
                <p
                  className="rounded-xl bg-background-alt px-4 py-3 text-[15px] text-foreground-muted"
                >
                  {item.priceNote}
                </p>
              )}

              <p className="text-foreground-muted">
                {item.description}
              </p>

              <ul className="flex flex-col gap-2">
                {item.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-[15px]">
                    <FiCheck className="mt-0.5 shrink-0 text-success" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {item.usoWeb && (
                <div className="rounded-xl bg-background-alt px-4 py-4 text-[15px]">
                  <p className="flex items-start gap-2.5 font-semibold">
                    <PuntoAlojamiento uso={item.usoWeb} />
                    {ALOJAMIENTO[item.usoWeb].etiqueta}
                  </p>
                  <p className="mt-1.5 leading-relaxed text-foreground-muted">
                    {ALOJAMIENTO[item.usoWeb].detalle}
                  </p>
                </div>
              )}

              <div
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {isService ? (
                  <>
                    {item.duration && (
                      <div className="flex items-center gap-3 rounded-xl border border-border p-3">
                        <FiClock className="shrink-0 text-primary" />
                        <div>
                          <p className="text-[14px] text-foreground-muted">
                            Tiempo estimado
                          </p>
                          <p className="text-[15px] font-medium">{item.duration}</p>
                        </div>
                      </div>
                    )}
                    {item.warranty && (
                      <div className="flex items-center gap-3 rounded-xl border border-border p-3">
                        <FiShield className="shrink-0 text-primary" />
                        <div>
                          <p className="text-[14px] text-foreground-muted">Garantía</p>
                          <p className="text-[15px] font-medium">{item.warranty}</p>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    {item.brand && (
                      <div className="flex items-center gap-3 rounded-xl border border-border p-3">
                        <FiTag className="shrink-0 text-primary" />
                        <div>
                          <p className="text-[14px] text-foreground-muted">Marca</p>
                          <p className="text-[15px] font-medium">{item.brand}</p>
                        </div>
                      </div>
                    )}
                    {item.warranty && (
                      <div className="flex items-center gap-3 rounded-xl border border-border p-3">
                        <FiShield className="shrink-0 text-primary" />
                        <div>
                          <p className="text-[14px] text-foreground-muted">Garantía</p>
                          <p className="text-[15px] font-medium">{item.warranty}</p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {isService && !esPaginaWeb && (
                <p className="text-[15px] text-foreground-muted">
                  Si tu equipo es un portátil, recuerda traerlo junto con su
                  cargador.
                </p>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href={whatsAppUrlForPurchase(item)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button
                    variant="whatsapp"
                    size="lg"
                    icon={<FaWhatsapp size={20} />}
                    fullWidth
                  >
                    {isService ? "Cotizar por WhatsApp" : "Comprar por WhatsApp"}
                  </Button>
                </a>
                <a
                  href={whatsAppUrlForItem(item)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button variant="outline" size="lg" fullWidth>
                    Preguntar algo antes
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RelatedProducts items={related} />
    </>
  );
}
