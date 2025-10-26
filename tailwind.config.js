/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
    "./widgets/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // WordPress-inspired admin palette
        admin: {
          bg: "#F5F6F8",
          sidebar: "#23282D",
          sidebarHover: "#1D2327",
          highlight: "#2271B1",
          highlightHover: "#135E96",
          border: "#C3C4C7",
          text: "#1E1E1E",
          textLight: "#50575E",
        },
      },
    },
  },
  plugins: [],
};
