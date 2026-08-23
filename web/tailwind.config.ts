import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
      },
      colors: {
        ink: "#0a1330",              // deep navy — matches your logo's background
        leaf: {
            50:  "#fff6e0",            // faint gold tint — used for icon chip backgrounds
            100: "#ffe9b8",            // light gold — badges, hover states
            500: "#f7b733",            // bright gold — matches the firefly's glow
            600: "#e2891a",            // deeper amber — primary buttons
            700: "#b8650f",            // darkest amber — hover/pressed states
            900: "#0d1b4c"             // deep navy — sidebar background
          },
        amber: "#f7b733"
      },
    boxShadow: {
      soft: "0 18px 45px rgba(10, 19, 48, .25)",
      glow: "0 0 24px rgba(247, 183, 51, .45)"   // new — for the firefly-glow effect
    }
  }
},
  plugins: []
} satisfies Config;

