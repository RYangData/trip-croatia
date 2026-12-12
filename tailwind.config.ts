import type { Config } from "tailwindcss";

// Tokens for "Bura Light". See DESIGN.md for jobs and contrast ratios.
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        stone: { DEFAULT: "#f6f4ef", deep: "#ebe7de" },
        card: "#fffefb",
        ink: { DEFAULT: "#16242c", soft: "#4d5b62" },
        sea: { DEFAULT: "#0b5a75", deep: "#084559", tint: "#e3eef2" },
        line: "#dcd6c8",
        done: { DEFAULT: "#1c6b45", tint: "#e4f1ea" },
        gold: { DEFAULT: "#8a5a00", tint: "#fbf1d6", pin: "#e0a100" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: { card: "16px" },
      keyframes: {
        "rise-in": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        nudge: {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(4px)" },
        },
      },
      animation: {
        "rise-in": "rise-in 0.7s cubic-bezier(0.22,1,0.36,1) both",
        nudge: "nudge 0.9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
