import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

let instance: ReturnType<typeof drizzle<typeof schema>> | undefined;
let cachedConnectionString: string | undefined;

export function isCloudflareWorkers(): boolean {
  return (
    process.env.HOSTING_PLATFORM === "cloudflare" ||
    (typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers")
  );
}

function createPool(connectionString: string, cloudflare: boolean): Pool {
  const pool = cloudflare
    ? new Pool({
        connectionString,
        max: 1,
        idleTimeoutMillis: 1,
        connectionTimeoutMillis: 5_000,
        statement_timeout: 15_000,
      })
    : new Pool({
        connectionString,
        max: 10,
        idleTimeoutMillis: 30_000,
        connectionTimeoutMillis: 5_000,
        statement_timeout: 15_000,
      });
  pool.on("error", (err) => {
    console.error("Postgres pool error:", err);
  });
  return pool;
}

export function getDb() {
  const connectionString = process.env.CMS_DATABASE_URL;
  if (!connectionString) throw new Error("CMS database is not configured");
  // Cloudflare Workers forbids reusing TCP sockets across requests (Error 1101),
  // so create a fresh request-scoped pool there; reuse a singleton pool on Node.
  if (isCloudflareWorkers()) {
    return drizzle(createPool(connectionString, true), { schema });
  }
  if (!instance || cachedConnectionString !== connectionString) {
    cachedConnectionString = connectionString;
    instance = drizzle(createPool(connectionString, false), { schema });
  }
  return instance;
}
