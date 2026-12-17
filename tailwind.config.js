/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#080808",
        noir: "#111111",
        spachard: "#171717",
        champagne: "#D6B36A",
        goldmetal: "#B99551",
        warmwhite: "#F8F6F0",
        stonemuted: "#AAA69D",
        goldborder: "#292722",
      },
      fontFamily: {
        heading: ["'Cormorant Garamond'", "'Playfair Display'", "Georgia", "serif"],
        body: ["'Inter'", "'Manrope'", "sans-serif"],
      },
    },
  },
  plugins: [],
};