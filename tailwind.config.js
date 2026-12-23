/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastelPink: "#F8C8DC",
        pastelGreen: "#CDEAC0",
        lilac: "#DCC6F2",
        softWhite: "#FFF9FC",
        darkPurple: "#66516F",
      },
    },
  },
  plugins: [],
}
