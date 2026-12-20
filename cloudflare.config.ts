import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "hugo-theme-0x148",
    compatibilityDate: "2026-10-16",
    workersDev: false,
    previewUrls: true,
    domains: [{ hostname: "theme.0x148.com", production: true, previews: false }],
    assets: { notFoundHandling: "404-page" },
  },
});
