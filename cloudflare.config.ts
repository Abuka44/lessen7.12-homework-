import { defineConfig } from "cf/config";

export default defineConfig(() => ({
  worker: {
    name: "lessen7-12-homework",
    compatibilityDate: "2026-12-09",
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
}));
