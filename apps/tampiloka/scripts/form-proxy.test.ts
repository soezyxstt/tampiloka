import { mock, test } from "bun:test";
import assert from "node:assert/strict";
import { NextRequest } from "next/server";

let dbCalled = false;
mock.module("@/lib/forms/service", () => ({
  FormError: class extends Error {},
  getPublicForm: async () => {
    dbCalled = true;
    throw new Error("proxy must not call getPublicForm");
  },
}));
const { default: proxy } = await import("../proxy");

test("public form and admin routes pass through proxy without DB pre-checks", async () => {
  const getRes = await proxy(new NextRequest("https://tampiloka.site/f/example"));
  assert.equal(getRes.headers.get("x-middleware-next"), "1");
  const headRes = await proxy(new NextRequest("https://tampiloka.site/f/example", { method: "HEAD" }));
  assert.equal(headRes.headers.get("x-middleware-next"), "1");
  const adminRes = await proxy(new NextRequest("https://tampiloka.site/admin"));
  assert.equal(adminRes.headers.get("x-middleware-next"), "1");
  assert.equal(dbCalled, false);
});
