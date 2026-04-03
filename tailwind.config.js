/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/digidaw-brutalist-ui/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#FFD000',
          black: '#0A0A0A',
        },
        accent: {
          lime: '#A3E635',
          red: '#EF4444',
          blue: '#3B82F6',
          cyan: '#22D3EE',
        },
      },
      borderWidth: {
        '3': '3px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
