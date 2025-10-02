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
      istok: ['"Istok Web"', "sans-serif"]
    },
    extend: {
      height: {
        "screen-dvh": "100dvh",
        "100": "25rem",
        "112": "28rem",
        "128": "32rem",
        "144": "36rem",
        "160": "40rem",
        "192": "48rem"
      },
      width: {
        "100": "25rem",
        "112": "28rem",
        "128": "32rem",
        "144": "36rem",
        "160": "40rem",
        "192": "48rem"
      },
      colors: {
        anthracite: "#303030",
        paper: "#d6dadf"
      },
      fontSize: {
        "10xl": "10rem", // 160px
        "11xl": "12rem", // 192px
        "12xl": "14rem" // 224px
      }
    }
  },
  plugins: []
};
