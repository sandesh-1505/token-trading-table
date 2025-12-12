import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // <--- This line is critical
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        card: "#0f0f0f",
        border: "#1f1f1f",
        primary: "#3b82f6",
        success: "#22c55e",
        danger: "#ef4444",
        muted: "#737373",
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        mono: ['var(--font-jetbrains)'],
      },
      animation: {
        'flash-green': 'flashGreen 0.5s ease-in-out',
        'flash-red': 'flashRed 0.5s ease-in-out',
      },
      keyframes: {
        flashGreen: {
          '0%, 100%': { backgroundColor: 'transparent' },
          '50%': { backgroundColor: 'rgba(34, 197, 94, 0.1)' },
        },
        flashRed: {
          '0%, 100%': { backgroundColor: 'transparent' },
          '50%': { backgroundColor: 'rgba(239, 68, 68, 0.1)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;