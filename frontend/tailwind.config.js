/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'battlefield-green': {
          DEFAULT: '#1a3a2a',
          50: '#e6f2ed',
          100: '#b8ddc9',
          200: '#8ac8a5',
          300: '#5cb381',
          400: '#2e9e5d',
          500: '#1a8547',
          600: '#166c38',
          700: '#135329',
          800: '#0f3a1a',
          900: '#1a3a2a',
        },
        'battlefield-orange': {
          DEFAULT: '#ff6b35',
          50: '#fff3ed',
          100: '#ffe0cc',
          200: '#ffcdaa',
          300: '#ffba88',
          400: '#ffa766',
          500: '#ff9444',
          600: '#ff8122',
          700: '#ff6b35',
          800: '#e65a28',
          900: '#cc4b1b',
        },
        'battlefield-black': {
          DEFAULT: '#0a0a0a',
          light: '#1a1a1a',
          lighter: '#2a2a2a',
        },
      },
      fontFamily: {
        'military': ['Rajdhani', 'sans-serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'battlefield': '0 4px 6px -1px rgba(255, 107, 53, 0.1), 0 2px 4px -1px rgba(255, 107, 53, 0.06)',
        'battlefield-lg': '0 10px 15px -3px rgba(255, 107, 53, 0.1), 0 4px 6px -2px rgba(255, 107, 53, 0.05)',
      },
    },
  },
  plugins: [],
}
