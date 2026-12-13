import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1240px" } },
    extend: {
      fontFamily: {
        sans: ["Inter", "Segoe UI", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        deep: { DEFAULT: "rgb(var(--c-deep) / <alpha-value>)", ink: "rgb(var(--c-deep-ink) / <alpha-value>)" },
        green: { DEFAULT: "rgb(var(--c-green) / <alpha-value>)", ink: "rgb(var(--c-green-ink) / <alpha-value>)", h: "rgb(var(--c-green-h) / <alpha-value>)", soft: "rgb(var(--c-green-soft) / <alpha-value>)" },
        mint: { DEFAULT: "rgb(var(--c-mint) / <alpha-value>)", 2: "rgb(var(--c-mint-2) / <alpha-value>)" },
        canvas: "rgb(var(--c-canvas) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        track: "rgb(var(--c-track) / <alpha-value>)",
        chip: "rgb(var(--c-chip) / <alpha-value>)",
        ink: { DEFAULT: "rgb(var(--c-ink) / <alpha-value>)", 2: "rgb(var(--c-ink-2) / <alpha-value>)" },
        line: { DEFAULT: "rgb(var(--c-line) / <alpha-value>)", 2: "rgb(var(--c-line-2) / <alpha-value>)" },
        gold: { DEFAULT: "rgb(var(--c-gold) / <alpha-value>)", bg: "rgb(var(--c-gold-bg) / <alpha-value>)", ink: "rgb(var(--c-gold-ink) / <alpha-value>)" },
        purple: { DEFAULT: "rgb(var(--c-purple) / <alpha-value>)", bg: "rgb(var(--c-purple-bg) / <alpha-value>)", ink: "rgb(var(--c-purple-ink) / <alpha-value>)" },
        err: { DEFAULT: "rgb(var(--c-err) / <alpha-value>)", bg: "rgb(var(--c-err-bg) / <alpha-value>)", line: "rgb(var(--c-err-line) / <alpha-value>)" },
        warn: { bg: "rgb(var(--c-warn-bg) / <alpha-value>)", line: "rgb(var(--c-warn-line) / <alpha-value>)", ink: "rgb(var(--c-warn-ink) / <alpha-value>)" },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
      },
      borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 4px)", sm: "calc(var(--radius) - 6px)", xl: "16px", "2xl": "20px" },
      boxShadow: {
        card: "var(--shadow-card)",
        lift: "var(--shadow-lift)",
      },
      keyframes: { "eq-in": { from: { opacity: "0", transform: "translateY(6px)" }, to: { opacity: "1", transform: "none" } } },
      animation: { "eq-in": "eq-in .45s ease-out both" },
    },
  },
  plugins: [animate],
} satisfies Config;
