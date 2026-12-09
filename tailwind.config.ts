import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{vue,ts}"],
  theme: {
    container: { center: true },
    extend: {
      colors: {
        bg: "#0B0F14",
        panel: "#11161E",
        line: "#263040",
        ink: "#D7DEE7",
        bright: "#F2F5F8",
        soft: "#B8C2CF",
        dim: "#9AA5B4",
        acc: "#4ADE80",
        warn: "#F5B454",
      },
      fontFamily: {
        sans: ["'Inter Variable'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono Variable'", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "1120px",
      },
    },
  },
  plugins: [],
} satisfies Config;
