import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Căi relative: același build merge la rădăcina unui domeniu sau pe GitHub Pages.
export default defineConfig({ base: "./", plugins: [react()] });
