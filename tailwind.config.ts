import type { Config } from 'tailwindcss';
import colors from 'tailwindcss/colors';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#E8EEF7',
          DEFAULT: '#1C3A6B',
          dark: '#0F2140'
        },
        danger: {
          50: '#FEF2F2',
          100: '#FDE8E9',
          200: '#FBD5D8',
          300: '#F8A9B3',
          400: '#F07184',
          500: '#E63946',
          600: '#C92634',
          700: '#A41828',
          800: '#7C0F1D',
          900: '#540912'
        },
        slate: colors.slate
      },
      boxShadow: {
        elevated: '0 10px 50px rgba(15, 33, 64, 0.15)'
      },
      fontFamily: {
        display: ['"DM Sans"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
