import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ADMIN_SESSION_COOKIE_HOST_NAME,
  ADMIN_SESSION_COOKIE_NAME,
  OAUTH_STATE_COOKIE_HOST_NAME,
  OAUTH_STATE_COOKIE_NAME,
  buildAuthorizeUrl,
  createAdminSessionPayload,
  createPkcePair,
  deriveCodeChallenge,
  getRedirectUri,
  sanitizeNextPath,
  serializeAdminSessionCookie,
  serializeOAuthStateCookie,
  signSignedPayload,
  verifySignedPayload,
} from "../lib/auth/web-oidc";
import { getAdminSession, requireAdmin } from "../lib/auth/index";
import { GET as webAuthStart } from "../app/api/web-auth/start/route";
import { GET as webAuthCallback } from "../app/api/web-auth/callback/route";
import { GET as webAuthLogout } from "../app/api/web-auth/logout/route";

const SECRET = "web-oidc-test-secret-not-for-production";

async function withEnv(
  vars: Record<string, string | undefined>,
  fn: () => Promise<void>,
) {
  const prev = new Map<string, string | undefined>();
  for (const key of Object.keys(vars)) prev.set(key, process.env[key]);
  for (const [key, value] of Object.entries(vars)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  try {
    await fn();
  } finally {
    for (const [key, value] of prev) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
}

/** Extract the `name=value` pair from a Set-Cookie string for a Cookie header. */
function cookiePair(setCookie: string): string {
  return setCookie.split(";")[0];
}

test("PKCE S256 matches a known-answer vector (cross-checked against Node crypto)", async () => {
  // SHA-256("dBjftJeZ4CVP-mB92K27uhbUif_1e5YDLxfJwA") in base64url.
  const challenge = await deriveCodeChallenge(
    "dBjftJeZ4CVP-mB92K27uhbUif_1e5YDLxfJwA",
  );
  assert.equal(challenge, "UBcv_08LLsIGRxkzrbTWDMktmEleAsjSJ857OAe_f24");
});

test("PKCE generation produces unique, well-formed verifier/challenge pairs", async () => {
  const a = await createPkcePair();
  const b = await createPkcePair();
  for (const pair of [a, b]) {
    assert.match(pair.verifier, /^[A-Za-z0-9_-]{43}$/);
    assert.match(pair.challenge, /^[A-Za-z0-9_-]{43}$/);
    assert.equal(pair.codeVerifier, pair.verifier);
    assert.equal(pair.codeChallenge, pair.challenge);
    assert.equal(await deriveCodeChallenge(pair.verifier), pair.challenge);
  }
  assert.notEqual(a.verifier, b.verifier);
  assert.notEqual(a.challenge, b.challenge);
});

test("sanitizeNextPath allows same-site paths and blocks open redirects", () => {
  assert.equal(sanitizeNextPath("/docs/internal"), "/docs/internal");
  assert.equal(sanitizeNextPath("/admin"), "/admin");
  assert.equal(sanitizeNextPath("/admin/forms?tab=all#top"), "/admin/forms?tab=all#top");

  assert.equal(sanitizeNextPath("//evil.com"), "/admin");
  assert.equal(sanitizeNextPath("///evil.com"), "/admin");
  assert.equal(sanitizeNextPath("/\\evil.com"), "/admin");
  assert.equal(sanitizeNextPath("https://evil.com/phish"), "/admin");
  assert.equal(sanitizeNextPath("http://evil.com"), "/admin");
  assert.equal(sanitizeNextPath("evil.com"), "/admin");
  assert.equal(sanitizeNextPath("/%2f%2fevil.com"), "/admin");
  assert.equal(sanitizeNextPath("/%5cevil.com"), "/admin");
  assert.equal(sanitizeNextPath(" /admin"), "/admin");

  assert.equal(sanitizeNextPath(null), "/admin");
  assert.equal(sanitizeNextPath(undefined), "/admin");
  assert.equal(sanitizeNextPath(""), "/admin");
});

test("HMAC sign/verify round-trips and rejects tampered, expired, wrong-secret and missing-secret values", async () => {
  const now = 1_700_000_000_000;
  const payload = { state: "abc", next: "/admin", exp: Math.floor(now / 1000) + 300 };
  const signed = await signSignedPayload(payload, SECRET);
  assert.deepEqual(await verifySignedPayload(signed, SECRET, now), payload);

  // Tampered body.
  const [body, signature] = signed.split(".");
  const forgedBody = Buffer.from(
    JSON.stringify({ ...payload, next: "/evil" }),
  ).toString("base64url");
  assert.equal(
    await verifySignedPayload(`${forgedBody}.${signature}`, SECRET, now),
    null,
  );
  // Tampered signature.
  const flipped = `${body}.${signature[0] === "A" ? "B" : "A"}${signature.slice(1)}`;
  assert.equal(await verifySignedPayload(flipped, SECRET, now), null);
  // Garbage / missing value.
  assert.equal(await verifySignedPayload("not-a-cookie", SECRET, now), null);
  assert.equal(await verifySignedPayload(null, SECRET, now), null);
  assert.equal(await verifySignedPayload("", SECRET, now), null);
  // Wrong secret.
  assert.equal(await verifySignedPayload(signed, "another-secret", now), null);
  // Expired (verified after exp).
  assert.equal(
    await verifySignedPayload(signed, SECRET, now + 301_000),
    null,
  );
  // Missing secret fails closed for both verify and sign.
  await withEnv({ BETTER_AUTH_SECRET: undefined }, async () => {
    assert.equal(await verifySignedPayload(signed, undefined, now), null);
    assert.equal(await verifySignedPayload(signed, "", now), null);
    await assert.rejects(
      signSignedPayload(payload),
      /BETTER_AUTH_SECRET is not configured/,
    );
  });
});

test("cookie serialization uses __Host- on HTTPS, plain names on HTTP, and the required lifetimes/attributes", async () => {
  const stateCookie = await serializeOAuthStateCookie(
    {
      state: "s",
      verifier: "v",
      next: "/admin",
      exp: Math.floor(Date.now() / 1000) + 300,
    },
    { secure: true, secret: SECRET },
  );
  assert.ok(stateCookie.startsWith(`${OAUTH_STATE_COOKIE_HOST_NAME}=`));
  assert.match(stateCookie, /HttpOnly/);
  assert.match(stateCookie, /SameSite=Lax/);
  assert.match(stateCookie, /Path=\//);
  assert.match(stateCookie, /Max-Age=300/);
  assert.match(stateCookie, /Secure/);

  const payload = createAdminSessionPayload(
    {
      userId: "user-1",
      email: "operator@example.com",
      name: "Operator",
      capabilities: ["forms"],
    },
    Date.now(),
  );
  const secureSession = await serializeAdminSessionCookie(payload, {
    secure: true,
    secret: SECRET,
  });
  assert.ok(secureSession.startsWith(`${ADMIN_SESSION_COOKIE_HOST_NAME}=`));
  assert.match(secureSession, /Max-Age=28800/);
  assert.match(secureSession, /Secure/);

  const plainSession = await serializeAdminSessionCookie(payload, {
    secure: false,
    secret: SECRET,
  });
  assert.ok(plainSession.startsWith(`${ADMIN_SESSION_COOKIE_NAME}=`));
  assert.doesNotMatch(plainSession, /Secure/);
  assert.ok(OAUTH_STATE_COOKIE_NAME === "tampiloka_web_oauth");
});

test("authorize URL and redirect URI follow the Central Identity contract", () => {
  const url = new URL(
    buildAuthorizeUrl({
      identityOrigin: "https://auth.tampiloka.site/",
      redirectUri: "https://tampiloka.site/api/web-auth/callback",
      state: "state-1",
      codeChallenge: "challenge-1",
    }),
  );
  assert.equal(
    url.href.split("?")[0],
    "https://auth.tampiloka.site/api/auth/oauth2/authorize",
  );
  assert.equal(url.searchParams.get("response_type"), "code");
  assert.equal(url.searchParams.get("client_id"), "tampiloka-web");
  assert.equal(url.searchParams.get("code_challenge_method"), "S256");
  assert.equal(
    url.searchParams.get("scope"),
    "openid profile email offline_access tampiloka:workspaces",
  );
  assert.equal(url.searchParams.get("state"), "state-1");

  assert.equal(
    getRedirectUri(new Request("https://tampiloka.site/api/web-auth/start"), {
      NEXT_PUBLIC_SITE_URL: undefined,
      BETTER_AUTH_URL: undefined,
    }),
    "https://tampiloka.site/api/web-auth/callback",
  );
});

test("getAdminSession verifies the signed cookie in memory — no DB, no Better Auth env", async () => {
  const payload = createAdminSessionPayload(
    {
      userId: "cms-user-42",
      email: "operator@example.com",
      name: "Web Operator",
      capabilities: ["forms"],
    },
    Date.now(),
  );
  const secureCookie = cookiePair(
    await serializeAdminSessionCookie(payload, { secure: true, secret: SECRET }),
  );
  const plainCookie = cookiePair(
    await serializeAdminSessionCookie(payload, { secure: false, secret: SECRET }),
  );

  // Deliberately hostile environment: an unroutable DB URL and none of the
  // legacy Better Auth / allowlist configuration. If getAdminSession
  // touched Postgres or Better Auth, this would fail or hang.
  await withEnv(
    {
      BETTER_AUTH_SECRET: SECRET,
      CMS_DATABASE_URL: "postgres://invalid:invalid@127.0.0.1:1/nonexistent",
      BETTER_AUTH_URL: undefined,
      GOOGLE_CLIENT_ID: undefined,
      GOOGLE_CLIENT_SECRET: undefined,
      ADMIN_EMAIL_ALLOWLIST: undefined,
    },
    async () => {
      const expected = {
        user: {
          id: "cms-user-42",
          email: "operator@example.com",
          name: "Web Operator",
          emailVerified: true as const,
        },
        capabilities: ["forms"],
      };
      assert.deepEqual(
        await getAdminSession(new Headers({ cookie: secureCookie })),
        expected,
      );
      assert.deepEqual(
        await getAdminSession(new Headers({ cookie: plainCookie })),
        expected,
      );
      assert.deepEqual(
        await requireAdmin(new Headers({ cookie: secureCookie })),
        expected,
      );

      // No cookie / unrelated cookies.
      assert.equal(await getAdminSession(new Headers()), null);
      assert.equal(
        await getAdminSession(new Headers({ cookie: "NEXT_LOCALE=id" })),
        null,
      );

      // Tampered cookie (flip a character in the signature).
      const [name, value] = secureCookie.split("=");
      const dot = value.lastIndexOf(".");
      const tampered = `${value.slice(0, dot + 1)}${value[dot + 1] === "A" ? "B" : "A"}${value.slice(dot + 2)}`;
      assert.equal(
        await getAdminSession(new Headers({ cookie: `${name}=${tampered}` })),
        null,
      );
      await assert.rejects(
        requireAdmin(new Headers({ cookie: `${name}=${tampered}` })),
        /UNAUTHORIZED/,
      );

      // Expired session cookie.
      const expired = cookiePair(
        await serializeAdminSessionCookie(
          { ...payload, exp: Math.floor(Date.now() / 1000) - 10 },
          { secure: true, secret: SECRET },
        ),
      );
      assert.equal(await getAdminSession(new Headers({ cookie: expired })), null);
    },
  );

  // Missing secret fails closed even for an otherwise valid cookie.
  await withEnv({ BETTER_AUTH_SECRET: undefined }, async () => {
    assert.equal(
      await getAdminSession(new Headers({ cookie: secureCookie })),
      null,
    );
  });
});

function setCookies(response: Response): string[] {
  const headers = response.headers as Headers & {
    getSetCookie?: () => string[];
  };
  if (typeof headers.getSetCookie === "function") return headers.getSetCookie();
  const combined = response.headers.get("set-cookie");
  return combined ? [combined] : [];
}

function decodeSignedBody(value: string): Record<string, unknown> {
  return JSON.parse(
    Buffer.from(value.split(".")[0], "base64url").toString(),
  ) as Record<string, unknown>;
}

test("web-auth routes: start → callback (PKCE exchange + operator check) → logout", async () => {
  await withEnv(
    {
      BETTER_AUTH_SECRET: SECRET,
      NEXT_PUBLIC_SITE_URL: undefined,
      BETTER_AUTH_URL: undefined,
      IDENTITY_ORIGIN: undefined,
      NEXT_PUBLIC_IDENTITY_URL: undefined,
      // Docs-only mode: the shadow-user upsert must degrade to the
      // identity id instead of throwing.
      CMS_DATABASE_URL: undefined,
    },
    async () => {
      // --- start ---
      const startResponse = await webAuthStart(
        new Request("https://tampiloka.site/api/web-auth/start?next=/docs/internal"),
      );
      assert.equal(startResponse.status, 302);
      const authorize = new URL(startResponse.headers.get("location") ?? "");
      assert.equal(
        authorize.href.split("?")[0],
        "https://auth.tampiloka.site/api/auth/oauth2/authorize",
      );
      assert.equal(authorize.searchParams.get("client_id"), "tampiloka-web");
      assert.equal(authorize.searchParams.get("code_challenge_method"), "S256");
      assert.equal(
        authorize.searchParams.get("redirect_uri"),
        "https://tampiloka.site/api/web-auth/callback",
      );
      assert.equal(
        authorize.searchParams.get("resource"),
        "https://auth.tampiloka.site",
      );
      const state = authorize.searchParams.get("state");
      assert.ok(state);
      const stateSetCookie = setCookies(startResponse).find((c) =>
        c.startsWith(`${OAUTH_STATE_COOKIE_HOST_NAME}=`),
      );
      assert.ok(stateSetCookie, "expected __Host- state cookie on HTTPS");
      assert.match(stateSetCookie, /Max-Age=300/);
      const stateCookiePair = cookiePair(stateSetCookie);
      const statePayload = decodeSignedBody(
        stateCookiePair.slice(stateCookiePair.indexOf("=") + 1),
      );
      assert.equal(statePayload.next, "/docs/internal");

      // --- callback: mock Identity token + /v1/admin/me ---
      let tokenBody: URLSearchParams | null = null;
      const originalFetch = globalThis.fetch;
      globalThis.fetch = (async (input: unknown, init?: RequestInit) => {
        const url = String(input);
        if (url.endsWith("/api/auth/oauth2/token")) {
          tokenBody = new URLSearchParams(String(init?.body ?? ""));
          return Response.json({ access_token: "access-token-1" });
        }
        if (url.endsWith("/v1/admin/me")) {
          const headers = new Headers(init?.headers);
          assert.equal(
            headers.get("authorization"),
            "Bearer access-token-1",
          );
          return Response.json({
            user: {
              id: "identity-user-1",
              email: "operator@example.com",
              name: "Web Operator",
              emailVerified: true,
            },
            capabilities: ["forms"],
          });
        }
        throw new Error(`unexpected fetch: ${url}`);
      }) as typeof fetch;
      try {
        const callbackResponse = await webAuthCallback(
          new Request(
            `https://tampiloka.site/api/web-auth/callback?code=code-123&state=${encodeURIComponent(state)}`,
            { headers: { cookie: stateCookiePair } },
          ),
        );
        assert.equal(callbackResponse.status, 302);
        assert.equal(
          callbackResponse.headers.get("location"),
          "https://tampiloka.site/docs/internal",
        );
        const capturedTokenBody = tokenBody as unknown as URLSearchParams;
        assert.ok(capturedTokenBody);
        assert.equal(capturedTokenBody.get("grant_type"), "authorization_code");
        assert.equal(capturedTokenBody.get("client_id"), "tampiloka-web");
        assert.equal(capturedTokenBody.get("code"), "code-123");
        assert.equal(
          capturedTokenBody.get("redirect_uri"),
          "https://tampiloka.site/api/web-auth/callback",
        );
        assert.equal(
          capturedTokenBody.get("code_verifier"),
          statePayload.verifier,
        );
        assert.equal(
          capturedTokenBody.get("resource"),
          "https://auth.tampiloka.site",
        );

        const callbackCookies = setCookies(callbackResponse);
        // State cookie cleared (single-use), session cookie set.
        assert.ok(
          callbackCookies.some(
            (c) =>
              c.startsWith(`${OAUTH_STATE_COOKIE_HOST_NAME}=;`) &&
              c.includes("Max-Age=0"),
          ),
        );
        const sessionSetCookie = callbackCookies.find(
          (c) =>
            c.startsWith(`${ADMIN_SESSION_COOKIE_HOST_NAME}=`) &&
            c.includes("Max-Age=28800"),
        );
        assert.ok(sessionSetCookie, "expected __Host- session cookie");
        const sessionPair = cookiePair(sessionSetCookie);
        const sessionPayload = decodeSignedBody(
          sessionPair.slice(sessionPair.indexOf("=") + 1),
        );
        assert.equal(sessionPayload.userId, "identity-user-1");
        assert.equal(sessionPayload.email, "operator@example.com");
        assert.deepEqual(sessionPayload.capabilities, ["forms"]);

        // And the minted cookie is accepted by getAdminSession.
        assert.deepEqual(
          await getAdminSession(new Headers({ cookie: sessionPair })),
          {
            user: {
              id: "identity-user-1",
              email: "operator@example.com",
              name: "Web Operator",
              emailVerified: true,
            },
            capabilities: ["forms"],
          },
        );

        // --- callback with a mismatched state fails closed ---
        const badStateResponse = await webAuthCallback(
          new Request(
            "https://tampiloka.site/api/web-auth/callback?code=code-123&state=wrong-state",
            { headers: { cookie: stateCookiePair } },
          ),
        );
        assert.equal(
          badStateResponse.headers.get("location"),
          "https://tampiloka.site/admin/login?error=auth_failed",
        );
        assert.ok(
          !setCookies(badStateResponse).some((c) =>
            c.startsWith(ADMIN_SESSION_COOKIE_HOST_NAME),
          ),
        );
      } finally {
        globalThis.fetch = originalFetch;
      }

      // --- logout clears both session cookie variants ---
      const logoutResponse = await webAuthLogout(
        new Request("https://tampiloka.site/api/web-auth/logout"),
      );
      assert.equal(logoutResponse.status, 302);
      assert.equal(
        logoutResponse.headers.get("location"),
        "https://tampiloka.site/admin/login",
      );
      const logoutCookies = setCookies(logoutResponse);
      assert.ok(
        logoutCookies.some(
          (c) =>
            c.startsWith(`${ADMIN_SESSION_COOKIE_HOST_NAME}=;`) &&
            c.includes("Max-Age=0") &&
            c.includes("Secure"),
        ),
      );
      assert.ok(
        logoutCookies.some(
          (c) =>
            c.startsWith(`${ADMIN_SESSION_COOKIE_NAME}=;`) &&
            c.includes("Max-Age=0"),
        ),
      );

      // --- callback: non-operator (403 from /v1/admin/me) → forbidden ---
      globalThis.fetch = (async (input: unknown) => {
        const url = String(input);
        if (url.endsWith("/api/auth/oauth2/token")) {
          return Response.json({ access_token: "access-token-plain" });
        }
        return Response.json({ error: "FORBIDDEN" }, { status: 403 });
      }) as typeof fetch;
      try {
        const forbiddenResponse = await webAuthCallback(
          new Request(
            `https://tampiloka.site/api/web-auth/callback?code=code-123&state=${encodeURIComponent(state)}`,
            { headers: { cookie: stateCookiePair } },
          ),
        );
        assert.equal(
          forbiddenResponse.headers.get("location"),
          "https://tampiloka.site/admin/login?error=forbidden",
        );
      } finally {
        globalThis.fetch = originalFetch;
      }
    },
  );
});
