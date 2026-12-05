/** @type {import('tailwindcss').Config} */
// Palette follows high-performance HMI practice (ISA-101): a calm grey
// panel, dark ink for text, and colour only where it means something.
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        panel: '#E2E4DF', // page background
        plate: '#F1F2EE', // raised surfaces (faceplates)
        ink: '#192024', // primary text and strong lines
        steel: { DEFAULT: '#4D575D', light: '#566066' }, // secondary / tertiary text
        process: { DEFAULT: '#1C4F94', dark: '#153D73' }, // flow, links and actions
        alarm: { DEFAULT: '#D99A00', text: '#7A5300' }, // unfinished work only
      },
      fontFamily: {
        sans: ['Archivo', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
