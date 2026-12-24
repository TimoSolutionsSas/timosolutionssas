import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/config/site";

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="focus-ring fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center !rounded-full bg-whatsapp text-white shadow-card-hover ring-2 ring-white/80 transition-colors hover:bg-whatsapp-dark sm:bottom-6 sm:right-6"
    >
      <FaWhatsapp size={28} aria-hidden />
    </a>
  );
}
