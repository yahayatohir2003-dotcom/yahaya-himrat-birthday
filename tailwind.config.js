/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#09040E',
          900: '#100718',
          800: '#1A0C26',
          700: '#271438',
        },
        amethyst: {
          900: '#3B084A',
          800: '#590C6D',
          700: '#76128F',
          600: '#941CB0',
          500: '#B034CB',
          400: '#CE67E6',
          300: '#E3A4F5',
          200: '#F3D6FC',
        },
        gold: {
          700: '#9A6B16',
          600: '#C48D27',
          500: '#E6B74B',
          400: '#F2CE74',
          300: '#FAE2A2',
          200: '#FDF1CE',
        },
        pearl: {
          DEFAULT: '#FAF5FD',
          muted: '#D5C3DF',
          soft: '#A790B6',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        'amethyst-glow': '0 0 60px -12px rgba(176, 52, 203, 0.48)',
        'gold-glow': '0 0 48px -10px rgba(230, 183, 75, 0.42)',
        'editorial-card': '0 28px 70px -20px rgba(5, 2, 10, 0.85), inset 0 1px 0 rgba(250, 226, 162, 0.14)',
      },
      backgroundImage: {
        'royal-radial': 'radial-gradient(ellipse at top, rgba(148, 28, 176, 0.28), rgba(16, 7, 24, 0.96) 62%, #09040E 100%)',
        'gold-sheen': 'linear-gradient(120deg, #C48D27 0%, #FAE2A2 38%, #E6B74B 62%, #F2CE74 100%)',
        'amethyst-silk': 'linear-gradient(135deg, #590C6D 0%, #941CB0 48%, #CE67E6 100%)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(1.5deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.06)' },
        },
        spinVerySlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        shimmer: 'shimmer 4.5s linear infinite',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 4.5s ease-in-out infinite',
        'spin-very-slow': 'spinVerySlow 56s linear infinite',
      },
    },
  },
  plugins: [],
};
