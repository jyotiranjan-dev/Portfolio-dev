/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        ink: "#111111",
        yellow: "#FFD60A",
        blue: "#3B82F6",
        coral: "#FF6B6B",
        lime: "#A3E635",
        orange: "#FB923C",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        brut: "8px",
      },
      boxShadow: {
        brut: "6px 6px 0px 0px #111111",
        "brut-sm": "4px 4px 0px 0px #111111",
        "brut-lg": "10px 10px 0px 0px #111111",
        "brut-hover": "3px 3px 0px 0px #111111",
        "brut-dark": "6px 6px 0px 0px #FFD60A",
      },
      borderWidth: {
        3: "3px",
        5: "5px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(6deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(10px) rotate(-8deg)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        floatSlow: "floatSlow 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
