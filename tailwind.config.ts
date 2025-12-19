import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#ffe689',
          100: '#ffd97c',
          200: '#ffc063',
          300: '#ffa649',
          400: '#ff8d30',
          500: '#F97316',
          600: '#df5900',
          700: '#c64000',
          800: '#ac2600',
          900: '#930d00',
        },
        secondary: {
          50: '#737373',
          100: '#666666',
          200: '#4d4d4d',
          300: '#333333',
          400: '#1a1a1a',
          500: '#000000',
          600: '#000000',
          700: '#000000',
          800: '#000000',
          900: '#000000',
        },
        accent: {
          50: '#95ffd1',
          100: '#88ffc4',
          200: '#6fffab',
          300: '#55f891',
          400: '#3cdf78',
          500: '#22C55E',
          600: '#08ab44',
          700: '#00922b',
          800: '#007811',
          900: '#005f00',
        },
      },
    },
  },
  plugins: [],
};

export default config;
