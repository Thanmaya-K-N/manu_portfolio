/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      colors: {
        brand: {
          lime: '#c1ff72',
          'lime-dark': '#8ab83e',
        },
      },
    },
  },
  plugins: [],
};
