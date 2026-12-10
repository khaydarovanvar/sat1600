import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// base "./" lets the same build run on GitHub Pages (/sat1600/homepage/) and in previews.
export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  build: { outDir: "dist", chunkSizeWarningLimit: 900, manifest: "sat-manifest.json" },
});
