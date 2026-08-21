import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#10221b",
        leaf: { 50: "#effaf4", 100: "#d8f3e3", 500: "#26a269", 600: "#168454", 700: "#126b46", 900: "#123d2c" },
        amber: "#f5a524"
      },
      boxShadow: { soft: "0 18px 45px rgba(18, 61, 44, .08)" }
    }
  },
  plugins: []
} satisfies Config;

