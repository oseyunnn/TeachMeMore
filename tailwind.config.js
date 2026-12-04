const path = require('node:path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    path.resolve(__dirname, 'src/TeachMeMore.Web/Components/**/*.{razor,html,cshtml}'),
    path.resolve(__dirname, 'src/TeachMeMore.Web/Pages/**/*.{razor,html,cshtml}'),
    path.resolve(__dirname, 'src/TeachMeMore.Web/Layout/**/*.{razor,html,cshtml}'),
    path.resolve(__dirname, 'react-app/src/**/*.{ts,tsx,js,jsx}')
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: '#6F8062',
          deep: '#52634A',
          pale: '#EDF1E8',
          light: '#F5F7F1'
        },
        olive: {
          DEFAULT: '#7D8060',
          pale: '#F1F0E4'
        },
        terracotta: {
          DEFAULT: '#B56F55',
          deep: '#8F553F',
          pale: '#F7ECE5'
        },
        butter: {
          DEFAULT: '#DABF69',
          pale: '#FBF5D9',
          deep: '#9A7F32'
        },
        botanical: {
          DEFAULT: '#8A9A72',
          pale: '#E9EEDC'
        },
        rose: {
          primary: '#6F8062',
          deep: '#52634A',
          blush: '#F5F7F1',
          pale: '#EDF1E8'
        },
        lavender: {
          DEFAULT: '#8A9A72',
          soft: '#EDF1E8'
        },
        cream: {
          warm: '#FBF9F2'
        },
        paper: {
          edge: '#DDE2D3'
        },
        ink: {
          soft: '#52634A'
        },
        text: {
          main: '#34412F',
          secondary: '#65705A'
        },
        border: {
          subtle: '#DFE3D3'
        },
        surface: {
          white: '#FFFFFF'
        },
        status: {
          success: '#6E9D83',
          warning: '#C99556',
          error: '#C66E79',
          info: '#829AB8'
        }
      },
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', '"Times New Roman"', 'serif']
      },
      spacing: {
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        6: '24px',
        8: '32px',
        12: '48px'
      },
      borderRadius: {
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.25rem'
      }
    }
  },
  plugins: []
};
