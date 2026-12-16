import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f8e8e9",
          100: "#f0d0d3",
          200: "#e1a1a7",
          300: "#d2727b",
          400: "#c3434f",
          500: "#671A22",
          600: "#5c1720",
          700: "#52151d",
          800: "#47121a",
          900: "#3c0f17",
          950: "#2a0b10",
        },
        gold: {
          50: "#fbf7e8",
          100: "#f7efd0",
          200: "#efdfa1",
          300: "#e7cf72",
          400: "#dfbf43",
          500: "#D4AF37",
          600: "#be9d32",
          700: "#a88b2d",
          800: "#927928",
          900: "#7c6723",
        },
        cream: "#FFF8F0",
        charcoal: "#2D2D2D",
      },
      fontFamily: {
        heading: ["Georgia", "Cambria", "Times New Roman", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "slide-down": "slideDown 0.4s ease-out forwards",
        "scale-in": "scaleIn 0.5s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "bounce-slow": "bounce 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.8)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(212, 175, 55, 0.4)" },
          "50%": { boxShadow: "0 0 0 15px rgba(212, 175, 55, 0)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-pattern": "linear-gradient(135deg, #671A22 0%, #3c0f17 50%, #2a0b10 100%)",
        "gold-gradient": "linear-gradient(135deg, #D4AF37 0%, #f7efd0 50%, #D4AF37 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
