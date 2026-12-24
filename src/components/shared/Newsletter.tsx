import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { submitNewsletterSignup } from "@/services/contactService";
import { useToast } from "@/hooks/useToast";
import { Button } from "@/components/common/Button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useToast();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    try {
      await submitNewsletterSignup(email.trim());
      showToast("Listo, quedaste en la lista de novedades.", "success");
      setEmail("");
    } catch {
      showToast(
        "No se pudo guardar tu correo. Inténtalo de nuevo o escríbenos por WhatsApp.",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-sm">
      <div className="flex gap-2">
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tucorreo@ejemplo.com"
          aria-label="Correo electrónico para novedades"
          className="focus-ring min-h-12 w-full min-w-0 !rounded-[10px] border border-white/30 bg-white/5 px-4 text-white placeholder:text-white/60"
        />
        <Button
          type="submit"
          isLoading={isLoading}
          className="!bg-white !text-secondary hover:!bg-accent"
        >
          Suscribirme
        </Button>
      </div>
      <p className="mt-2 text-[14px] leading-snug text-white/70">
        Al suscribirte autorizas el uso de tu correo para enviarte novedades, según nuestra{" "}
        <Link to="/privacidad" className="focus-ring underline underline-offset-2 hover:text-white">
          política de datos
        </Link>
        .
      </p>
    </form>
  );
}
