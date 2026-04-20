/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'near-black': '#0d0b0a',
        'charcoal': '#1a1614',
        'gold': '#c9a96e',
        'gold-light': '#d9bc8f',
        'off-white': '#faf8f5',
        'stone': '#8a8275',
        'stone-light': '#b0a898',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'widest-plus': '0.2em',
      },
    },
  },
  plugins: [],
};
