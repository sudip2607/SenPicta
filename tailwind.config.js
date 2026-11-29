module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Professional Photography Website Colors
        // Light, clean, minimalist aesthetic
        'brand-bg': '#fafaf9',         // Off-white background
        'brand-dark': '#1a1a1a',       // Deep black for text
        'brand-light': '#ffffff',      // Pure white
        'brand-gray': '#6b7280',       // Medium gray
        'brand-accent': '#0ea5e9',     // Sky blue accent
        'brand-border': '#e5e7eb',     // Light gray border
      },
    },
  },
  plugins: [],
};
