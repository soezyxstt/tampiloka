import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import incrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";
import queue from "@opennextjs/cloudflare/overrides/queue/do-queue";
import tagCache from "@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache";

export default {
  ...defineCloudflareConfig({ incrementalCache, queue, tagCache }),
  // Let OpenNext set standalone mode and the monorepo tracing root before Next builds.
  buildCommand: "pnpm exec next build --webpack",
};
