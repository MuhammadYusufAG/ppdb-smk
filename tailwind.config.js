/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandPrimary: "#1e293b",
        brandSecondary: "#3b82f6",
        backgroundPage: "#f8fafc",
        backgroundCard: "#ffffff",
        textPrimary: "#0f172a",
        textSecondary: "#64748b",
        accent: "#10b981",
        border: "#e2e8f0",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}