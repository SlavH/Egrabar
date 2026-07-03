/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["CalibriCustom", "Calibri", "Helvetica", "Arial", "sans-serif"],
        serif: ["CalibriCustom", "Georgia", "serif"],
        calibri: ["CalibriCustom", "Calibri", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};