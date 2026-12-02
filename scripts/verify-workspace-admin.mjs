import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, mkdir, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";

assert(process.argv[2], "Pass a built Identity checkout as the first argument.");
const identity = resolve(process.argv[2], "apps/identity");
const workspace = resolve("apps/workspace");
const getIdentityModule = createRequire(join(identity, "package.json"));
const { createClient } = getIdentityModule("@libsql/client");
const tsx = join(identity, "node_modules/.bin/tsx");
const identityOrigin = "http://127.0.0.1:18788";
const workspaceOrigin = "http://127.0.0.1:13002";
const temporary = await mkdtemp(join(tmpdir(), "tampiloka-workspace-ci-"));
const databaseUrl = `file:${join(temporary, "identity.db")}`;
const identityEnv = {
  PATH: process.env.PATH,
  DATABASE_URL: databaseUrl,
  BETTER_AUTH_SECRET: "workspace-ci-fixture-signature-key",
  BETTER_AUTH_URL: identityOrigin,
  TRUSTED_ORIGINS: workspaceOrigin,
  PORT: "18788",
};
const password = "Browser-test-fixture-password1!";
const operator = "operator@example.test";
const member = "member@example.test";
const processes = [];

function launch(command, args, options) {
  const child = spawn(command, args, { ...options, detached: true, stdio: "inherit" });
  const completion = new Promise((accept, reject) => {
    child.once("exit", accept);
    child.once("error", reject);
  });
  completion.catch(() => {});
  processes.push(child);
  return completion;
}

async function waitForService(url) {
  for (let attempt = 0; attempt < 90; attempt++) {
    if (await fetch(url).then((response) => response.ok).catch(() => false)) return;
    await delay(200);
  }
  throw new Error(`Local service did not respond at ${url}`);
}

async function signup(email) {
  const response = await fetch(`${identityOrigin}/api/auth/sign-up/email`, {
    method: "POST",
    headers: { origin: workspaceOrigin, "content-type": "application/json" },
    body: JSON.stringify({ name: email.split("@")[0], email, password }),
  });
  assert.equal(response.status, 200);
  return (await response.json()).user.id;
}

async function login(page, email) {
  await page.goto(workspaceOrigin);
  await page.getByPlaceholder("nama@bisnis.id").fill(email);
  await page.getByPlaceholder("Minimal 8 karakter").fill(password);
  await page.locator("form").getByRole("button", { name: "Masuk", exact: true }).click();
  await page.getByRole("heading", { name: "Bisnis Anda" }).waitFor();
}

let browser;
try {
  launch(tsx, ["src/node.ts"], { cwd: identity, env: identityEnv });
  launch(join(workspace, "node_modules/.bin/vite"), [
    "preview", "--host", "127.0.0.1", "--port", "13002", "--strictPort",
  ], { cwd: workspace });
  await waitForService(`${identityOrigin}/health`);
  await waitForService(workspaceOrigin);
  const operatorId = await signup(operator);
  const memberId = await signup(member);
  const database = createClient({ url: databaseUrl });
  try {
    await database.execute({ sql: "UPDATE user SET email_verified = 1 WHERE id IN (?, ?)", args: [operatorId, memberId] });
  } finally {
    database.close();
  }
  assert.equal(await launch(tsx, [
    "src/provision-admin.ts", operator, "directory", "staff", "entitlements", "feedback",
  ], { cwd: identity, env: identityEnv }), 0);

  browser = await chromium.launch({ executablePath: process.env.WORKSPACE_CHROMIUM_EXECUTABLE });
  const admin = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await admin.route(`${identityOrigin}/v1/admin/access`, (route) => route.fulfill({
    status: 503,
    headers: { "access-control-allow-origin": workspaceOrigin, "access-control-allow-credentials": "true" },
  }), { times: 1 });
  await login(admin, operator);
  await admin.getByText("Akses administrasi gagal diperiksa.").waitFor();
  await admin.getByRole("button", { name: "Coba lagi" }).click();
  const adminNavigation = admin.getByRole("button", { name: "Administrasi", exact: true });
  await adminNavigation.click();
  assert.equal(await adminNavigation.getAttribute("aria-current"), "page");
  await admin.getByText("Organisasi baru", { exact: true }).click();
  const organizationName = admin.getByLabel("Nama organisasi");
  const createOrganization = admin.getByRole("button", { name: "Buat organisasi" });
  const typography = await organizationName.evaluate(async (field) => {
    await document.fonts.ready;
    const input = getComputedStyle(field);
    const label = getComputedStyle(field.labels[0]);
    const interLoaded = Array.from(document.fonts).some((face) =>
      face.family === "Inter" && face.status === "loaded");
    return { inputSize: input.fontSize, inputWeight: input.fontWeight, labelWeight: label.fontWeight, interLoaded };
  });
  assert.deepEqual(typography, { inputSize: "16px", inputWeight: "400", labelWeight: "600", interLoaded: true });
  assert.equal(await createOrganization.evaluate((button) => getComputedStyle(button).fontWeight), "600");
  await organizationName.fill("Studio Pilot");
  await admin.getByLabel("Slug organisasi").fill("studio-pilot");
  await createOrganization.click();
  await admin.getByRole("heading", { name: "Studio Pilot (studio-pilot)" }).waitFor();
  await admin.getByRole("option", { name: "Studio Pilot (studio-pilot)" }).waitFor({ state: "attached" });
  await admin.getByText("Organisasi baru", { exact: true }).click();
  await admin.getByText("Outlet baru", { exact: true }).click();
  await admin.getByLabel("Nama outlet").fill("Garut");
  await admin.getByLabel("Slug outlet").fill("garut");
  await admin.getByRole("button", { name: "Tambah outlet" }).click();
  await admin.getByText("Garut", { exact: true }).click();
  await admin.getByLabel("Lintang").fill("-7.12");
  await admin.getByLabel("Bujur").fill("107.92");
  await admin.getByLabel("Radius dalam meter").fill("100");
  await admin.getByRole("button", { name: "Simpan geofence" }).click();
  await admin.getByRole("button", { name: "Hapus geofence" }).waitFor();
  assert.equal(await adminNavigation.getAttribute("aria-current"), "page");
  await admin.getByText("Outlet baru", { exact: true }).click();

  const screenshots = process.env.WORKSPACE_SCREENSHOTS_DIR;
  if (screenshots) {
    await admin.getByText("Layanan baru", { exact: true }).click();
    await admin.getByLabel("Nama layanan").fill("Cafe Pilot");
    await admin.getByLabel("URL layanan").fill("https://cafe-pilot.tampiloka.site");
    await admin.getByRole("button", { name: "Tambah layanan" }).click();
    await admin.getByText("Layanan baru", { exact: true }).click();
    await admin.getByText("Cafe Pilot", { exact: true }).waitFor();
    await mkdir(screenshots, { recursive: true });
    await admin.evaluate(() => window.scrollTo(0, 0));
    await admin.screenshot({ path: join(screenshots, "desktop.png") });
    await admin.setViewportSize({ width: 390, height: 844 });
    await admin.getByRole("heading", { name: "Geofence", exact: true }).scrollIntoViewIfNeeded();
    await admin.screenshot({ path: join(screenshots, "mobile.png") });
  }

  const regular = await browser.newPage();
  await login(regular, member);
  const access = await regular.evaluate(async (url) => {
    const response = await fetch(url, { credentials: "include" });
    return response.status;
  }, `${identityOrigin}/v1/admin/access`);
  assert.equal(access, 403);
  assert.equal(await regular.getByRole("button", { name: "Administrasi", exact: true }).count(), 0);
  console.log("The built workspace created an organization, outlet, and geofence. A regular signed-in account was denied internal access.");
} finally {
  await browser?.close();
  for (const child of processes) {
    if (child.pid && child.exitCode === null && child.signalCode === null) {
      try { process.kill(-child.pid, "SIGTERM"); } catch {
        // The local process group may already have stopped.
      }
    }
  }
  await rm(temporary, { recursive: true, force: true });
}
