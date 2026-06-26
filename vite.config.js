import { defineConfig } from "vite";
import { resolve } from "node:path";

// JS-only template (no index.html). Vite builds `main.js` directly via lib mode.
export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "main.js"),
      formats: ["es"],
      fileName: "main",
    },
  },
});
