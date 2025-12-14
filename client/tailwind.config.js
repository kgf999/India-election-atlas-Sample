/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'bjp': '#FF9933',
        'inc': '#00BFFF',
        'aap': '#0066CC',
        'tmc': '#00FF00',
        'dmk': '#FF0000',
        'sp': '#FF0000',
        'bsp': '#0000FF',
        'ncp': '#0066FF',
        'cpim': '#FF0000',
        'jdu': '#008000',
        'others': '#808080'
      }
    },
  },
  plugins: [],
}
