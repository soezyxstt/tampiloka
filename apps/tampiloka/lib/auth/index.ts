import { cache } from "react";
import { betterAuth, type BetterAuthOptions } from "better-auth";
import { jwt } from "better-auth/plugins";
import { mcp } from "@better-auth/mcp";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { headers } from "next/headers";
import { getDb } from "@/lib/db";
import * as schema from "@/lib/db/schema";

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

export function getAuth() {
  const env = getAuthEnv();
  if (!env) return null;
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

function getSessionAuth(env: AuthEnv) {
  return betterAuth({
    ...createBaseAuthOptions(env),
    plugins: [],
  });
}

async function resolveAdminSession(requestHeaders?: Headers) {
  const env = getAuthEnv();
  if (!env) return null;
  const resolvedHeaders = requestHeaders ?? (await headers());
  if (!hasSessionCookie(resolvedHeaders)) return null;
  const auth = getSessionAuth(env);
  const result = await auth.api.getSession({ headers: resolvedHeaders });
  return result?.user.emailVerified && isAllowedAdmin(result.user.email) ? result : null;
}

const getCachedAdminSession = cache(async () => resolveAdminSession());

export async function getAdminSession(requestHeaders?: Headers) {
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
