import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";

const cache = await createWorkersCacheConfig();

export default defineConfig({
  worker: defineWorker({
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
      GOOGLE_SIGN_IN_ENABLED: bindings.text(
        process.env.GOOGLE_SIGN_IN_ENABLED === "true" ? "true" : "false",
      ),
      ...(process.env.IDENTITY_ORIGIN && process.env.PORTAL_ORIGIN
        ? {
            IDENTITY_ORIGIN: bindings.text(process.env.IDENTITY_ORIGIN),
            PORTAL_ORIGIN: bindings.text(process.env.PORTAL_ORIGIN),
          }
        : {}),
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
  }),
});
