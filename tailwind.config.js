/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#04060B",
          900: "#070B14",
          850: "#0A0F1C",
          800: "#0D1424",
          700: "#131B2E",
          600: "#1B2740",
        },
        blue: {
          400: "#5EA1FF",
          500: "#3E82F7",
          600: "#2563EB",
          glow: "#4F8FFF",
        },
        emerald: {
          300: "#6EE7C0",
          400: "#34D8A3",
          500: "#12B886",
          glow: "#22E5A8",
        },
        ink: {
          100: "#EAF0FB",
          300: "#B7C3D9",
          500: "#7C8AA6",
          700: "#4B5670",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 20% 20%, rgba(62,130,247,0.14), transparent 40%), radial-gradient(circle at 80% 30%, rgba(18,184,134,0.12), transparent 40%), radial-gradient(circle at 50% 90%, rgba(62,130,247,0.10), transparent 45%)",
        "node-lines":
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0,0,0,0.45)",
        "glow-blue": "0 0 40px -8px rgba(62,130,247,0.55)",
        "glow-emerald": "0 0 40px -8px rgba(18,184,134,0.5)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-glow": {
          "0%,100%": { opacity: 0.55 },
          "50%": { opacity: 1 },
        },
        blink: {
          "0%,49%": { opacity: 1 },
          "50%,100%": { opacity: 0 },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        blink: "blink 1s step-start infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
