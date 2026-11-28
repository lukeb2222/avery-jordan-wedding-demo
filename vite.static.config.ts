import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

// Static export for GitHub Pages: STATIC_BASE is the repository subpath, e.g. /avery-jordan-wedding-demo/.
export default defineConfig({
  root: fileURLToPath(new URL("./static", import.meta.url)),
  publicDir: fileURLToPath(new URL("./public", import.meta.url)),
  base: process.env.STATIC_BASE ?? "/avery-jordan-wedding-demo/",
  css: { transformer: "lightningcss" },
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  plugins: [tailwindcss(), react()],
  build: { outDir: fileURLToPath(new URL("./dist-static", import.meta.url)), emptyOutDir: true },
});
