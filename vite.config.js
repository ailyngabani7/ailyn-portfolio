import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" lets the built site work on GitHub Pages project URLs, Netlify and Cloudflare Pages.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
