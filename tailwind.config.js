/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#3d2b1f",
          light:   "#6b5647",
          muted:   "#8a7565",
        },
        journal: {
          accent:  "#c17f59",
          brown:   "#8b5a3c",
          sage:    "#6b7c5c",
          paper:   "#faf6ee",
          warm:    "#f0e8d8",
          tape:    "#e8d4a8",
          border:  "#d4c4a8",
        },
      },
      fontFamily: {
        hand: ["'Caveat'", "cursive"],
        script: ["'Patrick Hand'", "cursive"],
        display: ["'Caveat'", "cursive"],
        body: ["'Patrick Hand'", "cursive"],
      },
    },
  },
  plugins: [],
};
