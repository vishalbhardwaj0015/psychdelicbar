/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--bg-background)',
        surface: 'var(--bg-surface)',
        foreground: 'var(--text-foreground)',
        muted: 'var(--text-muted)',
        secondary: 'var(--text-secondary)',
        dim: 'var(--text-dim)',
        faint: 'var(--text-faint)',
        card: 'var(--bg-card)',
        'card-hover': 'var(--bg-card-hover)',
        border: 'var(--border-color)',
        input: 'var(--bg-input)',
      },
    },
  },
  plugins: [],
}
