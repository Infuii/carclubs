/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // The club's two greens, unchanged from the original site.
        club: {
          dark: "#0B3E27",
          DEFAULT: "#186F48",
        },
      },
    },
  },
  plugins: [],
};
