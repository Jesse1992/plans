/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./index.tsx",
    "./App.tsx",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./views/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      colors: {
        stone: {
          50:  '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
        },
      },
      animation: {
        'spin-slow':   'spin 3s linear infinite',
        'pulse-slow':  'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wiggle':      'wiggle 0.3s ease-in-out infinite',
        'blink':       'blink 4s infinite',
        'scan':        'scan 2s ease-in-out infinite alternate',
        'breathe':     'breathe 4s ease-in-out infinite',
        'scan-eye':    'scan-eye 0.5s ease-in-out infinite alternate',
        'blink-eye':   'blink-eye 3.5s ease-in-out infinite',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%':      { transform: 'rotate(3deg)' },
        },
        blink: {
          '0%, 45%, 55%, 100%': { transform: 'scaleY(1)' },
          '50%':                 { transform: 'scaleY(0.1)' },
        },
        scan: {
          '0%':   { transform: 'translateX(-2px)' },
          '100%': { transform: 'translateX(2px)' },
        },
        breathe: {
          '0%, 100%': { opacity: '0.4' },
          '50%':      { opacity: '0.8' },
        },
        'scan-eye': {
          '0%':   { transform: 'translateX(-3px)' },
          '100%': { transform: 'translateX(3px)' },
        },
        'blink-eye': {
          '0%, 45%, 55%, 100%': { transform: 'scaleY(1)', opacity: '1' },
          '50%':                 { transform: 'scaleY(0.1)', opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
};
