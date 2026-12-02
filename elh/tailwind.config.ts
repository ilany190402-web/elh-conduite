import type { Config } from "tailwindcss";
export default { content: ["./src/**/*.{ts,tsx}"], theme: { extend: {
  colors: { gold: { DEFAULT: "#FEC204", light: "#FDEC4B", deep: "#E09505" }, carbon: "#0a0a0a", anthracite: "#1c1c1f" },
  fontFamily: { display: ["var(--font-display)"], body: ["var(--font-body)"] } } }, plugins: [] } satisfies Config;
