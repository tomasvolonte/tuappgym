/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        purple: {
          550: '#85268e',
          850: '#302448'
        },
        red: {
          950: '#ee1002',
          350: 'rgba(80,184,239,255)'
        },
        blue: {
          350: 'rgba(80,184,239,0.8)'
        },
      },
      boxShadow: {
        gray: '0px 5px 24px 6px rgb(21, 35, 46)',
        lightblue: '0px 5px 24px 6px rgba(62, 107, 253, 0.1)',
        blue:'0px 5px 24px 6px rgba(80,184,239,0.4)'
      },
    },
  },
  plugins: [],
}
