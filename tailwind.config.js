/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"SF Pro Text"',
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          '"SF Mono"',
          "Menlo",
          "Monaco",
          '"Cascadia Mono"',
          "monospace",
        ],
      },
      colors: {
        canvas: {
          dark: "#000000",
          light: "#F5F5F7",
        },
        accent: {
          dark: "#0A84FF",
          light: "#0071E3",
        },
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
      keyframes: {
        "aurora-drift-1": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(60px, -40px) scale(1.05)" },
          "66%": { transform: "translate(-30px, 30px) scale(0.97)" },
        },
        "aurora-drift-2": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(-50px, 60px) scale(1.03)" },
          "66%": { transform: "translate(40px, -20px) scale(1.06)" },
        },
        "aurora-drift-3": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(30px, 50px) scale(0.98)" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "flash-red": {
          "0%": { backgroundColor: "transparent" },
          "30%": { backgroundColor: "rgba(255, 69, 58, 0.15)" },
          "100%": { backgroundColor: "transparent" },
        },
        "flash-green": {
          "0%": { backgroundColor: "transparent" },
          "30%": { backgroundColor: "rgba(48, 209, 88, 0.1)" },
          "100%": { backgroundColor: "transparent" },
        },
      },
      animation: {
        "aurora-1": "aurora-drift-1 28s ease-in-out infinite",
        "aurora-2": "aurora-drift-2 36s ease-in-out infinite",
        "aurora-3": "aurora-drift-3 44s ease-in-out infinite",
        "fade-in": "fade-in 0.4s ease-spring forwards",
        "flash-red": "flash-red 0.6s ease-out forwards",
        "flash-green": "flash-green 0.6s ease-out forwards",
      },
      screens: {
        xs: "360px",
      },
    },
  },
  plugins: [],
};
