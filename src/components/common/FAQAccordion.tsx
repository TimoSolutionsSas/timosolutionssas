import { useId, useState } from "react";
import { FiPlus } from "react-icons/fi";
import type { FAQ } from "@/types/content";
import { useEntrada } from "@/utils/entrada";
import { cn } from "@/utils/cn";

/**
 * Las respuestas están siempre en el HTML, aunque se vean cerradas: así las
 * lee un buscador y se encuentran con Ctrl+F al abrirlas.
 */
export function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const base = useId();
  const lista = useEntrada<HTMLDivElement>("sube", true);

  return (
    <div ref={lista} className="divide-y divide-border border-y border-border">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        const idRespuesta = `${base}-${faq.id}`;
        return (
          <div key={faq.id}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                aria-controls={idRespuesta}
                className="focus-ring flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold transition-colors hover:text-primary"
              >
                {faq.question}
                <FiPlus
                  size={22}
                  aria-hidden
                  className={cn(
                    "shrink-0 text-primary transition-transform duration-300",
                    isOpen && "rotate-45"
                  )}
                />
              </button>
            </h3>
            <div
              id={idRespuesta}
              className={cn(
                "grid transition-[grid-template-rows,visibility] duration-300 ease-out",
                isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
              )}
            >
              <p className="overflow-hidden text-foreground-muted">
                <span className="block max-w-[68ch] pb-6 leading-relaxed">{faq.answer}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
