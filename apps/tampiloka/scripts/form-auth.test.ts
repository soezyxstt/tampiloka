import {
  getAdminSession,
  requireAdmin,
  isAllowedAdmin,
  hasSessionCookie,
} from "../lib/auth/index";
import { getDb, isCloudflareWorkers } from "../lib/db/index";
import assert from "node:assert/strict";
import { test } from "node:test";

test("missing configuration fails closed", async () => {
  delete process.env.ADMIN_EMAIL_ALLOWLIST;
  assert.equal(await getAdminSession(), null);
  await assert.rejects(requireAdmin(), /UNAUTHORIZED/);
  assert.equal(isAllowedAdmin("owner@example.com"), false);
});

test("allowlist matches complete normalized addresses only", () => {
  process.env.ADMIN_EMAIL_ALLOWLIST = "Owner@Example.com, second@example.com";
  assert.equal(isAllowedAdmin("owner@example.com"), true);
  assert.equal(isAllowedAdmin("xowner@example.com"), false);
  delete process.env.ADMIN_EMAIL_ALLOWLIST;
});

test("hasSessionCookie detects standard and __Secure- better-auth session cookies", () => {
  assert.equal(hasSessionCookie(new Headers()), false);
  assert.equal(hasSessionCookie(new Headers({ cookie: "NEXT_LOCALE=id; theme=light" })), false);
  assert.equal(
    hasSessionCookie(new Headers({ cookie: "NEXT_LOCALE=id; better-auth.session_token=abc123" })),
    true,
  );
  assert.equal(
    hasSessionCookie(
      new Headers({ cookie: "__Secure-better-auth.session_token=xyz789; foo=bar" }),
    ),
    true,
  );
});

test("getAdminSession short-circuits without DB when no session cookie is present", async () => {
  const prev = {
    CMS_DATABASE_URL: process.env.CMS_DATABASE_URL,
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    ADMIN_EMAIL_ALLOWLIST: process.env.ADMIN_EMAIL_ALLOWLIST,
  };
  try {
    process.env.CMS_DATABASE_URL = "postgres://invalid:invalid@127.0.0.1:1/nonexistent";
    process.env.BETTER_AUTH_SECRET = "0123456789abcdef0123456789abcdef";
    process.env.BETTER_AUTH_URL = "https://tampiloka.site";
    process.env.GOOGLE_CLIENT_ID = "client-id";
    process.env.GOOGLE_CLIENT_SECRET = "client-secret";
    process.env.ADMIN_EMAIL_ALLOWLIST = "owner@example.com";

    assert.equal(await getAdminSession(new Headers()), null);
    assert.equal(await getAdminSession(new Headers({ cookie: "NEXT_LOCALE=id" })), null);
  } finally {
    for (const [k, v] of Object.entries(prev)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  }
});

test("getDb returns a fresh instance on Cloudflare Workers and a singleton on Node", () => {
  const prevUrl = process.env.CMS_DATABASE_URL;
  const prevPlatform = process.env.HOSTING_PLATFORM;
  try {
    process.env.CMS_DATABASE_URL = "postgres://user:pass@127.0.0.1:5432/tampiloka";

    delete process.env.HOSTING_PLATFORM;
    assert.equal(isCloudflareWorkers(), false);
    const nodeA = getDb();
    const nodeB = getDb();
    assert.equal(nodeA, nodeB);

    process.env.HOSTING_PLATFORM = "cloudflare";
    assert.equal(isCloudflareWorkers(), true);
    const cfA = getDb();
    const cfB = getDb();
    assert.notEqual(cfA, cfB);
  } finally {
    if (prevUrl === undefined) delete process.env.CMS_DATABASE_URL;
    else process.env.CMS_DATABASE_URL = prevUrl;
    if (prevPlatform === undefined) delete process.env.HOSTING_PLATFORM;
    else process.env.HOSTING_PLATFORM = prevPlatform;
  }
});
