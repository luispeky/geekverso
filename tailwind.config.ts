import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta "neon geek" — escura, vibrante e futurista
        plasma: {
          50: "#f4f1ff",
          100: "#ece5ff",
          200: "#dccfff",
          300: "#c3a9ff",
          400: "#a578ff",
          500: "#8b45ff",
          600: "#7c22f7",
          700: "#6c14dd",
          800: "#5a13b4",
          900: "#4b1291",
          950: "#2c0866",
        },
        ciano: {
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
          950: "#083344",
        },
        magenta: {
          50: "#fdf2ff",
          100: "#fae5ff",
          200: "#f5cbff",
          300: "#f0a1ff",
          400: "#e767ff",
          500: "#d633f5",
          600: "#bb16d6",
          700: "#9c0fae",
          800: "#80108d",
          900: "#6a1372",
          950: "#46004d",
        },
        ouro: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde58a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
          950: "#451a03",
        },
        // Tons de fundo "espaço profundo"
        espaco: {
          900: "#0a0a14",
          950: "#06060d",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        display: ["var(--font-display)"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite",
        "spin-slow": "spin-slow 26s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
