/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0D1117",
        panel: "#151B24",
        line: "#242D3A",
        mist: "#9AA7B8",
        snow: "#E8EEF5",
        volt: "#5B9DFF",
        amber: "#FFB84D",
      },
      fontFamily: {
        display: ["Sora", "system-ui", "sans-serif"],
        body: ["Manrope", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
