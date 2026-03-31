/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        "app-bg": "var(--color-bg)",
        "app-surface": "var(--color-surface)",
        "app-border": "var(--color-border)",
        "app-text-primary": "var(--color-text-primary)",
        "app-text-secondary": "var(--color-text-secondary)",
      },
    },
  },
  plugins: [],
};


