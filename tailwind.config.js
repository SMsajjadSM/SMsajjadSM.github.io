const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: { bg: c('bg'), fg: c('fg'), muted: c('muted'), card: c('card'), line: c('line'), accent: c('accent') },
      fontFamily: {
        sans: ['"Instrument Sans"', 'Vazirmatn', 'system-ui', 'sans-serif'],
        fa: ['Vazirmatn', '"Instrument Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
