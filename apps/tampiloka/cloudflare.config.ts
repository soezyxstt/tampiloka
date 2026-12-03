import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";

export default defineConfig(async ({ mode }) => {
  if (mode === "staging") {
    return {
      worker: defineWorker({
        name: "tampiloka-web-staging",
        domains: ["staging.tampiloka.site"],
        workersDev: false,
        previewUrls: false,
        observability: { enabled: false },
        entrypoint: "vinext/server/fetch-handler",
        compatibilityDate: "2026-09-30",
        compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
        assets: {
          htmlHandling: "none",
          notFoundHandling: "none",
          runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
        },
        env: {
          ASSETS: bindings.assets(),
          STAGING_IDENTITY_ORIGIN: bindings.text("https://auth-staging.tampiloka.site"),
        },
      }),
    };
  }

  const cache = await createWorkersCacheConfig();
  return { worker: defineWorker({
    ...cache,
    name: "tampiloka-web",
    domains: ["tampiloka.site"],
    entrypoint: "vinext/server/fetch-handler",
    // Keep the production date supported by the pinned Vite/Miniflare runtime.
    compatibilityDate: "2026-09-30",
    compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      VINEXT_KV_CACHE: bindings.kv({ id: "66e67dc6192d4d3b981918982c884912" }),
      HOSTING_PLATFORM: bindings.text("cloudflare"),
      ADMIN_EMAIL_ALLOWLIST: bindings.secret(),
      BETTER_AUTH_SECRET: bindings.secret(),
      BETTER_AUTH_URL: bindings.secret(),
      CMS_DATABASE_URL: bindings.secret(),
      CMS_STORAGE_ACCESS_KEY_ID: bindings.secret(),
      CMS_STORAGE_BUCKET: bindings.secret(),
      CMS_STORAGE_ENDPOINT: bindings.secret(),
      CMS_STORAGE_REGION: bindings.secret(),
      CMS_STORAGE_SECRET_ACCESS_KEY: bindings.secret(),
      CRON_SECRET: bindings.secret(),
      GOOGLE_CLIENT_ID: bindings.secret(),
      GOOGLE_CLIENT_SECRET: bindings.secret(),
    },
  }) };
});
