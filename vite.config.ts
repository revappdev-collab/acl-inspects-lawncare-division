import { defineConfig } from "@lovable.dev/vite-tanstack-config";

/** Root base for Vercel / standard hosting (no subpath). */
const PRODUCTION_BASE = "/";

export default defineConfig({
  nitro: false,
  vite: {
    base: PRODUCTION_BASE,
    server: {
      allowedHosts: ["localhost", "127.0.0.1", ".vercel.app"],
    },
    preview: {
      allowedHosts: ["localhost", "127.0.0.1", ".vercel.app"],
    },
  },
});
