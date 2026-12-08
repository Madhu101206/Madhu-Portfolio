/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        aqua: {
          pale: '#B9D9DC',
        },
        teal: {
          muted: '#94B9C1',
          dusty: '#6795A0',
        },
        slate: {
          deep: '#3B5C6B',
          dark: '#101820',
          muted: '#89969F',
        },
        lavender: {
          dusty: '#88799F',
          soft: '#BBA9D7',
        },
        offwhite: '#F7F8FA',
      },
      boxShadow: {
        glass: '0 12px 36px -12px rgba(59, 92, 107, 0.14)',
        'glass-hover': '0 20px 46px -12px rgba(103, 149, 160, 0.24)',
        glow: '0 0 36px -6px rgba(187, 169, 215, 0.45)',
      },
      keyframes: {
        floatGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'float-gentle': 'floatGentle 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
