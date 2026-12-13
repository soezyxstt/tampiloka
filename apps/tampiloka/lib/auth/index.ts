import { cache } from "react";
import { betterAuth, type BetterAuthOptions } from "better-auth";
import { jwt } from "better-auth/plugins";
import { mcp } from "@better-auth/mcp";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { headers } from "next/headers";
import { getDb, isCloudflareWorkers } from "@/lib/db";
import * as schema from "@/lib/db/schema";
import { readAdminSessionFromHeaders } from "./web-oidc";

const SESSION_COOKIE_MARKER = "better-auth.session_token";

type AuthEnv = {
  CMS_DATABASE_URL: string;
  BETTER_AUTH_SECRET: string;
  BETTER_AUTH_URL: string;
  GOOGLE_CLIENT_ID: string;
  GOOGLE_CLIENT_SECRET: string;
};

function getAuthEnv(): AuthEnv | null {
  const {
    CMS_DATABASE_URL,
    BETTER_AUTH_SECRET,
    BETTER_AUTH_URL,
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
    ADMIN_EMAIL_ALLOWLIST,
  } = process.env;
  if (
    !CMS_DATABASE_URL ||
    !BETTER_AUTH_SECRET ||
    BETTER_AUTH_SECRET.length < 32 ||
    !BETTER_AUTH_URL ||
    !GOOGLE_CLIENT_ID ||
    !GOOGLE_CLIENT_SECRET ||
    !ADMIN_EMAIL_ALLOWLIST
  ) {
    return null;
  }
  return {
    CMS_DATABASE_URL,
    BETTER_AUTH_SECRET,
    BETTER_AUTH_URL,
    GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET,
  };
}

function createBaseAuthOptions(env: AuthEnv): Omit<BetterAuthOptions, "plugins"> {
  return {
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    disabledPaths: ["/token"],
    database: drizzleAdapter(getDb(), { provider: "pg", schema }),
    socialProviders: {
      google: {
        clientId: env.GOOGLE_CLIENT_ID,
        clientSecret: env.GOOGLE_CLIENT_SECRET,
      },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) =>
            isAllowedAdmin(user.email) && user.emailVerified ? { data: user } : false,
        },
      },
    },
  };
}

export function isAllowedAdmin(email: string) {
  return (process.env.ADMIN_EMAIL_ALLOWLIST ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
    .includes(email.trim().toLowerCase());
}

export function hasSessionCookie(requestHeaders: Headers): boolean {
  const cookie = requestHeaders.get("cookie");
  return Boolean(cookie && cookie.includes(SESSION_COOKIE_MARKER));
}

function buildAuthInstance(env: NonNullable<ReturnType<typeof getAuthEnv>>) {
  return betterAuth({
    ...createBaseAuthOptions(env),
    plugins: [
      jwt(),
      mcp({
        loginPage: "/admin/login",
        consentPage: "/admin/oauth/consent",
        resource: new URL("/api/mcp", env.BETTER_AUTH_URL).href,
        scopes: ["openid", "offline_access", "forms:manage"],
        allowDynamicClientRegistration: true,
        allowUnauthenticatedClientRegistration: true,
      }),
    ],
  });
}

let cachedAuth: ReturnType<typeof buildAuthInstance> | null = null;
let cachedAuthKey: string | null = null;

export function getAuth() {
  const env = getAuthEnv();
  if (!env) return null;

  // On Cloudflare Workers, getDb() must not share TCP sockets across requests.
  if (isCloudflareWorkers()) {
    return buildAuthInstance(env);
  }

  const key = `${env.CMS_DATABASE_URL}|${env.BETTER_AUTH_URL}|${env.BETTER_AUTH_SECRET}|${env.GOOGLE_CLIENT_ID}|${env.GOOGLE_CLIENT_SECRET}`;
  if (!cachedAuth || cachedAuthKey !== key) {
    cachedAuthKey = key;
    cachedAuth = buildAuthInstance(env);
  }
  return cachedAuth;
}

/**
 * Admin session established by the Central Identity OIDC flow
 * (`/api/web-auth/*`). The shape matches what `/admin`, `/docs/internal`
 * and `lib/forms` consumed from Better Auth: `session.user.id` is the
 * effective CMS user id (shadow-resolved in the callback), and only
 * verified operators — confirmed via `GET /v1/admin/me` at sign-in —
 * ever receive a cookie, hence `emailVerified: true`.
 */
export interface AdminSession {
  user: {
    id: string;
    email: string;
    name: string;
    emailVerified: true;
  };
  capabilities: string[];
}

/**
 * Verify the signed `tampiloka_admin_session` cookie entirely in memory:
 * ZERO Postgres calls and ZERO Better Auth calls, so admin/docs pages stay
 * fast (and avoid Cloudflare Worker 1101s from DB-backed session lookups).
 * Fails closed (null) on a missing `BETTER_AUTH_SECRET`, a missing,
 * tampered, or expired cookie.
 */
async function resolveAdminSession(
  requestHeaders?: Headers,
): Promise<AdminSession | null> {
  let resolvedHeaders = requestHeaders;
  if (!resolvedHeaders) {
    try {
      resolvedHeaders = await headers();
    } catch {
      return null;
    }
  }
  const payload = await readAdminSessionFromHeaders(resolvedHeaders);
  if (!payload) return null;
  return {
    user: {
      id: payload.userId,
      email: payload.email,
      name: payload.name,
      emailVerified: true,
    },
    capabilities: [...payload.capabilities],
  };
}

const getCachedAdminSession = cache(async () => resolveAdminSession());

export async function getAdminSession(
  requestHeaders?: Headers,
): Promise<AdminSession | null> {
  if (requestHeaders !== undefined) {
    return resolveAdminSession(requestHeaders);
  }
  return getCachedAdminSession();
}

export async function requireAdmin(requestHeaders?: Headers) {
  const session = await getAdminSession(requestHeaders);
  if (!session) throw new Error("UNAUTHORIZED");
  return session;
}
