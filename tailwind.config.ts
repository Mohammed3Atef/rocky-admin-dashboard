import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        wp: {
          blue: "#2271b1",
          "blue-dark": "#135e96",
          "blue-light": "#3582c4",
          sidebar: "#1e1e1e",
          "sidebar-text": "#f0f0f1",
          "admin-bg": "#f0f0f1",
          "admin-bg-dark": "#1e1e1e",
          border: "#c3c4c7",
          "border-dark": "#3c434a",
        },
      },
      boxShadow: {
        wp: "0 1px 1px rgba(0,0,0,.04)",
        "wp-lg": "0 1px 3px rgba(0,0,0,.13)",
      },
    },
  },
  plugins: [],
};
export default config;
