import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem", screens: { "2xl": "1240px" } },
    extend: {
      fontFamily: {
        sans: ["Inter", "Segoe UI", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "system-ui", "sans-serif"],
      },
      colors: {
        deep: "#06452F",
        green: { DEFAULT: "#078443", h: "#06733A", soft: "#3BC57B" },
        mint: { DEFAULT: "#EAF7EF", 2: "#D9F0E2" },
        canvas: "#F5F8F6",
        ink: { DEFAULT: "#14231C", 2: "#68766F" },
        line: { DEFAULT: "#DDE8E2", 2: "#C9DAD0" },
        gold: "#E5A927",
        purple: { DEFAULT: "#7C4DDB", bg: "#F1EAFD", ink: "#4B2A9E" },
        err: { DEFAULT: "#C0362C", bg: "#FDEEEC", line: "#F4C7C2" },
        warn: { bg: "#FFF7E3", line: "#F2DDA4", ink: "#8A6410" },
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
        card: "0 1px 2px rgba(20,35,28,.04), 0 6px 20px -8px rgba(6,69,47,.14)",
        lift: "0 2px 4px rgba(20,35,28,.04), 0 24px 48px -20px rgba(6,69,47,.22)",
      },
      keyframes: { "eq-in": { from: { opacity: "0", transform: "translateY(6px)" }, to: { opacity: "1", transform: "none" } } },
      animation: { "eq-in": "eq-in .45s ease-out both" },
    },
  },
  plugins: [animate],
} satisfies Config;
