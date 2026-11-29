module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom SenPicta Theme: Modern Professional + Subtle Accent
        'brand-dark': '#1f1f1f',      // Primary dark background
        'brand-accent': '#8b6f47',    // Warm muted bronze accent
        'brand-accent-light': '#c5a572', // Lighter bronze for hover states
        'brand-text': '#f0f0f0',      // Soft white text
        'brand-text-secondary': '#b0b0b0', // Gray text for secondary content
      },
      backgroundColor: {
        'brand-primary': '#1f1f1f',
        'brand-secondary': '#2a2a2a',
      },
      textColor: {
        'brand-primary': '#f0f0f0',
        'brand-secondary': '#b0b0b0',
      },
      borderColor: {
        'brand-accent': '#8b6f47',
      },
    },
  },
  plugins: [],
};
