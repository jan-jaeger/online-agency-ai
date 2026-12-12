import type { Config } from "tailwindcss";

/**
 * Design-Tokens: siehe DESIGN.md. Gleiche Werte stehen als CSS-Variablen in
 * app/globals.css (für reines CSS). Seiten nutzen nur die Namen.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Grundfarben über Variablen (app/globals.css), damit ?stil=comic sie umschalten kann
        ink: {
          950: "rgb(var(--c-ink-950) / <alpha-value>)",
          900: "rgb(var(--c-ink-900) / <alpha-value>)",
          800: "rgb(var(--c-ink-800) / <alpha-value>)",
          700: "rgb(var(--c-ink-700) / <alpha-value>)",
        },
        line: {
          DEFAULT: "rgb(var(--c-line) / <alpha-value>)",
          strong: "rgb(var(--c-line-strong) / <alpha-value>)",
        },
        fg: {
          DEFAULT: "rgb(var(--c-fg) / <alpha-value>)",
          muted: "rgb(var(--c-fg-muted) / <alpha-value>)",
          subtle: "rgb(var(--c-fg-subtle) / <alpha-value>)",
        },
        // Akzentfarbe nur über Variablen (app/globals.css), damit sie an einer Stelle umschaltbar ist
        signal: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          strong: "rgb(var(--accent-hover) / <alpha-value>)",
          ink: "rgb(var(--accent-ink) / <alpha-value>)",
          // Alt-Namen aus der bisherigen Konfiguration (Unterseiten)
          300: "rgb(var(--accent) / <alpha-value>)",
          400: "rgb(var(--accent) / <alpha-value>)",
          500: "rgb(var(--accent) / <alpha-value>)",
          600: "rgb(var(--accent-hover) / <alpha-value>)",
          900: "rgb(var(--accent-deep) / <alpha-value>)",
        },
        // Textfarbe auf dem Akzent (Buttons)
        "on-signal": "rgb(var(--c-on-accent) / <alpha-value>)",
        warn: "rgb(var(--c-warn) / <alpha-value>)",
        bad: "rgb(var(--c-bad) / <alpha-value>)",
        paper: {
          DEFAULT: "rgb(var(--c-paper) / <alpha-value>)",
          card: "rgb(var(--c-paper-card) / <alpha-value>)",
          line: "rgb(var(--c-paper-line) / <alpha-value>)",
          fg: "rgb(var(--c-paper-fg) / <alpha-value>)",
          muted: "rgb(var(--c-paper-muted) / <alpha-value>)",
        },
        // Alt-Namen aus der bisherigen Konfiguration (Unterseiten)
        void: {
          950: "rgb(var(--c-ink-950) / <alpha-value>)",
          900: "rgb(var(--c-ink-950) / <alpha-value>)",
          800: "rgb(var(--c-ink-800) / <alpha-value>)",
          700: "rgb(var(--c-ink-700) / <alpha-value>)",
          600: "rgb(var(--c-line) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        hero: ["clamp(2.9rem, 7.6vw, 8.25rem)", { lineHeight: "0.93", letterSpacing: "-0.05em" }],
        big: ["clamp(2.6rem, 6.2vw, 6.5rem)", { lineHeight: "0.96", letterSpacing: "-0.045em" }],
        display: ["clamp(2.25rem, 3.6vw + 0.75rem, 4.1rem)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
        h2: ["clamp(2rem, 4vw, 3.25rem)", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
        h3: ["1.375rem", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
        lead: ["1.25rem", { lineHeight: "1.55" }],
        body: ["1.0625rem", { lineHeight: "1.65" }],
        small: ["0.9375rem", { lineHeight: "1.55" }],
        "mono-sm": ["0.8125rem", { lineHeight: "1.4" }],
        metric: ["clamp(3rem, 7vw, 5.5rem)", { lineHeight: "1" }],
      },
      maxWidth: {
        content: "1200px",
        prose: "68ch",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
