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
        brand: {
          DEFAULT: '#e0a87e',
          50: '#fbf6f3',
          100: '#f5ebe3',
          200: '#ead0bd',
          300: '#deb596',
          400: '#e0a87e', // Base
          500: '#d18d5e',
          600: '#c47648',
          700: '#a35e3a',
          800: '#854d34',
          900: '#6b402e',
        },
        dark: {
          bg: '#121212',
          surface: '#1E1E1E',
          card: '#2A2A2A'
        }
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Oswald', 'sans-serif'],
        script: ['Satisfy', 'cursive'],
      },
      animation: {
        'reveal': 'reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
