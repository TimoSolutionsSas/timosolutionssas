import { useEffect, useRef } from "react";
import { NavLink as RouterNavLink } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { NAV_LINKS, WHATSAPP_MESSAGES } from "@/config/site";
import { SERVICIOS } from "@/data/servicios";
import { cn } from "@/utils/cn";
import { EnlaceWhatsApp } from "@/components/common/EnlaceWhatsApp";
import { Logo } from "@/components/common/Logo";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Menú de celular a pantalla completa. Se abre desde el botón, como punto. */
export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const dialogo = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialogo.current;
    if (!el) return;
    if (isOpen && !el.open) el.showModal();
    if (!isOpen && el.open) el.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogo}
      aria-label="Menú"
      onClose={onClose}
      style={{ "--punto-x": "calc(100% - 42px)", "--punto-y": "80px" } as React.CSSProperties}
      className="cine !bg-background !text-foreground lg:hidden"
    >
      <div className="flex min-h-full flex-col px-5 pb-8 pt-4 sm:px-8">
        <div className="flex items-center justify-between">
          <Logo className="h-9 w-auto" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="focus-ring flex h-12 w-12 items-center justify-center !rounded-full"
          >
            <FiX size={26} />
          </button>
        </div>

        <nav aria-label="Menú" className="mt-6">
          <ul className="divide-y divide-border">
            {NAV_LINKS.map((link) => (
              <li key={link.path} className="py-1">
                <RouterNavLink
                  to={link.path}
                  end
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      "focus-ring titulo-3 flex min-h-[52px] items-center",
                      isActive && "text-primary"
                    )
                  }
                >
                  {link.label}
                </RouterNavLink>
                {link.path === "/servicios" && (
                  <ul className="pb-3">
                    {SERVICIOS.map(({ slug, nombre, icono: Icono }) => (
                      <li key={slug}>
                        <RouterNavLink
                          to={`/servicios/${slug}`}
                          onClick={onClose}
                          className={({ isActive }) =>
                            cn(
                              "focus-ring flex min-h-11 items-center gap-3 text-[17px]",
                              isActive ? "text-primary" : "text-foreground-muted"
                            )
                          }
                        >
                          <Icono size={19} aria-hidden className="text-primary" />
                          {nombre}
                        </RouterNavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <EnlaceWhatsApp mensaje={WHATSAPP_MESSAGES.general} className="mt-auto w-full">
          Cotizar por WhatsApp
        </EnlaceWhatsApp>
      </div>
    </dialog>
  );
}
