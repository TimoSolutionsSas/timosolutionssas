import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // rgb(var(--x) / <alpha-value>) es el patrón que necesita Tailwind
        // para poder aplicar opacidad (bg-primary/10, text-accent/40, etc.)
        // a colores respaldados por variables CSS. Las variables en
        // globals.css guardan tripletas "R G B" a propósito para esto.
        primary: {
          DEFAULT: "rgb(var(--color-primary) / <alpha-value>)",
          dark: "rgb(var(--color-primary-dark) / <alpha-value>)",
          light: "rgb(var(--color-primary-light) / <alpha-value>)",
        },
        secondary: "rgb(var(--color-secondary) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        action: "rgb(var(--color-action) / <alpha-value>)",
        // Verde de WhatsApp oscurecido: el oficial (#25D366) con texto blanco
        // no llega ni a 2:1 de contraste.
        whatsapp: { DEFAULT: "#117A43", dark: "#0C5F33" },
        background: {
          DEFAULT: "rgb(var(--color-background) / <alpha-value>)",
          alt: "rgb(var(--color-background-alt) / <alpha-value>)",
        },
        border: "rgb(var(--color-border) / <alpha-value>)",
        foreground: {
          DEFAULT: "rgb(var(--color-foreground) / <alpha-value>)",
          muted: "rgb(var(--color-foreground-muted) / <alpha-value>)",
        },
        success: "rgb(var(--color-success) / <alpha-value>)",
        error: "rgb(var(--color-error) / <alpha-value>)",
        warning: "rgb(var(--color-warning) / <alpha-value>)",
      },
      fontFamily: {
        // Una sola familia con dos anchos: los títulos usan Archivo
        // ensanchada (font-stretch en globals.css), que recuerda la letra
        // ancha del logo; el texto usa el ancho normal.
        display: ["Archivo", "Arial", "sans-serif"],
        sans: ["Archivo", "Arial", "sans-serif"],
        // Serifa institucional, solo para DeclaraSinMiedo: es la voz del
        // argumento (documento tributario).
        serif: ["Spectral", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgb(11 47 107 / 0.06)",
        "card-hover": "0 18px 40px -20px rgb(11 47 107 / 0.35)",
      },
      animation: {
        "spin-slow": "spin 12s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
