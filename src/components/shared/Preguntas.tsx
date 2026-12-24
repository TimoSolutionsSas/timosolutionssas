import { FAQAccordion } from "@/components/common/FAQAccordion";
import type { FAQ } from "@/types/content";

/** Preguntas en dos columnas: el título queda a la vista mientras se leen. */
export function Preguntas({ titulo, faqs }: { titulo: string; faqs: FAQ[] }) {
  return (
    <section className="section-y">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <h2 className="titulo-2 self-start lg:sticky lg:top-28">{titulo}</h2>
        <FAQAccordion faqs={faqs} />
      </div>
    </section>
  );
}
