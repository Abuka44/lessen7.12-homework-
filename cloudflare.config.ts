import { defineConfig } from "cf/config";

export default defineConfig(() => ({
  worker: {
    name: "autosalon",
    compatibilityDate: "2026-12-09",
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
}));
