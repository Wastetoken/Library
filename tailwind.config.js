/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"Courier New"', 'Courier', 'monospace'],
        inter: ['Inter', 'sans-serif'],
        foldit: ['"Foldit"', 'sans-serif'],
      },
      fontSize: {
        base: '20px',   // bump default text size from 16px → 20px
        lg: '24px',
        xl: '28px',
        '2xl': '32px',
        '3xl': '40px',
        '4xl': '48px',
        '5xl': '56px',
      },
      spacing: {
        4: '1.5rem',
        6: '2rem',
        8: '3rem',
        10: '4rem',
        12: '5rem',
        16: '6rem',
      },
      keyframes: {
        'text-glow': {
          '0%, 100%': { textShadow: '0 0 5px #0f0, 0 0 10px #0f0, 0 0 15px #0f0' },
          '50%': { textShadow: '0 0 10px #0f0, 0 0 20px #0f0, 0 0 30px #0f0' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      animation: {
        'text-glow': 'text-glow 2s ease-in-out infinite',
        'scan-line': 'scan-line 8s linear infinite',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
}
