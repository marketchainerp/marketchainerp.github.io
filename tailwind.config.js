/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Manrope", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        navy: {
          950: "rgb(var(--color-navy-950) / <alpha-value>)",
          900: "rgb(var(--color-navy-900) / <alpha-value>)",
          800: "rgb(var(--color-navy-800) / <alpha-value>)",
          700: "rgb(var(--color-navy-700) / <alpha-value>)",
          600: "rgb(var(--color-navy-600) / <alpha-value>)",
        },
        teal: {
          500: "rgb(var(--color-teal-500) / <alpha-value>)",
          400: "rgb(var(--color-teal-400) / <alpha-value>)",
          300: "rgb(var(--color-teal-300) / <alpha-value>)",
          100: "rgb(var(--color-teal-100) / <alpha-value>)",
        },
        signal: {
          positive: "rgb(var(--color-signal-positive) / <alpha-value>)",
          positiveSoft: "rgb(var(--color-signal-positive-soft) / <alpha-value>)",
          warning: "rgb(var(--color-signal-warning) / <alpha-value>)",
          warningSoft: "rgb(var(--color-signal-warning-soft) / <alpha-value>)",
          risk: "rgb(var(--color-signal-risk) / <alpha-value>)",
          riskSoft: "rgb(var(--color-signal-risk-soft) / <alpha-value>)",
        },
        ink: {
          900: "rgb(var(--color-ink-900) / <alpha-value>)",
          700: "rgb(var(--color-ink-700) / <alpha-value>)",
          500: "rgb(var(--color-ink-500) / <alpha-value>)",
          300: "rgb(var(--color-ink-300) / <alpha-value>)",
        },
        surface: {
          DEFAULT: "rgb(var(--color-surface) / <alpha-value>)",
          soft: "rgb(var(--color-surface-soft) / <alpha-value>)",
          line: "rgb(var(--color-surface-line) / <alpha-value>)",
        },
      },
      boxShadow: {
        panel: "0 20px 60px -25px rgba(8, 14, 26, 0.35)",
        card: "0 1px 2px rgba(8, 14, 26, 0.04)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};
