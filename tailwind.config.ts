import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--color-canvas)",
        "canvas-2": "var(--color-canvas-2)",
        navy: "var(--color-navy)",
        cobalt: "var(--color-cobalt)",
        "cobalt-deep": "var(--color-cobalt-deep)",
        steel: "var(--color-steel)",
        sand: "var(--color-sand)",
        olive: "var(--color-olive)",
        "ink-warm": "var(--color-ink-warm)",
      },
      fontFamily: {
        display: "var(--font-display)",
        sans: "var(--font-sans)",
      },
      fontSize: {
        body: ["var(--text-body)", { lineHeight: "1.7" }],
        lead: ["var(--text-lead)", { lineHeight: "1.5" }],
        "display-sm": ["var(--text-display-sm)", { lineHeight: "1.02" }],
        "display-xs": ["var(--text-display-xs)", { lineHeight: "1.1" }],
        "display-md": ["var(--text-display-md)", { lineHeight: "0.98" }],
        "display-lg": ["var(--text-display-lg)", { lineHeight: "0.88" }],
      },
      transitionTimingFunction: {
        clinical: "var(--ease-clinical)",
      },
    },
  },
  plugins: [],
};

export default config;
