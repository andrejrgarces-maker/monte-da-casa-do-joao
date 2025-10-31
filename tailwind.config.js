
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        sand: "#f5efe7",
        olive: "#6b705c",
        clay: "#b08968"
      },
      fontFamily: {
        serif: ["'Playfair Display'", "serif"],
        sans: ["'Source Sans 3'", "ui-sans-serif", "system-ui"]
      }
    },
  },
  plugins: [],
}
