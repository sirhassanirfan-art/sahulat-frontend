/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Pink theme: change these four tokens and the whole app follows.
        brand: { DEFAULT: "#DB2777", deep: "#9D174D", soft: "#FFE3EF" },
        gold: { DEFAULT: "#FFC145", soft: "#FFF3D6" },
        ink: "#2B0B1D",
        paper: "#FFF6FA",
        // Old pages still use "emerald-*" classes. Pointing them to pink
        // re-colours every page without touching those files.
        emerald: {
          50: "#FFF1F7", 100: "#FFE3EF", 200: "#FFC7DF", 300: "#FF9CC6", 400: "#FF66A8",
          500: "#F43F8E", 600: "#E11D74", 700: "#BE185D", 800: "#9D174D", 900: "#831843",
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "sans-serif"],
        body: ["Figtree", "sans-serif"],
      },
      boxShadow: {
        glow: "0 18px 40px -16px rgba(219,39,119,0.65)",
        gold: "0 18px 40px -16px rgba(255,193,69,0.8)",
        pink: "0 24px 50px -20px rgba(157,23,77,0.55)",
        glass: "0 8px 32px rgba(157,23,77,0.18), inset 0 1px 0 rgba(255,255,255,0.7)",
      },
      backgroundImage: {
        "brand-grad": "linear-gradient(135deg,#F43F8E 0%,#DB2777 45%,#9D174D 100%)",
        "hot-grad": "linear-gradient(120deg,#DB2777,#C026D3,#9D174D)",
      },
    },
  },
  plugins: [],
};