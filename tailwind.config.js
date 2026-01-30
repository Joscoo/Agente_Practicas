/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'espoch': {
          'green': '#C1272D',
          'green-dark': '#8B1A1F',
          'light-green': '#FCE8E9',
        },
      },
    },
  },
  plugins: [],
}
