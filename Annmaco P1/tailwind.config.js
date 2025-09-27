/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coral: {
          50: '#fef7f7',
          100: '#feecec',
          200: '#fdd4d4',
          300: '#fbb1b1',
          400: '#f87a7a',
          500: '#ff6b6b',
          600: '#e55555',
          700: '#c13333',
          800: '#9f2a2a',
          900: '#842727',
        },
        teal: {
          50: '#f0fdfc',
          100: '#ccfbf8',
          200: '#99f6f1',
          300: '#5eede7',
          400: '#2dd9d4',
          500: '#4ecdc4',
          600: '#0891a5',
          700: '#0e7386',
          800: '#155e6d',
          900: '#164e5c',
        },
        gold: {
          50: '#fffbf0',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#f39c12',
          500: '#d97706',
          600: '#b45309',
          700: '#92400e',
          800: '#78350f',
          900: '#451a03',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out infinite 2s',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        '3xl': '0 35px 60px -12px rgba(0, 0, 0, 0.25)',
      },
    },
  },
  plugins: [],
};