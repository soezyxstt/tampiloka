import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { workersCacheCdnAdapter } from "@vinext/cloudflare/cache/workers-cache-cdn-adapter";
import { kvDataAdapter } from "@vinext/cloudflare/cache/kv-data-adapter";
import { imagesOptimizer } from "@vinext/cloudflare/images/images-optimizer";

export default defineConfig(({ mode }) => ({
  ...(mode === "staging" && { preview: { allowedHosts: ["staging.tampiloka.site"] } }),
  plugins: [
    vinext(mode === "staging" ? {} : {
      cache: { cdn: workersCacheCdnAdapter(), data: kvDataAdapter() },
      images: { optimizer: imagesOptimizer() },
    }),
    cloudflare({ viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] } }),
  ],
}));
