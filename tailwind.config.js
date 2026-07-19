/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "ui-monospace", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translateX(-4%) translateY(0) scaleX(1)" },
          "50%": { transform: "translateX(4%) translateY(20px) scaleX(1.08)" },
        },
        scroll: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        drift: "drift 26s ease-in-out infinite",
        scroll: "scroll 24s linear infinite",
      },
    },
  },
  plugins: [],
};
