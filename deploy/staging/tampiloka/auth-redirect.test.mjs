import assert from "node:assert/strict";
import { test } from "node:test";
import { stagingAuthResponse } from "./auth-redirect.ts";

test("staging hands sign-in and consent to Identity with the original query", () => {
  for (const path of ["sign-in", "consent"]) {
    for (const method of ["GET", "HEAD"]) {
      const params = "?resource=a&resource=b&state=sample%2Bstate";
      const response = stagingAuthResponse(new Request("https://staging.tampiloka.site/auth/" + path + "/" + params, { method }));
      assert.equal(response.status, 302);
      assert.equal(response.headers.get("location"), "https://auth-staging.tampiloka.site/" + path + params);
      assert.equal(response.headers.get("cache-control"), "no-store");
      assert.equal(response.headers.get("referrer-policy"), "no-referrer");
    }
  }
});

test("does not forward POST bodies or affect other hosts and paths", () => {
  const origin = "https://staging.tampiloka.site";
  const response = stagingAuthResponse(new Request(origin + "/auth/sign-in", { method: "POST" }));
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("location"), null);
  for (const url of ["https://tampiloka.site/auth/sign-in", origin + "/auth/sign-in/extra", origin + "/"]) {
    assert.equal(stagingAuthResponse(new Request(url)), undefined);
  }
});
