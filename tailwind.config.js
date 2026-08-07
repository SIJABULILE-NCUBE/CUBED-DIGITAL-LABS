/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#05070c",
        panel: "rgba(18,23,34,.55)",
        line: "rgba(255,255,255,.09)",
        silver: "#d6dbe2",
        silverDim: "#6b7280",
        gold: "#d9b56a",
        blue: "#5b9dff",
        blueDim: "#2c58a8",
        ink: "#eef1f5",
        inkDim: "#8891a0",
        whatsapp: "#25D366",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backdropBlur: {
        glass: "18px",
      },
      keyframes: {
        waPulse: {
          "0%": { boxShadow: "0 6px 20px rgba(0,0,0,.4), 0 0 0 0 rgba(37,211,102,.45)" },
          "70%": { boxShadow: "0 6px 20px rgba(0,0,0,.4), 0 0 0 14px rgba(37,211,102,0)" },
          "100%": { boxShadow: "0 6px 20px rgba(0,0,0,.4), 0 0 0 0 rgba(37,211,102,0)" },
        },
      },
      animation: {
        waPulse: "waPulse 2.6s infinite",
      },
    },
  },
  plugins: [],
}
