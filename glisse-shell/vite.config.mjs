import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: path.resolve(__dirname, "../assets/glisse-shell"),
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      input: path.resolve(__dirname, "src/main.jsx"),
      output: {
        entryFileNames: "shell.js",
        assetFileNames: "shell.[ext]",
        // IIFE so local file:// previews and classic <script> tags work
        // (ES modules are blocked on file:// by the browser).
        format: "iife",
        name: "PresidentGlisseShell",
      },
    },
  },
});
