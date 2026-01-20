/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        brand: {
          red: '#DC2626',
          dark: '#111827',
          gray: '#1F2937'
        }
      }
    },
  },
  plugins: [],
}
