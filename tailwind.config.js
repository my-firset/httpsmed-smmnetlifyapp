/** @type {import('tailwindcss').Config} */

function withOpacity(variableName) {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgba(var(${variableName}), ${opacityValue})`;
    }
    return `rgb(var(${variableName}))`;
  };
}

module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'cairo': ['Cairo', 'sans-serif'],
      },
      colors: {
        background: {
          DEFAULT: withOpacity('--color-background'),
          light: withOpacity('--color-background-light')
        },
        primary: {
          DEFAULT: withOpacity('--color-primary'),
          dark: withOpacity('--color-primary-dark'),
          light: withOpacity('--color-primary-light')
        },
        secondary: {
          DEFAULT: withOpacity('--color-secondary'),
          dark: withOpacity('--color-secondary-dark'),
          light: withOpacity('--color-secondary-light')
        },
        text: {
          DEFAULT: withOpacity('--color-text'),
          dim: withOpacity('--color-text-dim')
        },
        border: withOpacity('--color-border')
      }
    },
  },
  plugins: [],
};
