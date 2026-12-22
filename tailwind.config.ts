import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { ink: "#0B1728", navy: "#10243D", orange: "#FF8A32", mist: "#F4F7FA" }, boxShadow: { soft: "0 18px 60px rgba(11,23,40,.09)" } } }, plugins: [] };
export default config;