import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        gold: "#D9B166",
        ink: "#16231E",
        forest: { DEFAULT: "#0F3328", light: "#17473A" },
        mist: "#F1F5F2",
        whatsapp: { DEFAULT: "#25D366", dark: "#1FBF5B" },
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
