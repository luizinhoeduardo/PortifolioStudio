import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  server: {
    // envia as chamadas da API e dos arquivos enviados para o back-end (porta 3333)
    proxy: {
      "/api": "http://localhost:3333",
      "/public": "http://localhost:3333",
    },
  },
});
