import { useEffect, useRef, useState } from "react";
import { Link, NavLink as RouterNavLink, useLocation } from "react-router-dom";
import { FiChevronDown, FiMenu, FiMoon, FiSun } from "react-icons/fi";
import { NAV_LINKS } from "@/config/site";
import { SERVICIOS } from "@/data/servicios";
import { useDarkMode } from "@/hooks/useDarkMode";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { useOnClickOutside } from "@/hooks/useOnClickOutside";
import { cn } from "@/utils/cn";
import { puntoDelEvento } from "@/utils/transicionPunto";
import { clasesBoton } from "@/components/common/clasesBoton";
import { Logo } from "@/components/common/Logo";
import { AvanceLectura } from "./AvanceLectura";
import { MobileMenu } from "./MobileMenu";

const CLASE_ENLACE =
  "focus-ring flex min-h-11 items-center px-3 text-[16px] font-medium transition-colors";

export function Navbar() {
  const scrolled = useScrollPosition(60);
  const { isDark, toggleDarkMode } = useDarkMode();
  const [serviciosAbierto, setServiciosAbierto] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const itemServicios = useRef<HTMLLIElement>(null!);
  const botonServicios = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  // Las fichas de páginas web viven en /catalogo por sus enlaces antiguos,
  // pero pertenecen a Servicios.
  const enFichaWeb = pathname.startsWith("/catalogo/pagina-web-");
  const enServicios = enFichaWeb || pathname.startsWith("/servicios");

  useOnClickOutside(itemServicios, () => setServiciosAbierto(false));

  useEffect(() => {
    setServiciosAbierto(false);
    setMenuAbierto(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-background transition-[border-color,box-shadow] duration-300",
          scrolled ? "border-border shadow-card" : "border-transparent"
        )}
      >
        <div className="container-page flex h-[72px] items-center justify-between gap-4">
          <Link to="/" className="focus-ring shrink-0" aria-label="TI.MO SOLUTIONS, inicio">
            <Logo className="h-9 w-auto sm:h-10" />
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center">
              {NAV_LINKS.filter((link) => link.path !== "/contacto").map((link) =>
                link.path === "/servicios" ? (
                  <li
                    key={link.path}
                    ref={itemServicios}
                    className="relative"
                    onKeyDown={(e) => {
                      if (e.key === "Escape" && serviciosAbierto) {
                        setServiciosAbierto(false);
                        botonServicios.current?.focus();
                      }
                    }}
                  >
                    <button
                      ref={botonServicios}
                      type="button"
                      onClick={() => setServiciosAbierto((previo) => !previo)}
                      aria-expanded={serviciosAbierto}
                      aria-controls="menu-servicios"
                      className={cn(
                        CLASE_ENLACE,
                        "gap-1.5",
                        enServicios ? "text-primary" : "hover:text-primary"
                      )}
                    >
                      {link.label}
                      <FiChevronDown
                        size={17}
                        aria-hidden
                        className={cn("transition-transform duration-300", serviciosAbierto && "rotate-180")}
                      />
                    </button>
                    {/* Siempre está en el HTML, aunque se vea cerrada: así un
                        buscador encuentra desde el menú cada página de servicio. */}
                    <div
                      id="menu-servicios"
                      hidden={!serviciosAbierto}
                      style={{ "--punto-x": "60px", "--punto-y": "0px" } as React.CSSProperties}
                      className="se-abre absolute left-0 top-full w-[430px] rounded-[14px] border border-border bg-background p-2 [animation-duration:0.35s]"
                    >
                      <ul>
                        {SERVICIOS.map(({ slug, nombre, corto, icono: Icono }) => (
                          <li key={slug}>
                            <Link
                              to={`/servicios/${slug}`}
                              onClick={() => setServiciosAbierto(false)}
                              className="focus-ring group flex items-center gap-4 !rounded-[10px] p-3 transition-colors hover:bg-background-alt"
                            >
                              <Icono size={22} aria-hidden className="shrink-0 text-primary" />
                              <span>
                                <span className="block font-semibold">{nombre}</span>
                                <span className="block text-[15px] text-foreground-muted">{corto}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        to="/servicios"
                        onClick={() => setServiciosAbierto(false)}
                        className="focus-ring mt-1 block !rounded-[10px] border-t border-border p-3 font-semibold text-primary hover:underline"
                      >
                        Comparar los servicios
                      </Link>
                    </div>
                  </li>
                ) : (
                  <li key={link.path}>
                    <RouterNavLink
                      to={link.path}
                      className={({ isActive }) =>
                        cn(CLASE_ENLACE, isActive && !enFichaWeb ? "text-primary" : "hover:text-primary")
                      }
                    >
                      {link.label}
                    </RouterNavLink>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={(e) => toggleDarkMode(puntoDelEvento(e, e.currentTarget))}
              aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
              className="focus-ring flex h-11 w-11 items-center justify-center !rounded-full text-foreground-muted transition-colors hover:text-primary"
            >
              {isDark ? <FiSun size={19} /> : <FiMoon size={19} />}
            </button>
            <Link to="/contacto" className={clasesBoton("primary", "sm", "max-sm:hidden")}>
              Cotizar proyecto
            </Link>
            <button
              type="button"
              onClick={() => setMenuAbierto(true)}
              aria-label="Abrir menú"
              className="focus-ring flex h-11 w-11 items-center justify-center !rounded-full hover:text-primary lg:hidden"
            >
              <FiMenu size={24} />
            </button>
          </div>
        </div>
        <AvanceLectura />
      </header>

      <MobileMenu isOpen={menuAbierto} onClose={() => setMenuAbierto(false)} />
    </>
  );
}
