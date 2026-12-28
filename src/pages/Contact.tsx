import { useId, useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { FiCheckCircle } from "react-icons/fi";
import { SEO } from "@/components/common/SEO";
import { EncabezadoPagina } from "@/components/common/EncabezadoPagina";
import { EnlaceWhatsApp } from "@/components/common/EnlaceWhatsApp";
import { Input } from "@/components/common/Input";
import { Textarea } from "@/components/common/Textarea";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { GoogleMap } from "@/components/shared/GoogleMap";
import { SocialLinks } from "@/components/shared/SocialLinks";
import {
  FORMULARIO_CONECTADO,
  mensajeParaWhatsApp,
  submitContactForm,
} from "@/services/contactService";
import { SERVICIOS, servicioPorSlug } from "@/data/servicios";
import {
  isContactFormValid,
  validateContactForm,
  validateWhatsAppForm,
  type ContactFormErrors,
} from "@/utils/validators";
import { buildWhatsAppUrl, SITE, WHATSAPP_MESSAGES } from "@/config/site";
import type { ContactFormData } from "@/types/contact";

const SIN_DEFINIR = "Todavía no sé, necesito orientación";

const OPCIONES_SERVICIO = [
  SIN_DEFINIR,
  ...SERVICIOS.map((s) => s.nombre),
  "DeclaraSinMiedo",
  "Soporte técnico de computadores",
].map((nombre) => ({ label: nombre, value: nombre }));

const FORMULARIO_VACIO: ContactFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  city: "",
  service: SIN_DEFINIR,
  message: "",
  consent: false,
};

export default function Contact() {
  const [parametros] = useSearchParams();
  const idConsentimiento = useId();
  const formulario = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<ContactFormData>(() => ({
    ...FORMULARIO_VACIO,
    service: servicioPorSlug(parametros.get("servicio") ?? undefined)?.nombre ?? SIN_DEFINIR,
  }));
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function updateField<K extends keyof ContactFormData>(field: K, value: ContactFormData[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    // El aviso se va en cuanto la persona corrige, no al volver a enviar.
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = FORMULARIO_CONECTADO
      ? validateContactForm(form)
      : validateWhatsAppForm(form);
    setErrors(validationErrors);
    if (!isContactFormValid(validationErrors)) {
      requestAnimationFrame(() =>
        formulario.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      );
      return;
    }

    if (!FORMULARIO_CONECTADO) {
      window.open(buildWhatsAppUrl(mensajeParaWhatsApp(form)), "_blank", "noopener");
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await submitContactForm(form);
      setIsSuccess(true);
      setForm(FORMULARIO_VACIO);
    } catch {
      setSubmitError(
        "No se pudo enviar el mensaje. Lo que escribiste sigue aquí: inténtalo de nuevo o envíalo por WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <SEO
        title="Contacto"
        description="Cuéntanos tu proyecto por WhatsApp o por el formulario: páginas web, aplicativos, agentes de IA, videos con IA, DeclaraSinMiedo o soporte técnico."
        path="/contacto"
      />
      <EncabezadoPagina
        migas={[{ label: "Contacto" }]}
        titulo="Cuéntanos qué necesitas"
        entradilla="Con tus palabras está bien. Entre más nos cuentes, más precisa será la propuesta."
      />

      <section className="section-y !pt-12">
        <div className="container-page grid gap-14 lg:grid-cols-[1.45fr_1fr] lg:gap-20">
          <div>
            {isSuccess ? (
              <div role="status" className="flex flex-col items-start gap-4 py-6">
                <FiCheckCircle className="text-success" size={52} aria-hidden />
                <h2 className="titulo-2">Mensaje enviado</h2>
                <p className="entradilla max-w-[46ch]">
                  Ya lo recibimos. Te vamos a responder al correo o al celular que nos dejaste.
                </p>
                <Button variant="outline" onClick={() => setIsSuccess(false)}>
                  Enviar otro mensaje
                </Button>
              </div>
            ) : (
              <form ref={formulario} onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                <Select
                  label="¿Qué necesitas?"
                  value={form.service}
                  onChange={(e) => updateField("service", e.target.value)}
                  options={OPCIONES_SERVICIO}
                />
                <Textarea
                  label="Cuéntanos un poco más"
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  error={errors.message}
                  maxLength={3000}
                  placeholder="Por ejemplo: tengo una panadería y quiero que me hagan pedidos por WhatsApp."
                />
                <div className="grid gap-6 sm:grid-cols-2">
                  <Input
                    label="Nombre"
                    autoComplete="given-name"
                    maxLength={80}
                    value={form.firstName}
                    onChange={(e) => updateField("firstName", e.target.value)}
                    error={errors.firstName}
                  />
                  {FORMULARIO_CONECTADO && (
                    <>
                      <Input
                        label="Apellido"
                        autoComplete="family-name"
                        maxLength={80}
                        value={form.lastName}
                        onChange={(e) => updateField("lastName", e.target.value)}
                        error={errors.lastName}
                      />
                      <Input
                        label="Correo electrónico"
                        type="email"
                        autoComplete="email"
                        maxLength={150}
                        value={form.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        error={errors.email}
                      />
                      <Input
                        label="Celular"
                        type="tel"
                        autoComplete="tel"
                        maxLength={20}
                        value={form.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        error={errors.phone}
                      />
                    </>
                  )}
                  <Input
                    label="Ciudad"
                    autoComplete="address-level2"
                    maxLength={80}
                    value={form.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    error={errors.city}
                  />
                </div>

                {FORMULARIO_CONECTADO && (
                  <div>
                    <div className="flex items-start gap-3">
                      <input
                        id={idConsentimiento}
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => updateField("consent", e.target.checked)}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? `${idConsentimiento}-error` : undefined}
                        className="focus-ring mt-1 h-5 w-5 shrink-0 accent-[#0a5fb4]"
                      />
                      <label htmlFor={idConsentimiento} className="leading-snug">
                        Autorizo a {SITE.legalName} ({SITE.name}) a usar estos datos para responder mi solicitud, según la{" "}
                        <Link to="/privacidad" className="enlace">
                          política de tratamiento de datos
                        </Link>
                        .
                      </label>
                    </div>
                    {errors.consent && (
                      <p id={`${idConsentimiento}-error`} className="mt-2 text-[15px] text-error">
                        {errors.consent}
                      </p>
                    )}
                  </div>
                )}

                {submitError && (
                  <div role="alert" className="rounded-[10px] border border-error/40 bg-error/10 px-4 py-3">
                    <p className="text-error">{submitError}</p>
                    <a
                      href={buildWhatsAppUrl(mensajeParaWhatsApp(form))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="enlace mt-2 inline-block"
                    >
                      Enviar este mensaje por WhatsApp
                    </a>
                  </div>
                )}

                {FORMULARIO_CONECTADO ? (
                  <Button type="submit" size="lg" isLoading={isSubmitting} className="self-start">
                    Enviar mensaje
                  </Button>
                ) : (
                  <div>
                    <Button
                      type="submit"
                      variant="whatsapp"
                      size="lg"
                      icon={<FaWhatsapp size={20} aria-hidden />}
                    >
                      Continuar en WhatsApp
                    </Button>
                    <p className="mt-3 text-[15px] text-foreground-muted">
                      Se abre WhatsApp con tu mensaje escrito. Tú decides si lo envías.
                    </p>
                  </div>
                )}
              </form>
            )}
          </div>

          <aside className="flex flex-col gap-9">
            <div>
              <h2 className="titulo-3">¿Prefieres escribir ya?</h2>
              <p className="mb-5 mt-2 text-foreground-muted">
                Por WhatsApp puedes enviar también audios, fotos y archivos.
              </p>
              <EnlaceWhatsApp mensaje={WHATSAPP_MESSAGES.general}>Abrir WhatsApp</EnlaceWhatsApp>
            </div>

            <dl className="grid gap-5 border-t border-border pt-8">
              <div>
                <dt className="font-semibold">Correo</dt>
                <dd>
                  <a href={`mailto:${SITE.email}`} className="enlace !font-normal">
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Horario</dt>
                <dd className="text-foreground-muted">{SITE.hours.weekdays}</dd>
              </div>
              <div>
                <dt className="font-semibold">Dónde estamos</dt>
                <dd className="text-foreground-muted">
                  {SITE.address.full}. Los servicios digitales se hacen en línea; el soporte técnico se
                  presta en Chía y la Sabana de Bogotá.
                </dd>
              </div>
            </dl>
            <SocialLinks className="text-primary" />
            <GoogleMap className="h-64" />
          </aside>
        </div>
      </section>
    </>
  );
}
