import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f3f8f6",
          100: "#dcefe8",
          200: "#b9dfd1",
          300: "#8ac7b3",
          400: "#5aa892",
          500: "#3f8d79",
          600: "#307161",
          700: "#295b50",
          800: "#244a42",
          900: "#213e38",
          950: "#0f2421"
        },
        sand: "#faf8f5"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      boxShadow: {
        soft: "0 8px 30px rgba(33, 62, 56, 0.08)"
      }
    },
  },
  plugins: [],
};
export default config;
