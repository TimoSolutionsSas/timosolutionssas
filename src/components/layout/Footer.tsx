import { Link } from "react-router-dom";
import { FORMULARIO_CONECTADO } from "@/services/contactService";
import { SITE } from "@/config/site";
import { SERVICIOS } from "@/data/servicios";
import { Logo } from "@/components/common/Logo";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { BotonPausa } from "@/components/common/BotonPausa";
import { Newsletter } from "@/components/shared/Newsletter";

const CLASE_ENLACE = "focus-ring inline-block py-1.5 text-white/75 transition-colors hover:text-white";
const TITULO = "mb-3 text-[17px] font-semibold text-white";

export function Footer() {
  const telefono = SITE.whatsappNumber.replace(/^57(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3");

  return (
    <footer className="sobre-oscuro bg-secondary text-white">
      <div className="container-page grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.35fr]">
        <div>
          <Link to="/" className="focus-ring inline-block" aria-label="TI.MO SOLUTIONS, inicio">
            <Logo claro className="h-11 w-auto" />
          </Link>
          <p className="mt-6 max-w-[34ch] leading-relaxed text-white/75">{SITE.lema}</p>
          {/* data-nosnippet: sale en todas las páginas y Google lo estaba mostrando
              en lugar de la descripción de cada una. Solo se admite en div, span
              y section. */}
          <div data-nosnippet className="mt-3 max-w-[34ch] text-[15px] leading-relaxed text-white/75">
            Se dice «{SITE.nombreHablado}». Desarrollo de software e inteligencia artificial hecho en Chía,
            Colombia.
          </div>
          <SocialLinks className="mt-6" />
        </div>

        <nav aria-label="Servicios">
          <h2 className={TITULO}>Servicios</h2>
          <ul>
            <li>
              <Link to="/servicios" className={CLASE_ENLACE}>
                Todos los servicios
              </Link>
            </li>
            {SERVICIOS.map((s) => (
              <li key={s.slug}>
                <Link to={`/servicios/${s.slug}`} className={CLASE_ENLACE}>
                  {s.nombre}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/catalogo" className={CLASE_ENLACE}>
                Soporte técnico y repuestos
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="La empresa">
          <h2 className={TITULO}>La empresa</h2>
          <ul>
            <li>
              <Link to="/declarasinmiedo" className={CLASE_ENLACE}>
                DeclaraSinMiedo
              </Link>
            </li>
            <li>
              <Link to="/nosotros" className={CLASE_ENLACE}>
                Nosotros
              </Link>
            </li>
            <li>
              <Link to="/contacto" className={CLASE_ENLACE}>
                Contacto
              </Link>
            </li>
            <li>
              <Link to="/laptop-3d" className={CLASE_ENLACE}>
                Portátil en 3D
              </Link>
            </li>
            <li>
              <Link to="/privacidad" className={CLASE_ENLACE}>
                Privacidad y datos
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={TITULO}>Escríbenos</h2>
          <ul>
            <li>
              <a
                href={`https://wa.me/${SITE.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className={CLASE_ENLACE}
              >
                WhatsApp {telefono}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={CLASE_ENLACE}>
                {SITE.email}
              </a>
            </li>
            <li className="py-1.5 text-white/75">{SITE.hours.weekdays}</li>
          </ul>
          {FORMULARIO_CONECTADO && (
            <>
              <p className="mb-2 mt-6 text-[17px] font-semibold">Recibe novedades por correo</p>
              <Newsletter />
            </>
          )}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-page flex flex-col justify-between gap-2 py-6 text-[15px] text-white/70 sm:flex-row sm:items-center sm:pr-28">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}
          </p>
          <p>
            {SITE.address.city}, {SITE.address.region}, {SITE.address.country}
          </p>
          <BotonPausa className="-ml-3 self-start text-white/80 hover:text-white sm:ml-0 sm:self-auto" />
        </div>
      </div>
    </footer>
  );
}
