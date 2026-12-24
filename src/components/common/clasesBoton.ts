import { cn } from "@/utils/cn";
import type { ButtonProps } from "@/interfaces/component-props";

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-action text-white hover:bg-primary-dark",
  secondary: "bg-secondary text-white hover:bg-primary-dark",
  outline:
    "border border-foreground/25 bg-transparent text-foreground hover:border-primary hover:text-primary",
  ghost: "bg-transparent text-foreground hover:bg-background-alt",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-dark",
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "min-h-10 px-4 py-2 text-[15px] gap-2",
  md: "min-h-12 px-5 py-2.5 text-base gap-2",
  lg: "min-h-[54px] px-6 py-3 text-[17px] gap-2.5",
};

/** Las mismas clases del botón, para enlaces que se ven como botón. */
export function clasesBoton(
  variant: NonNullable<ButtonProps["variant"]> = "primary",
  size: NonNullable<ButtonProps["size"]> = "md",
  className?: string
) {
  return cn(
    "focus-ring inline-flex items-center justify-center !rounded-[10px] font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );
}
