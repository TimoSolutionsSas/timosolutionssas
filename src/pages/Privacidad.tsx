import type { ReactNode } from "react";
import { SEO } from "@/components/common/SEO";
import { EncabezadoPagina } from "@/components/common/EncabezadoPagina";
import { SITE } from "@/config/site";
import { FORMULARIO_CONECTADO } from "@/services/contactService";

const VIGENCIA = "28 de diciembre de 2026";

function Apartado({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6">
      <h2 className="titulo-3">{titulo}</h2>
      {children}
    </section>
  );
}

export default function Privacidad() {
  return (
    <>
      <SEO
        title="Política de tratamiento de datos personales"
        description="Qué datos recoge TI.MO SOLUTIONS en su sitio web, para qué los usa y cómo puedes consultarlos, corregirlos o pedir que se borren."
        path="/privacidad"
      />
      <EncabezadoPagina
        migas={[{ label: "Privacidad y datos" }]}
        titulo="Política de tratamiento de datos personales"
        entradilla="Qué datos te pedimos, para qué los usamos y cómo puedes consultarlos, corregirlos o pedir que los borremos."
      />

      <div className="container-page section-y flex max-w-[1240px] flex-col gap-11 text-[17px] leading-relaxed [&>*]:max-w-[72ch]">
        <Apartado titulo="Quién es el responsable">
          <p>
            {SITE.legalName}, persona natural con NIT {SITE.nit}, que trabaja con la marca {SITE.name}, con
            domicilio en {SITE.address.full}. Correo:{" "}
            <a href={`mailto:${SITE.email}`} className="enlace">
              {SITE.email}
            </a>
            . Esta política se rige por la Ley 1581 de 2012 y sus normas reglamentarias.
          </p>
        </Apartado>

        <Apartado titulo="Qué datos recogemos">
          <ul>
            {FORMULARIO_CONECTADO ? (
              <>
                <li>
                  <strong>Formulario de contacto:</strong> nombre, apellido, correo, celular, ciudad, el
                  servicio que te interesa y el mensaje que escribas.
                </li>
                <li>
                  <strong>Suscripción a novedades:</strong> tu correo electrónico.
                </li>
              </>
            ) : (
              <li>
                <strong>Formulario de contacto:</strong> nombre, ciudad, el servicio que te interesa y el
                mensaje que escribas. El sitio no los guarda: abre WhatsApp con el mensaje escrito y tú
                decides si lo envías.
              </li>
            )}
            <li>
              <strong>WhatsApp y correo:</strong> tu número o tu dirección, y lo que nos cuentes en la
              conversación.
            </li>
          </ul>
          <p>
            No te pedimos datos sensibles, como información de salud, ni claves o datos bancarios. Por
            favor no los escribas en el formulario.
          </p>
        </Apartado>

        <Apartado titulo="Para qué los usamos">
          <ul>
            <li>Responder tu solicitud y enviarte una cotización.</li>
            <li>Hacer seguimiento al servicio que contrates.</li>
            {FORMULARIO_CONECTADO && <li>Enviarte novedades, solo si te suscribiste a ellas.</li>}
          </ul>
          <p>No vendemos tus datos ni los entregamos a terceros para que te hagan publicidad.</p>
        </Apartado>

        <Apartado titulo="Dónde se guardan">
          <p>
            {FORMULARIO_CONECTADO &&
              `Lo que envías por el formulario se guarda en una hoja de cálculo de Google a la que solo accede ${SITE.name}. Google actúa como encargado y puede tener sus servidores fuera de Colombia. `}
            Las conversaciones quedan en nuestras cuentas de WhatsApp y de correo. Conservamos tus datos
            mientras sean necesarios para atenderte o para cumplir una obligación legal.
          </p>
        </Apartado>

        <Apartado titulo="Servicios de otras empresas en este sitio">
          <ul>
            <li>El mapa de la página de contacto lo muestra Google Maps.</li>
            <li>Las letras del sitio se cargan desde Google Fonts.</li>
            <li>Los botones de WhatsApp abren la aplicación de Meta, que tiene su propia política.</li>
          </ul>
          <p>
            Este sitio no usa cookies de publicidad. En tu navegador solo se guarda si prefieres el modo
            claro o el oscuro, y si quieres ver las animaciones.
          </p>
        </Apartado>

        <Apartado titulo="DeclaraSinMiedo">
          <p>
            La aplicación DeclaraSinMiedo funciona en tu computador. Tus documentos y tus cifras no se
            envían a {SITE.name}. Esta política cubre solo los datos que nos entregas por este sitio, por
            WhatsApp o por correo.
          </p>
        </Apartado>

        <Apartado titulo="Tus derechos">
          <p>Puedes, en cualquier momento y sin costo:</p>
          <ul>
            <li>Saber qué datos tuyos tenemos y para qué los usamos.</li>
            <li>Pedir que los actualicemos o los corrijamos.</li>
            <li>Pedir la prueba de la autorización que nos diste.</li>
            <li>Retirar tu autorización o pedir que los borremos, si no hay un deber legal de conservarlos.</li>
            <li>
              Presentar una queja ante la Superintendencia de Industria y Comercio, después de haber hecho
              el trámite con nosotros.
            </li>
          </ul>
        </Apartado>

        <Apartado titulo="Cómo ejercerlos">
          <p>
            Escribe a{" "}
            <a href={`mailto:${SITE.email}?subject=Datos%20personales`} className="enlace">
              {SITE.email}
            </a>{" "}
            con el asunto «Datos personales», tu nombre y lo que necesitas. Respondemos las consultas en
            máximo 10 días hábiles y los reclamos en máximo 15 días hábiles, que son los plazos de la ley.
          </p>
        </Apartado>

        <Apartado titulo="Vigencia">
          <p>
            Esta política rige desde el {VIGENCIA}. Si cambia de forma importante, lo avisaremos en esta
            misma página.
          </p>
        </Apartado>
      </div>
    </>
  );
}
