/** @type {import('tailwindcss').Config} */
export default {
  content: ["./*.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    screens: {
      xs: "575px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px"
    },
    fontFamily: {
      licorice: ['"Licorice"', "cursive"],
      istok: ['"Istok Web"', "sans-serif"],
      matrix: ['"Matrix Code NFI"', "ui-monospace", "monospace"]
    },
    extend: {
      height: {
        "screen-dvh": "100dvh"
      },
      colors: {
        anthracite: "#303030",
        paper: "#d6dadf"
      },
      fontSize: {
        "10xl": "10rem", // 160px
        "11xl": "12rem", // 192px
        "12xl": "14rem" // 224px
      },
      keyframes: {
        blink: {
          "0%, 50%, 100%": { opacity: "1" },
          "25%, 75%": { opacity: "0" }
        }
      },
      animation: {
        blink: "blink 1.5s steps(1, start) infinite"
      }
    }
  },
  plugins: []
};
