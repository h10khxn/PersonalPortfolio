/** @type {import('tailwindcss').Config} */
// Palette follows high-performance HMI practice (ISA-101), dark variant: a
// calm slate panel, light text, and colour only where it means something.
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        panel: '#1F2428', // page background
        plate: '#272D32', // raised surfaces (faceplates)
        well: '#15191C', // recessed: the hero terminal
        ink: '#E8EAE6', // primary text and strong lines
        steel: { DEFAULT: '#A7B0B6', light: '#8E989E' }, // secondary / tertiary text
        process: { DEFAULT: '#7FAEF0', dark: '#9CC1F5', deep: '#2B4F80' }, // flow, links and actions
        alarm: { DEFAULT: '#E9B949', text: '#E9B949' }, // unfinished work only
      },
      fontFamily: {
        sans: ['Archivo', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
