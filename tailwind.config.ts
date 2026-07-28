import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'ink': '#141414',
        'dim': '#8b8b8b',
        'line': '#e7e5e1',
        'paper': '#fdfcf9',
        'accent-a': '#6E7BFF',
        'accent-b': '#B98CFF',
        'accent-c': '#59E6D9',
        'gold': '#FFC96B',
        'danger': '#E0574C',
        'bg': '#EDEAE3',
        'card': '#fdfcf9',
      },
      fontFamily: {
        'space': ['var(--font-space-grotesk)', 'sans-serif'],
        'sans': ['var(--font-inter)', 'sans-serif'],
        'mono': ['var(--font-jetbrains-mono)', 'monospace'],
      },
      boxShadow: {
        'soft': '0 30px 60px -20px rgba(0,0,0,0.25)',
      }
    },
  },
  plugins: [],
}
export default config
