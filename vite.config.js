import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  base: "/cartes-education-bordeaux-metropole/",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        accueil: fileURLToPath(new URL("./index.html", import.meta.url)),
        colleges: fileURLToPath(new URL("./colleges/index.html", import.meta.url)),
        lycees: fileURLToPath(new URL("./lycees/index.html", import.meta.url)),
      },
    },
  },
});
