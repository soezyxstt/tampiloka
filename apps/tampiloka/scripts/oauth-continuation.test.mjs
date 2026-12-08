import assert from "node:assert/strict";
import test from "node:test";
import {
  getAuthorizationResult,
  getOAuthContinuation,
  getSignInOrigin,
  getSignInRestartUrl,
} from "../app/auth/sign-in/oauth-continuation.ts";

const origin = "https://app.tampiloka.site";
const callback = origin + "/auth/callback";
const webProdCallback = "https://tampiloka.site/api/web-auth/callback";
const webStagingCallback = "https://staging.tampiloka.site/api/web-auth/callback";

// Query shape sent by Central Identity (`auth.tampiloka.site`) when it
// redirects an unauthenticated authorize request to the sign-in page.
// `sig`/`state` are fixtures only — never real values.
function liveShapedQuery(overrides = {}) {
  const query = {
    ba_iat: "1700000000000",
    ba_param: [
      "ba_iat",
      "ba_param",
      "client_id",
      "code_challenge",
      "code_challenge_method",
      "exp",
      "redirect_uri",
      "resource",
      "response_type",
      "scope",
      "state",
    ],
    client_id: "tampiloka-web",
    code_challenge: "fixture-code-challenge",
    code_challenge_method: "S256",
    exp: "1700000600",
    redirect_uri: webProdCallback,
    resource: "https://auth.tampiloka.site",
    response_type: "code",
    scope: "openid profile email tampiloka:workspaces",
    sig: "fixture-signature",
    state: "fixture-state",
  };
  return { ...query, ...overrides };
}

test("returns a failed native sign-in to the installed application", () => {
  const start = origin + "/auth/start";
  assert.equal(getSignInRestartUrl("tampiloka://auth/callback", start), "tampiloka://auth/start");
  assert.equal(getSignInRestartUrl(callback, start), start);
});

test("requires an explicitly configured safe Identity or portal origin", () => {
  assert.equal(getSignInOrigin(undefined), null);
  assert.equal(getSignInOrigin(" "), null);
  assert.equal(getSignInOrigin("http://app.tampiloka.site"), null);
  assert.equal(getSignInOrigin(origin + "/auth/start"), null);
  assert.equal(getSignInOrigin(origin + "/"), origin);
  assert.equal(getSignInOrigin("http://127.0.0.1:5175"), "http://127.0.0.1:5175");
});
test("forwards the signed OAuth parameter set and pins the callback destination", () => {
  const query = {
    sig: "fixture-signature",
    state: "fixture-state",
    client_id: "tampiloka-app",
    redirect_uri: callback,
    response_type: "code",
    scope: "openid offline_access",
    ba_param: ["state", "client_id", "redirect_uri", "response_type", "scope", "ba_param"],
    error: "unsigned-provider-error",
  };
  const continuation = getOAuthContinuation(query, origin);
  assert.equal(continuation.redirectUri, callback);
  const signed = new URLSearchParams(continuation.signedQuery);
  assert.deepEqual(signed.getAll("ba_param"), query.ba_param);
  assert.equal(signed.get("scope"), query.scope);
  assert.equal(signed.get("sig"), query.sig);
  assert.equal(signed.has("error"), false);
  assert.equal(getOAuthContinuation({ ...query, redirect_uri: "https://other.test/auth/callback" }, origin), null);
  assert.equal(
    getOAuthContinuation({ ...query, client_id: "tampiloka-app-native", redirect_uri: "tampiloka://auth/callback" }, origin).redirectUri,
    "tampiloka://auth/callback",
  );
  // The native callback is registered to the native client only.
  assert.equal(getOAuthContinuation({ ...query, redirect_uri: "tampiloka://auth/callback" }, origin), null);
});

test("accepts only the authorization result for the preserved state and callback URI", () => {
  const result = callback + "?code=fixture-code&state=fixture-state";
  assert.equal(getAuthorizationResult(result, callback, "fixture-state"), result);
  assert.equal(getAuthorizationResult(result, callback, "different-state"), null);
  assert.equal(getAuthorizationResult(result.replace("/callback", "/other"), callback, "fixture-state"), null);
  assert.equal(getAuthorizationResult(callback + "?state=fixture-state", callback, "fixture-state"), null);
  assert.equal(getAuthorizationResult("invalid", callback, "fixture-state"), null);
});

test("accepts the live tampiloka-web query (prod callback, with resource)", () => {
  const query = liveShapedQuery({ error: "unsigned-provider-error" });
  const continuation = getOAuthContinuation(query, origin);
  assert.ok(continuation, "tampiloka-web prod continuation must validate");
  assert.equal(continuation.redirectUri, webProdCallback);
  assert.equal(continuation.state, "fixture-state");
  assert.equal(continuation.clientId, "tampiloka-web");
  const signed = new URLSearchParams(continuation.signedQuery);
  // `resource` is part of the signed set and must be forwarded verbatim so
  // Identity can re-verify the signature over the original parameters.
  assert.equal(signed.get("resource"), "https://auth.tampiloka.site");
  assert.equal(signed.get("client_id"), "tampiloka-web");
  assert.equal(signed.get("redirect_uri"), webProdCallback);
  assert.equal(signed.get("sig"), "fixture-signature");
  assert.deepEqual(signed.getAll("ba_param"), query.ba_param);
  assert.equal(signed.has("error"), false);
});

test("accepts the tampiloka-web query without resource", () => {
  const query = liveShapedQuery({
    resource: undefined,
    ba_param: [
      "ba_iat",
      "ba_param",
      "client_id",
      "code_challenge",
      "code_challenge_method",
      "exp",
      "redirect_uri",
      "response_type",
      "scope",
      "state",
    ],
  });
  delete query.resource;
  const continuation = getOAuthContinuation(query, origin);
  assert.ok(continuation, "tampiloka-web continuation without resource must validate");
  assert.equal(continuation.redirectUri, webProdCallback);
});

test("accepts tampiloka-web staging and dev loopback callbacks", () => {
  for (const redirectUri of [
    webStagingCallback,
    "http://127.0.0.1:3000/api/web-auth/callback",
    "http://localhost:3000/api/web-auth/callback",
  ]) {
    const continuation = getOAuthContinuation(liveShapedQuery({ redirect_uri: redirectUri }), origin);
    assert.equal(continuation?.redirectUri, redirectUri, redirectUri);
  }
  // The web pairing does not depend on the portal origin being configured.
  assert.equal(
    getOAuthContinuation(liveShapedQuery(), null)?.redirectUri,
    webProdCallback,
  );
});

test("rejects client/redirect pairings outside the explicit allowlist", () => {
  const cases = [
    // Right client, wrong registered callback for that client.
    liveShapedQuery({ redirect_uri: callback }),
    liveShapedQuery({ client_id: "tampiloka-app", redirect_uri: webProdCallback }),
    liveShapedQuery({ client_id: "tampiloka-app-native", redirect_uri: webProdCallback }),
    liveShapedQuery({ client_id: "tampiloka-app", redirect_uri: "tampiloka://auth/callback" }),
    // Unknown client.
    liveShapedQuery({ client_id: "tampiloka-unknown" }),
    liveShapedQuery({ client_id: "evil-client" }),
    // Missing client entirely.
    (() => { const q = liveShapedQuery(); delete q.client_id; return q; })(),
    // Look-alike hosts / paths / schemes for the web callback.
    liveShapedQuery({ redirect_uri: "https://evil.com/api/web-auth/callback" }),
    liveShapedQuery({ redirect_uri: "https://tampiloka.site.evil.com/api/web-auth/callback" }),
    liveShapedQuery({ redirect_uri: "https://tampiloka.site/api/web-auth/callback.evil" }),
    liveShapedQuery({ redirect_uri: "https://tampiloka.site/api/web-auth/callback/" }),
    liveShapedQuery({ redirect_uri: "http://tampiloka.site/api/web-auth/callback" }),
    liveShapedQuery({ redirect_uri: "https://user@tampiloka.site/api/web-auth/callback" }),
    liveShapedQuery({ redirect_uri: "javascript:alert(1)" }),
    liveShapedQuery({ redirect_uri: "//evil.com/api/web-auth/callback" }),
    liveShapedQuery({ redirect_uri: "https://app.tampiloka.site/api/web-auth/callback" }),
    // Duplicate (array) values are never a single signed value.
    liveShapedQuery({ redirect_uri: [webProdCallback, webProdCallback] }),
    liveShapedQuery({ client_id: ["tampiloka-web", "tampiloka-web"] }),
  ];
  for (const query of cases) {
    assert.equal(getOAuthContinuation(query, origin), null, JSON.stringify(query.redirect_uri ?? query.client_id));
  }
});

test("rejects continuations whose pairing fields are not in the signed set", () => {
  // Unsigned smuggled client_id: `client_id` absent from `ba_param`.
  const unsignedClient = liveShapedQuery({
    ba_param: liveShapedQuery().ba_param.filter((name) => name !== "client_id"),
  });
  assert.equal(getOAuthContinuation(unsignedClient, origin), null);
  // Unsigned smuggled redirect_uri: `redirect_uri` absent from `ba_param`.
  const unsignedRedirect = liveShapedQuery({
    ba_param: liveShapedQuery().ba_param.filter((name) => name !== "redirect_uri"),
  });
  assert.equal(getOAuthContinuation(unsignedRedirect, origin), null);
  // No signed parameter names at all.
  const noBaParam = liveShapedQuery({ ba_param: undefined });
  delete noBaParam.ba_param;
  assert.equal(getOAuthContinuation(noBaParam, origin), null);
});

test("authorization result for tampiloka-web only accepts the exact web callback", () => {
  const result = `${webProdCallback}?code=fixture-code&state=fixture-state`;
  assert.equal(getAuthorizationResult(result, webProdCallback, "fixture-state"), result);
  assert.equal(
    getAuthorizationResult(`${webProdCallback}?error=access_denied&state=fixture-state`, webProdCallback, "fixture-state"),
    `${webProdCallback}?error=access_denied&state=fixture-state`,
  );
  const rejected = [
    `https://evil.com/api/web-auth/callback?code=fixture-code&state=fixture-state`,
    `https://tampiloka.site.evil.com/api/web-auth/callback?code=fixture-code&state=fixture-state`,
    `http://tampiloka.site/api/web-auth/callback?code=fixture-code&state=fixture-state`,
    `https://tampiloka.site:8443/api/web-auth/callback?code=fixture-code&state=fixture-state`,
    `https://tampiloka.site/api/web-auth/other?code=fixture-code&state=fixture-state`,
    `https://user@tampiloka.site/api/web-auth/callback?code=fixture-code&state=fixture-state`,
    `${webProdCallback}?code=fixture-code&state=fixture-state#fragment`,
    `${webProdCallback}?code=fixture-code&state=other-state`,
    `${webProdCallback}?state=fixture-state`,
    `javascript:alert(1)?code=fixture-code&state=fixture-state`,
    `//evil.com/api/web-auth/callback?code=fixture-code&state=fixture-state`,
    `data:text/html,<script>alert(1)</script>`,
  ];
  for (const candidate of rejected) {
    assert.equal(getAuthorizationResult(candidate, webProdCallback, "fixture-state"), null, candidate);
  }
  // Empty expected state / redirect never validates (fail closed).
  assert.equal(getAuthorizationResult(result, webProdCallback, ""), null);
  assert.equal(getAuthorizationResult(result, "", "fixture-state"), null);
  assert.equal(getAuthorizationResult(result, "javascript:alert(1)", "fixture-state"), null);
});

test("restart URL follows the allowlisted flow and never an attacker origin", () => {
  const start = origin + "/auth/start";
  assert.equal(getSignInRestartUrl(webProdCallback, start), "https://tampiloka.site/api/web-auth/start");
  assert.equal(getSignInRestartUrl(webStagingCallback, start), "https://staging.tampiloka.site/api/web-auth/start");
  assert.equal(
    getSignInRestartUrl("http://127.0.0.1:3000/api/web-auth/callback", start),
    "http://127.0.0.1:3000/api/web-auth/start",
  );
  assert.equal(getSignInRestartUrl(webProdCallback, null), "https://tampiloka.site/api/web-auth/start");
  // Anything not exactly allowlisted falls back to the portal start (or null).
  assert.equal(getSignInRestartUrl("https://evil.com/api/web-auth/callback", start), start);
  assert.equal(getSignInRestartUrl("//evil.com/api/web-auth/callback", start), start);
  assert.equal(getSignInRestartUrl("javascript:alert(1)", start), start);
  assert.equal(getSignInRestartUrl("https://evil.com/api/web-auth/callback", null), null);
  assert.equal(getSignInRestartUrl(undefined, start), start);
});
