/** @type {import('tailwindcss').Config} */
module.exports = {
  future: {
    hoverOnlyWhenSupported: true,
  },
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
      transitionTimingFunction: {
        encore: "cubic-bezier(0.23, 1, 0.32, 1)",
      },
    },
    fontFamily: {
      display: ["var(--font-anton)"],
      grotesk: ["var(--font-space-grotesk)"],
      smono: ["var(--font-space-mono)"],
      plex: ["var(--font-plex-mono)"],
      inter: ["var(--font-inter)"],
    },
  },
};
