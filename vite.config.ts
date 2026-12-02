import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import type { Plugin } from "vite";
import { googleFontsHrefs } from "./src/layouts/fonts";
import { GOOGLE_FONTS_PLACEHOLDER, googleFontsTags } from "./src/layouts/googleFonts";

/** Replaces the placeholder in index.html with preconnect + Google Fonts links built from the packs. */
function googleFontsPlugin(): Plugin {
  return {
    name: "cover-google-fonts",
    transformIndexHtml: (html) => html.replace(GOOGLE_FONTS_PLACEHOLDER, googleFontsTags(googleFontsHrefs)),
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    googleFontsPlugin(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    // Gallery tests render every layout in jsdom (no IntersectionObserver), which grows with the registry.
    testTimeout: 30000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
