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
        pine: {
          50:  "#f0f5f3",
          100: "#e4f0ec",
          200: "#c5e0d9",
          300: "#5a9e8f",
          400: "#3d8f7c",
          500: "#1a6b5c",
          600: "#155e50",
          700: "#0f4a40",
          800: "#0d3d34",
          900: "#0a2e28",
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
