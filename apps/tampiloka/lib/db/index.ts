import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

let instance: ReturnType<typeof drizzle<typeof schema>> | undefined;

export function isCloudflareWorkers(): boolean {
  return (
    process.env.HOSTING_PLATFORM === "cloudflare" ||
    (typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers")
  );
}

function createPool(connectionString: string, cloudflare: boolean): Pool {
  const pool = cloudflare
    ? new Pool({ connectionString, max: 1, idleTimeoutMillis: 1 })
    : new Pool({ connectionString });
  pool.on("error", () => {});
  return pool;
}

export function getDb() {
  const connectionString = process.env.CMS_DATABASE_URL;
  if (!connectionString) throw new Error("CMS database is not configured");
  if (isCloudflareWorkers()) {
    return drizzle(createPool(connectionString, true), { schema });
  }
  return (instance ??= drizzle(createPool(connectionString, false), { schema }));
}
