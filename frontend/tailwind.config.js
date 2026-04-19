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
        brand: {
          50:  "#f0f4ff", 100: "#e0e9ff", 200: "#c7d5fe",
          300: "#a5b8fc", 400: "#8193f8", 500: "#6270f1",
          600: "#4a4fe4", 700: "#3c3dc9", 800: "#3234a3",
          900: "#2d3181", 950: "#1b1d4d",
        },
        accent: { 400: "#fb923c", 500: "#f97316", 600: "#ea6c0c" },
      },
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body:    ["'DM Sans'", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
