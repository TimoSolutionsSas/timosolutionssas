import { FaWhatsapp } from "react-icons/fa";
import type { ReactNode } from "react";
import { buildWhatsAppUrl } from "@/config/site";
import type { ButtonProps } from "@/interfaces/component-props";
import { clasesBoton } from "./clasesBoton";

interface EnlaceWhatsAppProps {
  mensaje: string;
  children: ReactNode;
  size?: ButtonProps["size"];
  className?: string;
}

/** Botón verde que abre WhatsApp con el mensaje ya escrito. */
export function EnlaceWhatsApp({ mensaje, children, size = "lg", className }: EnlaceWhatsAppProps) {
  return (
    <a
      href={buildWhatsAppUrl(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      className={clasesBoton("whatsapp", size, className)}
    >
      <FaWhatsapp size={20} aria-hidden />
      <span>{children}</span>
    </a>
  );
}
