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
        rose: {
          primary: '#C9829B',
          deep: '#A95F7C',
          blush: '#FFF6F8',
          pale: '#FCEBF0'
        },
        lavender: {
          DEFAULT: '#B7A6D8',
          soft: '#F5F1FB'
        },
        cream: {
          warm: '#FFF9F1'
        },
        paper: {
          edge: '#E8D8DF'
        },
        ink: {
          soft: '#514550'
        },
        text: {
          main: '#39313B',
          secondary: '#766D79'
        },
        border: {
          subtle: '#E9DEE5'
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
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif']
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
