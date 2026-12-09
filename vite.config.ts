import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // three.js is one ~550 kB chunk, loaded only by the pages with a 3D preview
  build: { chunkSizeWarningLimit: 600 },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
