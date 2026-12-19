import type { Config } from 'tailwindcss'

// Brand colours are taken from the Princess Daisy flyer/logo:
// black, royal purple, gold, hot pink.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: { 950: '#06020a', 900: '#0d0614', 800: '#160a22', 700: '#21103a' },
        plum: {
          300: '#d9a6f5',
          400: '#b569e0',
          500: '#8f33c4',
          600: '#6c1b9e',
          700: '#530f7f',
          800: '#460362',
          900: '#2a0440',
        },
        gold: { 200: '#fff0a8', 300: '#f1dc6f', 400: '#fcca37', 500: '#e0a61e', 600: '#b97f12' },
        hotpink: { 300: '#f189d6', 400: '#f2479f', 500: '#e90679', 600: '#bd0562' },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        script: ['Yellowtail', 'cursive'],
      },
    },
  },
  plugins: [],
} satisfies Config
