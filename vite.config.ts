import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { buildJsonLd } from "./src/lib/siteData";

// Grava os dados estruturados direto no HTML, para buscadores e IAs lerem sem executar o site.
const structuredData = () => ({
  name: "ellite-structured-data",
  transformIndexHtml: () =>
    buildJsonLd().map((block) => ({
      tag: "script",
      attrs: { type: "application/ld+json" },
      children: JSON.stringify(block).replace(/</g, "\\u003c"),
      injectTo: "head" as const,
    })),
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), structuredData(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
  },
}));
