import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#082B5B",
          light: "#0d3a75",
          dark: "#051d3f",
        },
        gold: {
          DEFAULT: "#C9A227",
          light: "#e0be4b",
          dark: "#a8861a",
        },
        cardbg: "#F9F9F9",
        ink: "#2b2f36",
        muted: "#5b6470",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        premium: "0 10px 40px -12px rgba(8,43,91,0.18)",
        "premium-lg": "0 24px 60px -18px rgba(8,43,91,0.28)",
        gold: "0 8px 30px -8px rgba(201,162,39,0.45)",
      },
      borderRadius: {
        xl: "0.75rem",
      },
      backgroundImage: {
        "navy-gradient": "linear-gradient(135deg,#082B5B 0%,#0d3a75 100%)",
        "gold-gradient": "linear-gradient(135deg,#C9A227 0%,#e0be4b 100%)",
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        shimmer: "shimmer 2.4s infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
