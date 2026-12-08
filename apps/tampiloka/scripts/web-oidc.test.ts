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
  readAdminSessionFromHeaders,
  readOAuthStateFromHeaders,
  sanitizeNextPath,
  timingSafeStringEqual,
  serializeAdminSessionCookie,
  serializeOAuthStateCookie,
  signSignedPayload,
  verifySignedPayload,
} from "../lib/auth/web-oidc";
import { getAdminSession, requireAdmin } from "../lib/auth/index";
import { GET as webAuthStart } from "../app/api/web-auth/start/route";
import { GET as webAuthCallback } from "../app/api/web-auth/callback/route";
import {
  GET as webAuthLogout,
  POST as webAuthLogoutPost,
} from "../app/api/web-auth/logout/route";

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
  // Wrong secret (at least 32 chars, so length alone is not the cause).
  assert.equal(
    await verifySignedPayload(signed, "another-secret-at-least-32-characters", now),
    null,
  );
  assert.equal(await verifySignedPayload(signed, "another-secret", now), null);
  // Secrets shorter than 32 characters fail closed for sign and verify.
  assert.equal(await verifySignedPayload(signed, "short-secret", now), null);
  assert.equal(
    await verifySignedPayload(signed, "0123456789abcdef0123456789abcde", now),
    null,
  );
  await assert.rejects(
    signSignedPayload(payload, "short-secret"),
    /BETTER_AUTH_SECRET is not configured/,
  );
  // Exactly 32 characters is accepted.
  const exactly32 = "0123456789abcdef0123456789abcdef";
  const signed32 = await signSignedPayload(payload, exactly32);
  assert.deepEqual(await verifySignedPayload(signed32, exactly32, now), payload);
  // Constant-time string comparison helper.
  assert.equal(timingSafeStringEqual("state-123", "state-123"), true);
  assert.equal(timingSafeStringEqual("state-123", "state-124"), false);
  assert.equal(timingSafeStringEqual("state-123", "state-12"), false);
  assert.equal(timingSafeStringEqual("", ""), true);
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
    "openid profile email tampiloka:workspaces",
  );
  assert.ok(
    !(url.searchParams.get("scope") ?? "").split(" ").includes("offline_access"),
    "offline_access must not be requested (refresh token is not stored)",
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
      // HTTPS public origin: only `__Host-` cookies may be accepted.
      NEXT_PUBLIC_SITE_URL: "https://tampiloka.site",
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
      // Plain (non-`__Host-`) cookie is rejected on an HTTPS public origin,
      // even though its HMAC signature is otherwise valid.
      assert.equal(
        await getAdminSession(new Headers({ cookie: plainCookie })),
        null,
      );
      await assert.rejects(
        requireAdmin(new Headers({ cookie: plainCookie })),
        /UNAUTHORIZED/,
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

test("plain cookies are only accepted on HTTP loopback dev origins, never on HTTPS", async () => {
  const sessionPayload = createAdminSessionPayload(
    {
      userId: "cms-user-42",
      email: "operator@example.com",
      name: "Web Operator",
      capabilities: ["forms"],
    },
    Date.now(),
  );
  const secureSessionPair = cookiePair(
    await serializeAdminSessionCookie(sessionPayload, { secure: true, secret: SECRET }),
  );
  const plainSessionPair = cookiePair(
    await serializeAdminSessionCookie(sessionPayload, { secure: false, secret: SECRET }),
  );
  const stateBody = {
    state: "state-1",
    verifier: "verifier-1",
    next: "/admin",
    exp: Math.floor(Date.now() / 1000) + 300,
  };
  const secureStatePair = cookiePair(
    await serializeOAuthStateCookie(stateBody, { secure: true, secret: SECRET }),
  );
  const plainStatePair = cookiePair(
    await serializeOAuthStateCookie(stateBody, { secure: false, secret: SECRET }),
  );

  // HTTPS public origin (via env): `__Host-` only, for both cookies.
  await withEnv(
    { BETTER_AUTH_SECRET: SECRET, NEXT_PUBLIC_SITE_URL: "https://tampiloka.site" },
    async () => {
      assert.equal(await getAdminSession(new Headers({ cookie: plainSessionPair })), null);
      assert.ok(await getAdminSession(new Headers({ cookie: secureSessionPair })));
      assert.equal(
        await readAdminSessionFromHeaders(
          new Request("https://tampiloka.site/admin", {
            headers: { cookie: plainSessionPair },
          }),
        ),
        null,
      );
      assert.ok(
        await readAdminSessionFromHeaders(
          new Request("https://tampiloka.site/admin", {
            headers: { cookie: secureSessionPair },
          }),
        ),
      );
      assert.equal(
        await readOAuthStateFromHeaders(new Headers({ cookie: plainStatePair })),
        null,
      );
      assert.ok(
        await readOAuthStateFromHeaders(new Headers({ cookie: secureStatePair })),
      );
    },
  );

  // HTTP loopback dev origin: plain cookies accepted again.
  await withEnv(
    { BETTER_AUTH_SECRET: SECRET, NEXT_PUBLIC_SITE_URL: "http://localhost:3000" },
    async () => {
      assert.ok(await getAdminSession(new Headers({ cookie: plainSessionPair })));
      assert.ok(
        await readAdminSessionFromHeaders(
          new Request("http://localhost:3000/admin", {
            headers: { cookie: plainSessionPair },
          }),
        ),
      );
    },
  );

  // No configured public origin: policy follows the request origin.
  await withEnv(
    {
      BETTER_AUTH_SECRET: SECRET,
      NEXT_PUBLIC_SITE_URL: undefined,
      BETTER_AUTH_URL: undefined,
    },
    async () => {
      assert.equal(
        await readAdminSessionFromHeaders(
          new Request("https://tampiloka.site/admin", {
            headers: { cookie: plainSessionPair },
          }),
        ),
        null,
      );
      assert.ok(
        await readAdminSessionFromHeaders(
          new Request("http://127.0.0.1:3000/admin", {
            headers: { cookie: plainSessionPair },
          }),
        ),
      );
      // Plain HTTP on a non-loopback host is not a dev origin: fail closed.
      assert.equal(
        await readAdminSessionFromHeaders(
          new Request("http://example.com/admin", {
            headers: { cookie: plainSessionPair },
          }),
        ),
        null,
      );
    },
  );
});

async function runCallbackWithOperator(
  meBody: unknown,
  env: Record<string, string | undefined>,
): Promise<Response> {
  let callbackResponse: Response | undefined;
  await withEnv(env, async () => {
    const startResponse = await webAuthStart(
      new Request("https://tampiloka.site/api/web-auth/start?next=/admin"),
    );
    const stateSetCookie = setCookies(startResponse).find((c) =>
      c.startsWith(`${OAUTH_STATE_COOKIE_HOST_NAME}=`),
    );
    assert.ok(stateSetCookie, "expected __Host- state cookie from start");
    const stateCookiePair = cookiePair(stateSetCookie);
    const statePayload = decodeSignedBody(
      stateCookiePair.slice(stateCookiePair.indexOf("=") + 1),
    );
    const state = String(statePayload.state);

    const originalFetch = globalThis.fetch;
    globalThis.fetch = (async (input: unknown) => {
      const url = String(input);
      if (url.endsWith("/api/auth/oauth2/token")) {
        return Response.json({ access_token: "access-token-1" });
      }
      if (url.endsWith("/v1/admin/me")) {
        return Response.json(meBody);
      }
      throw new Error(`unexpected fetch: ${url}`);
    }) as typeof fetch;
    try {
      callbackResponse = await webAuthCallback(
        new Request(
          `https://tampiloka.site/api/web-auth/callback?code=code-123&state=${encodeURIComponent(state)}`,
          { headers: { cookie: stateCookiePair } },
        ),
      );
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
  assert.ok(callbackResponse);
  return callbackResponse;
}

function mintedSessionPayload(response: Response): Record<string, unknown> | null {
  const sessionCookie = setCookies(response).find(
    (c) =>
      c.startsWith(`${ADMIN_SESSION_COOKIE_HOST_NAME}=`) &&
      c.includes("Max-Age=28800"),
  );
  if (!sessionCookie) return null;
  const pair = cookiePair(sessionCookie);
  return decodeSignedBody(pair.slice(pair.indexOf("=") + 1));
}

test("callback rejects unverified / capability-less operators and normalizes email", async () => {
  const baseEnv = {
    BETTER_AUTH_SECRET: SECRET,
    NEXT_PUBLIC_SITE_URL: undefined,
    BETTER_AUTH_URL: undefined,
    IDENTITY_ORIGIN: undefined,
    NEXT_PUBLIC_IDENTITY_URL: undefined,
    CMS_DATABASE_URL: undefined,
  };
  const operator = (overrides: Record<string, unknown> = {}) => ({
    user: {
      id: "identity-user-1",
      email: "operator@example.com",
      name: "Web Operator",
      emailVerified: true,
      ...(overrides.user as Record<string, unknown> | undefined),
    },
    capabilities: ["forms"],
    ...Object.fromEntries(
      Object.entries(overrides).filter(([key]) => key !== "user"),
    ),
  });

  // emailVerified must be exactly `true`.
  for (const meBody of [
    operator({ user: { emailVerified: false } }),
    operator({ user: { emailVerified: undefined } }),
    operator({ user: { emailVerified: "true" } }),
  ]) {
    const response = await runCallbackWithOperator(meBody, baseEnv);
    assert.equal(
      response.headers.get("location"),
      "https://tampiloka.site/admin/login?error=auth_failed",
    );
    assert.equal(mintedSessionPayload(response), null);
  }

  // capabilities must be a non-empty array of non-empty strings.
  for (const meBody of [
    operator({ capabilities: [] }),
    operator({ capabilities: [""] }),
    operator({ capabilities: ["   "] }),
    operator({ capabilities: "forms" }),
    operator({ capabilities: undefined }),
  ]) {
    const response = await runCallbackWithOperator(meBody, baseEnv);
    assert.equal(
      response.headers.get("location"),
      "https://tampiloka.site/admin/login?error=auth_failed",
    );
    assert.equal(mintedSessionPayload(response), null);
  }

  // Valid operator with messy-cased email: stored/cookied email is normalized.
  const okResponse = await runCallbackWithOperator(
    operator({ user: { email: "  Operator@Example.COM " } }),
    baseEnv,
  );
  assert.equal(okResponse.headers.get("location"), "https://tampiloka.site/admin");
  const payload = mintedSessionPayload(okResponse);
  assert.ok(payload);
  assert.equal(payload.userId, "identity-user-1");
  assert.equal(payload.email, "operator@example.com");
  assert.deepEqual(payload.capabilities, ["forms"]);

  // With CMS_DATABASE_URL configured, a shadow user that cannot be ensured
  // (here: DB unreachable) must fail closed — no session may be minted for
  // the bare identity id.
  const dbFailedResponse = await runCallbackWithOperator(operator(), {
    ...baseEnv,
    CMS_DATABASE_URL: "postgres://invalid:invalid@127.0.0.1:1/nonexistent",
  });
  assert.equal(
    dbFailedResponse.headers.get("location"),
    "https://tampiloka.site/admin/login?error=auth_failed",
  );
  assert.equal(mintedSessionPayload(dbFailedResponse), null);
});

test("web-auth routes never mutate Response.redirect() headers (Cloudflare workerd regression)", async () => {
  const originalRedirect = Response.redirect;
  let redirectCalls = 0;

  Response.redirect = ((url: string | URL, status = 302) => {
    redirectCalls += 1;
    const response = originalRedirect.call(Response, url, status);
    const immutableHeaders = new Proxy(response.headers, {
      get(target, prop, receiver) {
        if (prop === "set" || prop === "append" || prop === "delete") {
          return () => {
            throw new TypeError("Can't modify immutable headers");
          };
        }
        const value = Reflect.get(target, prop, receiver);
        return typeof value === "function" ? value.bind(target) : value;
      },
    });
    Object.defineProperty(response, "headers", { value: immutableHeaders });
    return response;
  }) as typeof Response.redirect;

  try {
    await withEnv(
      {
        BETTER_AUTH_SECRET: SECRET,
        NEXT_PUBLIC_SITE_URL: undefined,
        BETTER_AUTH_URL: undefined,
        IDENTITY_ORIGIN: undefined,
        NEXT_PUBLIC_IDENTITY_URL: undefined,
        CMS_DATABASE_URL: undefined,
      },
      async () => {
        // 1. GET /api/web-auth/start (success)
        const startRes = await webAuthStart(
          new Request("https://tampiloka.site/api/web-auth/start?next=/admin"),
        );
        assert.equal(startRes.status, 302);
        assert.equal(startRes.headers.get("cache-control"), "no-store");
        const authorizeLocation = startRes.headers.get("location") ?? "";
        assert.ok(
          authorizeLocation.startsWith(
            "https://auth.tampiloka.site/api/auth/oauth2/authorize?",
          ),
          `unexpected authorize location: ${authorizeLocation}`,
        );
        const startCookies = setCookies(startRes);
        const stateSetCookie = startCookies.find((c) =>
          c.startsWith(`${OAUTH_STATE_COOKIE_HOST_NAME}=`),
        );
        assert.ok(stateSetCookie, "expected state Set-Cookie on /start");

        // 2. GET /api/web-auth/callback (error path without code/state)
        const callbackErrRes = await webAuthCallback(
          new Request("https://tampiloka.site/api/web-auth/callback"),
        );
        assert.equal(callbackErrRes.status, 302);
        assert.equal(callbackErrRes.headers.get("cache-control"), "no-store");
        assert.equal(
          callbackErrRes.headers.get("location"),
          "https://tampiloka.site/admin/login?error=auth_failed",
        );
        assert.ok(
          setCookies(callbackErrRes).some((c) =>
            c.startsWith(`${OAUTH_STATE_COOKIE_HOST_NAME}=;`),
          ),
        );

        // 3. GET /api/web-auth/callback (success path)
        const stateCookiePair = cookiePair(stateSetCookie);
        const statePayload = decodeSignedBody(
          stateCookiePair.slice(stateCookiePair.indexOf("=") + 1),
        );
        const state = String(statePayload.state);
        const originalFetch = globalThis.fetch;
        globalThis.fetch = (async (input: unknown) => {
          const url = String(input);
          if (url.endsWith("/api/auth/oauth2/token")) {
            return Response.json({ access_token: "access-token-workerd" });
          }
          if (url.endsWith("/v1/admin/me")) {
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
          const callbackOkRes = await webAuthCallback(
            new Request(
              `https://tampiloka.site/api/web-auth/callback?code=code-123&state=${encodeURIComponent(state)}`,
              { headers: { cookie: stateCookiePair } },
            ),
          );
          assert.equal(callbackOkRes.status, 302);
          assert.equal(callbackOkRes.headers.get("cache-control"), "no-store");
          assert.equal(
            callbackOkRes.headers.get("location"),
            "https://tampiloka.site/admin",
          );
          assert.ok(
            setCookies(callbackOkRes).some(
              (c) =>
                c.startsWith(`${ADMIN_SESSION_COOKIE_HOST_NAME}=`) &&
                c.includes("Max-Age=28800"),
            ),
          );
        } finally {
          globalThis.fetch = originalFetch;
        }

        // 4. GET & POST /api/web-auth/logout
        for (const [method, handler] of [
          ["GET", webAuthLogout],
          ["POST", webAuthLogoutPost],
        ] as const) {
          const logoutRes = await handler(
            new Request("https://tampiloka.site/api/web-auth/logout", { method }),
          );
          assert.equal(logoutRes.status, 302);
          assert.equal(logoutRes.headers.get("cache-control"), "no-store");
          assert.equal(
            logoutRes.headers.get("location"),
            "https://tampiloka.site/admin/login",
          );
          const logoutCookies = setCookies(logoutRes);
          assert.ok(
            logoutCookies.some(
              (c) =>
                c.startsWith(`${ADMIN_SESSION_COOKIE_HOST_NAME}=;`) &&
                c.includes("Max-Age=0"),
            ),
          );
          assert.ok(
            logoutCookies.some(
              (c) =>
                c.startsWith(`${ADMIN_SESSION_COOKIE_NAME}=;`) &&
                c.includes("Max-Age=0"),
            ),
          );
        }
      },
    );

    // 5. GET /api/web-auth/start (fail-closed error path when secret is missing)
    await withEnv({ BETTER_AUTH_SECRET: undefined }, async () => {
      const failRes = await webAuthStart(
        new Request("https://tampiloka.site/api/web-auth/start"),
      );
      assert.equal(failRes.status, 302);
      assert.equal(failRes.headers.get("cache-control"), "no-store");
      assert.equal(
        failRes.headers.get("location"),
        "https://tampiloka.site/admin/login?error=auth_failed",
      );
    });

    assert.equal(
      redirectCalls,
      0,
      "web-auth routes must construct new Response(null, { status: 302, headers }) instead of calling Response.redirect()",
    );
  } finally {
    Response.redirect = originalRedirect;
  }
});
