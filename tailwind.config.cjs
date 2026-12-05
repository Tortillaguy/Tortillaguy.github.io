/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        encore: {
          bg: "#0B0B0E",
          surface: "#121217",
          line: "#26262E",
          fg: "#F2F0E9",
          dim: "#8E8E98",
          accent: "#BFFF38",
          cyan: "#4FE3FF",
          magenta: "#FF4BD8",
        },
      },
    },
    fontFamily: {
      display: ["Anton", "sans-serif"],
      grotesk: ['"Space Grotesk"', "sans-serif"],
      smono: ['"Space Mono"', "monospace"],
      plex: ['"IBM Plex Mono"', "monospace"],
      inter: ["Inter", "sans-serif"],
    },
  },
};
