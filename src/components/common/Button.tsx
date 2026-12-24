import { forwardRef } from "react";
import { FiLoader } from "react-icons/fi";
import { cn } from "@/utils/cn";
import type { ButtonProps } from "@/interfaces/component-props";
import { clasesBoton } from "./clasesBoton";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      icon,
      iconPosition = "left",
      fullWidth = false,
      className,
      disabled,
      children,
      ...rest
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={clasesBoton(variant, size, cn(fullWidth && "w-full", className))}
        {...rest}
      >
        {isLoading ? (
          <FiLoader className="animate-spin" aria-hidden />
        ) : (
          icon && iconPosition === "left" && icon
        )}
        <span>{children}</span>
        {!isLoading && icon && iconPosition === "right" && icon}
      </button>
    );
  }
);

Button.displayName = "Button";
