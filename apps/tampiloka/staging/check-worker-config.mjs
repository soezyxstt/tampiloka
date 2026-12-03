import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const file = new URL("../.cloudflare/output/v0/workers/default/worker.config.json", import.meta.url);
const config = JSON.parse(await readFile(file, "utf8"));
assert.equal(config.name, "tampiloka-web-staging");
assert.deepEqual(config.domains, ["staging.tampiloka.site"]);
assert.equal(config.workersDev, false);
assert.equal(config.previewUrls, false);
assert.deepEqual(config.observability, { enabled: false });
assert.deepEqual(Object.keys(config.env).sort(), ["ASSETS", "STAGING_IDENTITY_ORIGIN"]);
assert.equal(config.env.STAGING_IDENTITY_ORIGIN.value, "https://auth-staging.tampiloka.site");
