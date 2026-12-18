import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#111110",
          900: "#0b0b0a",
          800: "#1a1a18",
          700: "#24231f",
          600: "#33312c",
        },
        cream: {
          DEFAULT: "#f5f1e8",
          100: "#faf8f2",
          200: "#efeadd",
          300: "#e3dccb",
        },
        gold: {
          50: "#fbf7e8",
          100: "#f7efd0",
          200: "#efdfa1",
          300: "#e7cf72",
          400: "#dfbf43",
          500: "#d4af37",
          600: "#be9d32",
          700: "#a88b2d",
          800: "#927928",
          900: "#7c6723",
        },
        primary: {
          50: "#f8e8e9",
          100: "#f0d0d3",
          200: "#e1a1a7",
          300: "#d2727b",
          400: "#c3434f",
          500: "#671a22",
          600: "#5c1720",
          700: "#52151d",
          800: "#47121a",
          900: "#3c0f17",
          950: "#2a0b10",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial Narrow", "sans-serif"],
        mistral: ["Mistral", "Brush Script MT", "cursive"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        "8xl": "88rem",
      },
    },
  },
  plugins: [],
};
export default config;
