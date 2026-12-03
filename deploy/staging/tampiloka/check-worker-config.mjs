import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

assert.ok(process.argv[2], "Pass the staging app directory");
const file = resolve(process.argv[2], ".cloudflare/output/v0/workers/default/worker.config.json");
const config = JSON.parse(await readFile(file, "utf8"));
assert.equal(config.name, "tampiloka-web-staging");
assert.deepEqual(config.domains, ["staging.tampiloka.site"]);
assert.equal(config.workersDev, false);
assert.equal(config.previewUrls, false);
assert.deepEqual(config.observability, { enabled: false });
assert.deepEqual(Object.keys(config.env), ["ASSETS"]);
