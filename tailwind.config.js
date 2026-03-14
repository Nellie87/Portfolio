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
        lilac: {
          50:  "#f5f0ff",
          100: "#ede5ff",
          200: "#ddd0ff",
          300: "#c4a8ff",
          400: "#a87aff",
          500: "#8b4fff",
          600: "#7a2ef5",
          700: "#681de0",
          800: "#5718ba",
          900: "#481597",
        },
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
