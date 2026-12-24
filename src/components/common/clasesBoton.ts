import { cn } from "@/utils/cn";
import type { ButtonProps } from "@/interfaces/component-props";

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "se-llena bg-action text-white",
  secondary: "se-llena bg-secondary text-white",
  outline:
    "border border-foreground/25 bg-transparent text-foreground hover:border-primary hover:text-primary",
  ghost: "bg-transparent text-foreground hover:bg-background-alt",
  whatsapp: "se-llena bg-whatsapp text-white [--llena:#0C5F33]",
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
    "focus-ring inline-flex items-center justify-center !rounded-[10px] font-semibold transition-[color,background-color,border-color,transform] duration-200 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );
}
