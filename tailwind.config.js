/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--canvas)', card: 'var(--card)', line: 'var(--line)',
        ink: 'var(--ink)', mute: 'var(--mute)', soft: 'var(--soft)',
        accent: 'var(--accent)', live: 'var(--live)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
