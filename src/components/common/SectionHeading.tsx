import type { SectionHeadingProps } from "@/interfaces/component-props";
import { useEntrada } from "@/utils/entrada";
import { cn } from "@/utils/cn";
import { TituloSeccion } from "./TituloSeccion";

/** Título de sección con su explicación debajo. */
export function SectionHeading({ title, description, align = "left" }: SectionHeadingProps) {
  const detalle = useEntrada<HTMLParagraphElement>();
  return (
    <div
      className={cn(
        "mb-10 flex max-w-3xl flex-col gap-4 md:mb-14",
        align === "center" && "mx-auto items-center text-center"
      )}
    >
      <TituloSeccion>{title}</TituloSeccion>
      {description && (
        <p ref={detalle} className="entradilla max-w-[62ch]">
          {description}
        </p>
      )}
    </div>
  );
}
