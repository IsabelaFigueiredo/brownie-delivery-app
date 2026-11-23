/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  presets: [
    require("nativewind/preset"),
  ],

  theme: {
    extend: {
      extend: {
        colors: {
          marrom: { 800: "#542815", 900: "#4A2113" },
          creme: { 100: "#F9EFE2", 200: "#FAE7C8" },
          verde: { 300: "#C5D691", 700: "#72833f" },
        },
      },
    },
  },

  plugins: [],
};