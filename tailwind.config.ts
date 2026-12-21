import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Change these five values to re-theme the whole invitation.
        forest: "#1f4d45",
        ink: "#22302c",
        cream: "#fbf6f0",
        blush: "#f3dcd4",
        rose: "#b9695a",
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-si)", "serif"],
        body: ["var(--font-body)", "var(--font-si)", "sans-serif"],
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.9s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
