/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        boxShadow: {
          soft: '0 10px 30px -12px rgba(15, 23, 42, 0.18)',
        },
        keyframes: {
          pop: {
            '0%': { transform: 'scale(0.98)', opacity: 0 },
            '100%': { transform: 'scale(1)', opacity: 1 },
          },
          floaty: {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-2px)' },
          },
        },
        animation: {
          pop: 'pop 180ms ease-out',
          floaty: 'floaty 2.6s ease-in-out infinite',
        },
      },
    },
    plugins: [],
  }