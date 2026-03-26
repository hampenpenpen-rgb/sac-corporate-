import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0B0D12",
        surface: "#11141A",
        surface2: "#171B22",
        border: "#232834",
        primary: "#F5F7FA",
        secondary: "#A7AFBC",
        accent: "#C7A66A",
        "accent-soft": "#7C8799",
      },
      fontFamily: {
        sans: [
          '"Noto Sans JP"',
          '"Hiragino Kaku Gothic ProN"',
          '"Hiragino Sans"',
          "Meiryo",
          "sans-serif",
        ],
        serif: [
          '"Noto Serif JP"',
          '"Hiragino Mincho ProN"',
          "serif",
        ],
      },
      maxWidth: {
        container: "1120px",
      },
      letterSpacing: {
        widest: "0.2em",
        wider: "0.1em",
      },
      lineHeight: {
        relaxed: "1.9",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.6s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
