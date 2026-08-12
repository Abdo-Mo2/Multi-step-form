/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      fontFamily: {
        ubuntu: ['Ubuntu', 'sans-serif'],
      },
      colors: {
        'blue-950': 'hsl(213, 96%, 18%)',
        'purple-600': 'hsl(243, 100%, 62%)',
        'blue-300': 'hsl(228, 100%, 84%)',
        'blue-200': 'hsl(206, 94%, 87%)',
        'red-500': 'hsl(354, 84%, 57%)',
        'grey-500': 'hsl(231, 11%, 63%)',
        'purple-200': 'hsl(229, 24%, 87%)',
        'blue-100': 'hsl(218, 100%, 97%)',
        'blue-50': 'hsl(231, 100%, 99%)',
      },
    },
  },
  plugins: [],
};
