/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B1020",
        panel: "rgba(17,24,39,.94)",
        line: "rgba(255,255,255,.08)",
        silver: "#2563EB",
        silverDim: "#64748B",
        gold: "#06B6D4",
        cyan: "#06B6D4",
        purple: "#8B5CF6",
        blue: "#2563EB",
        blueDim: "#1E3A8A",
        ink: "#F8FAFC",
        inkDim: "#94A3B8",
        whatsapp: "#25D366",
        brandGold: "#d9b56a",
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
