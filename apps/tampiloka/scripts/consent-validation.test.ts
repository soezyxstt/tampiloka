import assert from "node:assert/strict";
import { test } from "node:test";
import { getConsentResult } from "../app/auth/consent/consent-validation";

const redirectUri = "https://app.tampiloka.site/auth/callback";
const state = "fixture-state";

test("accepts a valid consent redirect carrying code + state", () => {
  const destination = `${redirectUri}?code=fixture-code&state=${state}`;
  assert.equal(getConsentResult(destination, redirectUri, state), destination);
});

test("accepts a valid consent redirect carrying error + state", () => {
  const destination = `${redirectUri}?error=access_denied&state=${state}`;
  assert.equal(getConsentResult(destination, redirectUri, state), destination);
});

test("accepts the pinned native callback (mirrors getOAuthContinuation)", () => {
  const native = "tampiloka://auth/callback";
  const destination = `${native}?code=fixture-code&state=${state}`;
  assert.equal(getConsentResult(destination, native, state), destination);
});

test("fails closed when redirect_uri is empty or absent", () => {
  const destination = `${redirectUri}?code=fixture-code&state=${state}`;
  assert.equal(getConsentResult(destination, "", state), null);
  assert.equal(getConsentResult(destination, "   ", state), null);
  assert.equal(getConsentResult(destination, null, state), null);
  assert.equal(getConsentResult(destination, undefined, state), null);
});

test("fails closed when state is empty or mismatched", () => {
  const destination = `${redirectUri}?code=fixture-code&state=${state}`;
  // Empty expected state must never validate (the old fail-open branch).
  assert.equal(getConsentResult(destination, redirectUri, ""), null);
  assert.equal(getConsentResult(destination, redirectUri, null), null);
  assert.equal(getConsentResult(destination, redirectUri, undefined), null);
  // Mismatched / absent echoed state.
  assert.equal(getConsentResult(destination, redirectUri, "different-state"), null);
  assert.equal(
    getConsentResult(`${redirectUri}?code=fixture-code`, redirectUri, state),
    null,
  );
  assert.equal(
    getConsentResult(
      `${redirectUri}?code=fixture-code&state=`,
      redirectUri,
      state,
    ),
    null,
  );
});

test("rejects protocol-relative and dangerous-scheme destinations", () => {
  assert.equal(
    getConsentResult(
      `//evil.com/auth/callback?code=fixture-code&state=${state}`,
      redirectUri,
      state,
    ),
    null,
  );
  assert.equal(getConsentResult("javascript:alert(1)", redirectUri, state), null);
  assert.equal(
    getConsentResult(
      `javascript:alert(1)?code=fixture-code&state=${state}`,
      redirectUri,
      state,
    ),
    null,
  );
  assert.equal(
    getConsentResult("data:text/html,<script>alert(1)</script>", redirectUri, state),
    null,
  );
  // Even if redirect_uri itself were a javascript: URL, fail closed.
  assert.equal(
    getConsentResult(
      `javascript:alert(1)?code=fixture-code&state=${state}`,
      "javascript:alert(1)",
      state,
    ),
    null,
  );
});

test("rejects host, scheme, port, and path mismatches", () => {
  assert.equal(
    getConsentResult(
      `https://evil.com/auth/callback?code=fixture-code&state=${state}`,
      redirectUri,
      state,
    ),
    null,
  );
  assert.equal(
    getConsentResult(
      `http://app.tampiloka.site/auth/callback?code=fixture-code&state=${state}`,
      redirectUri,
      state,
    ),
    null,
  );
  assert.equal(
    getConsentResult(
      `https://app.tampiloka.site:8443/auth/callback?code=fixture-code&state=${state}`,
      redirectUri,
      state,
    ),
    null,
  );
  assert.equal(
    getConsentResult(
      `https://app.tampiloka.site/other?code=fixture-code&state=${state}`,
      redirectUri,
      state,
    ),
    null,
  );
  assert.equal(
    getConsentResult(
      `https://app.tampiloka.site.evil.com/auth/callback?code=fixture-code&state=${state}`,
      redirectUri,
      state,
    ),
    null,
  );
});

test("rejects fragments and userinfo in destination or redirect_uri", () => {
  const destination = `${redirectUri}?code=fixture-code&state=${state}`;
  assert.equal(getConsentResult(`${destination}#fragment`, redirectUri, state), null);
  assert.equal(
    getConsentResult(
      `https://user:pass@app.tampiloka.site/auth/callback?code=fixture-code&state=${state}`,
      redirectUri,
      state,
    ),
    null,
  );
  assert.equal(
    getConsentResult(
      `https://app.tampiloka.site@app.tampiloka.site/auth/callback?code=fixture-code&state=${state}`,
      redirectUri,
      state,
    ),
    null,
  );
  // Userinfo smuggled into the registered redirect_uri also fails closed.
  assert.equal(
    getConsentResult(
      destination,
      `https://user@app.tampiloka.site/auth/callback`,
      state,
    ),
    null,
  );
  assert.equal(
    getConsentResult(destination, `${redirectUri}#fragment`, state),
    null,
  );
});

test("rejects destinations without code/error and unparseable values", () => {
  assert.equal(
    getConsentResult(`${redirectUri}?state=${state}`, redirectUri, state),
    null,
  );
  assert.equal(getConsentResult("", redirectUri, state), null);
  assert.equal(getConsentResult(null, redirectUri, state), null);
  assert.equal(getConsentResult(undefined, redirectUri, state), null);
  assert.equal(getConsentResult("not a url", redirectUri, state), null);
  assert.equal(
    getConsentResult(`/auth/callback?code=fixture-code&state=${state}`, redirectUri, state),
    null,
  );
});
