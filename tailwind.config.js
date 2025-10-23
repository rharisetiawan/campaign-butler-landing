/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          red: '#E63946',
          pink: '#EF4765',
        },
        dark: {
          900: '#0A0E27',
          800: '#1A1E3A',
        }
      },
    },
  },
  plugins: [],
}
