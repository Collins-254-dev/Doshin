import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { navy: '#0b1730', gold: '#d5a83d' } } }, plugins: [] };
export default config;
