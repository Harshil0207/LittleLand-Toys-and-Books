import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  assetsInclude: ["**/*.{csv,png,jpg,jpeg,gif,svg,webp}"],
  build: {
    outDir: "build",
    assetsDir: "assets",
  },
  server: {
    historyApiFallback: true, // Ensure proper routing fallback
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
