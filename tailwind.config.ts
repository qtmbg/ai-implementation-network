import type { Config } from "tailwindcss";
// Token system: "the operator's manual". Ink base, document paper,
// one spec-yellow signal, steel annotations.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0F1412", "2": "#161E1A", "3": "#1F2823" },
        paper: { DEFAULT: "#EFEEE8", "2": "#E4E3DB" },
        signal: { DEFAULT: "#E8B534", deep: "#C8991F" },
        steel: "#62716C",
        oi: { DEFAULT: "#E9E8E0", mut: "#9BA5A0" },
        op: { DEFAULT: "#14110B", mut: "#585C55" }
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"]
      },
      maxWidth: { site: "1180px" }
    }
  },
  plugins: []
};
export default config;
