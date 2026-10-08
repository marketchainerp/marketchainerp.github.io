/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Manrope", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        navy: {
          950: "#080E1A",
          900: "#0E1A2E",
          800: "#152944",
          700: "#1D3A5F",
          600: "#28517F",
        },
        teal: {
          500: "#0EA5A0",
          400: "#2FC6BE",
          300: "#7EDDD6",
          100: "#E3F7F5",
        },
        signal: {
          positive: "#1A9E6B",
          positiveSoft: "#E4F5EC",
          warning: "#C8790A",
          warningSoft: "#FBEEDD",
          risk: "#C23B34",
          riskSoft: "#FBEAE8",
        },
        ink: {
          900: "#0B1220",
          700: "#2C3646",
          500: "#5B667A",
          300: "#9AA5B6",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          soft: "#F6F8FA",
          line: "#E3E8EF",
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
