/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./templates/**/*.html",
  ],
  theme: {
    extend: {
      colors: {
        flaconi: {
          pink: "#E3005A",
          pinkHover: "#C2004D",
          dark: "#1A1A1A",
          muted: "#666666",
          bgSubtle: "#F8F8F8",
          border: "#EAEAEA",
        },
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      borderRadius: {
        'flaconi': '2.5rem',
      }
    },
  },
  plugins: [],
};
