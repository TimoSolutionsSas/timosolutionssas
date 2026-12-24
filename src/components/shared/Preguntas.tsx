import { FAQAccordion } from "@/components/common/FAQAccordion";
import { TituloSeccion } from "@/components/common/TituloSeccion";
import type { FAQ } from "@/types/content";

/** Preguntas en dos columnas: el título queda a la vista mientras se leen. */
export function Preguntas({ titulo, faqs }: { titulo: string; faqs: FAQ[] }) {
  return (
    <section className="section-y">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <TituloSeccion className="self-start lg:sticky lg:top-28">{titulo}</TituloSeccion>
        <FAQAccordion faqs={faqs} />
      </div>
    </section>
  );
}
