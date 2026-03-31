/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: "rgb(var(--color-primary-rgb))",
        secondary: "rgb(var(--color-secondary-rgb))",
        "app-bg": "rgb(var(--color-bg-rgb))",
        "app-surface": "rgb(var(--color-surface-rgb))",
        "app-border": "var(--color-border)",
        "app-text-primary": "var(--color-text-primary)",
        "app-text-secondary": "var(--color-text-secondary)",
      },
    },
  },
  plugins: [],
};


