import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "tampiloka-web-staging",
    domains: ["staging.tampiloka.site"],
    workersDev: false,
    previewUrls: false,
    observability: { enabled: false },
    entrypoint: "./worker.ts",
    compatibilityDate: "2026-09-30",
    compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: [
        "/*",
        "!/_next/static/*",
        "!/*/_next/static/*",
        "!/images/*",
        "!/fonts/*",
        "!/audio/*",
        "!/assets/*",
        "!/favicon*",
      ],
    },
    env: { ASSETS: bindings.assets() },
  }),
});
