import type { SectionHeadingProps } from "@/interfaces/component-props";
import { cn } from "@/utils/cn";

/** Título de sección con su explicación debajo. */
export function SectionHeading({ title, description, align = "left" }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 flex max-w-3xl flex-col gap-4 md:mb-14",
        align === "center" && "mx-auto items-center text-center"
      )}
    >
      <h2 className="titulo-2">{title}</h2>
      {description && <p className="entradilla max-w-[62ch]">{description}</p>}
    </div>
  );
}
