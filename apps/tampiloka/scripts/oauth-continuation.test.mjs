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
    redirect_uri: callback,
    response_type: "code",
    scope: "openid offline_access",
    ba_param: ["state", "redirect_uri", "response_type", "scope", "ba_param"],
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
  assert.equal(getOAuthContinuation({ ...query, redirect_uri: "tampiloka://auth/callback" }, origin).redirectUri, "tampiloka://auth/callback");
});

test("accepts only the authorization result for the preserved state and callback URI", () => {
  const result = callback + "?code=fixture-code&state=fixture-state";
  assert.equal(getAuthorizationResult(result, callback, "fixture-state"), result);
  assert.equal(getAuthorizationResult(result, callback, "different-state"), null);
  assert.equal(getAuthorizationResult(result.replace("/callback", "/other"), callback, "fixture-state"), null);
  assert.equal(getAuthorizationResult(callback + "?state=fixture-state", callback, "fixture-state"), null);
  assert.equal(getAuthorizationResult("invalid", callback, "fixture-state"), null);
});
