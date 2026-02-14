/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        catan: {
          green: '#2d5016',
          gold: '#c9a227',
          earth: '#8b6914',
          blue: '#4a7c9e',
          brown: '#5c4033',
        }
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        body: ['Lora', 'serif'],
      },
    },
  },
  plugins: [],
}
