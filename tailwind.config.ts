import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary — deep, trustworthy navy
        navy: {
          50: "#f4f7fb",
          100: "#e4ebf3",
          200: "#cbd8e6",
          300: "#9fb2cb",
          400: "#6b83a6",
          600: "#33496b",
          700: "#22344f",
          800: "#0f1e33",
          900: "#081426",
        },
        // Signature accent — fresh teal (people & growth)
        teal: {
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
        },
        // Warm secondary accent — used sparingly for numbers & highlights
        gold: {
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(8,20,38,0.04), 0 12px 32px -12px rgba(8,20,38,0.18)",
        lift: "0 20px 50px -20px rgba(8,20,38,0.35)",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1.5rem",
          lg: "2rem",
        },
        screens: {
          "2xl": "1200px",
        },
      },
    },
  },
  plugins: [],
};

export default config;
