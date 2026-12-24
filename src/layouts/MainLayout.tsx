import { Outlet } from "react-router-dom";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { InvitacionMovimiento } from "@/components/common/InvitacionMovimiento";
import { AvisoDeclara } from "@/components/layout/AvisoDeclara";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export function MainLayout() {
  useScrollToTop();

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenido"
        className="sr-only z-[70] rounded-b-lg bg-action px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-0"
      >
        Saltar al contenido
      </a>
      <AvisoDeclara />
      <Navbar />
      <InvitacionMovimiento />
      <main id="contenido" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
