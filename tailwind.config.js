/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          50: '#FCFBF8',
          100: '#F7F4EE',
          200: '#EFEAE0',
          300: '#E2DACB',
          400: '#CFC4B0',
        },
        ink: {
          950: '#1A1816',
          900: '#262320',
          700: '#4A453F',
          500: '#6E675E',
          400: '#8F877D',
        },
        terracotta: {
          50: '#FDF3EF',
          100: '#F9E1D8',
          500: '#C25934',
          600: '#A84826',
          700: '#87381C',
        },
        sage: {
          50: '#F1F6F3',
          100: '#DCE9E1',
          500: '#3B6E54',
          600: '#2D5842',
          700: '#224232',
        },
        ochre: {
          50: '#FBF6EA',
          100: '#F4E7C8',
          500: '#B5811C',
          600: '#926612',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(26, 24, 22, 0.04), 0 6px 20px rgba(26, 24, 22, 0.04)',
        card: '0 1px 3px rgba(26, 24, 22, 0.05)',
        focus: '0 0 0 3px rgba(194, 89, 52, 0.2)',
      },
    },
  },
  plugins: [],
};
