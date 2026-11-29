import assert from "node:assert/strict";
import { existsSync, mkdirSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { families } from "../lib/service-pricing.mjs";
import { chooseSelect } from "./select-test-helper.mjs";

const origin = process.env.PRICING_ORIGIN || process.argv[2] || "http://localhost:3000";
const screenshots = resolve(process.env.PRICING_QA_DIR || "artifacts/pricing-qa");
mkdirSync(screenshots, { recursive: true });
const bundledChromium = chromium.executablePath();
const executablePath = process.env.CHROMIUM_PATH
  || (existsSync(bundledChromium) ? bundledChromium : existsSync("/usr/lib/chromium/chromium") ? "/usr/lib/chromium/chromium" : undefined);
// Let Playwright use its installed headless shell when no full browser is present.
// A system wrapper alone does not prove that its Chromium binary is installed.
const browser = await chromium.launch({ executablePath, args: ["--no-sandbox"] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
const page = await context.newPage();
const errors = [];
page.on("pageerror", error => errors.push(error.message));
const money = amount => `Rp${new Intl.NumberFormat("id-ID").format(amount)}`;

// Independent figures from the supplied pricing brief, in thousands of rupiah.
// Columns: setup promo, setup normal, monthly promo, monthly normal, six-month invoice when special.
const tariffs = {
  cafe: [[499, 799, 69, 109], [899, 1490, 99, 159], [1390, 2290, 129, 199], [1790, 2990, 149, 249]],
  commerce: [[799, 1290, 79, 129], [1090, 1790, 99, 159], [1490, 2490, 139, 219], [1890, 3190, 169, 279]],
  booking: [[899, 1490, 79, 129], [1190, 1990, 109, 179], [1590, 2590, 149, 239], [1990, 3290, 179, 299]],
  school: [[990, 1690, 89, 149], [1390, 2290, 119, 199], [1890, 3190, 159, 259], [2490, 4190, 199, 329]],
  website: [[599, 990, 49, null, 290], [899, 1490, 79, null, 470]],
};

async function visit(path) {
  const response = await page.goto(`${origin}${path}`);
  assert.equal(response?.status(), 200, `${path} loads`);
  await page.locator('.family-picker[data-hydrated="true"]').waitFor({ state: "attached" });
  await page.locator("#pricing-family").waitFor({ state: "visible" });
  return response;
}

async function select(id, value) {
  await chooseSelect(page, page.locator(`#${id}`), value);
  await page.waitForFunction(([field, expected]) => document.getElementById(field)?.getAttribute("data-value") === expected, [id, value]);
}

async function assertBillingOptions(id, expected) {
  const trigger = page.locator(`#${id}`);
  await trigger.click();
  const listbox = page.getByRole("listbox");
  await listbox.waitFor({ state: "visible" });
  assert.deepEqual(await listbox.getByRole("option").evaluateAll(items => items.map(item => item.getAttribute("data-value"))), expected);
  await page.keyboard.press("Escape");
  await listbox.waitFor({ state: "hidden" });
}

async function totals(expected, en = false) {
  const summary = page.locator("#estimasi .service-summary");
  const lines = summary.locator(":scope > dl").first();
  const labels = en
    ? ["One-time setup", "Monthly reference", expected.period, "First year", "Second year"]
    : ["Penyiapan sekali", "Acuan bulanan", expected.period, "Tahun pertama", "Tahun kedua"];
  assert.deepEqual(await lines.locator("dt").allTextContents(), labels);
  assert.deepEqual(await lines.locator("dd").allTextContents(), expected.amounts.map(money));
}

async function waitSavedEstimate(expected) {
  await page.waitForFunction(match => {
    try {
      const state = JSON.parse(new URL(location.href).searchParams.get("estimate"));
      return Object.entries(match).every(([key, value]) => key === "level"
        ? state.levels[value[0]] === value[1]
        : state[key] === value);
    } catch { return false; }
  }, expected);
}

async function switchLanguage(locale) {
  const before = new URL(page.url());
  await page.waitForFunction(({ locale, query, hash }) => {
    const link = document.querySelector(`.language-switcher a[lang="${locale}"]`);
    if (!link) return false;
    const url = new URL(link.href);
    return url.search === query && url.hash === hash;
  }, { locale, query: before.search, hash: before.hash });
  await page.locator(`.language-switcher a[lang="${locale}"]`).first().click();
  await page.waitForURL(url => url.pathname === (locale === "en" ? "/en/pricing" : "/paket"));
  await page.waitForFunction(lang => document.documentElement.lang === lang, locale);
  assert.equal(new URL(page.url()).search, before.search, "Language switch preserves every query field");
  assert.equal(new URL(page.url()).hash, before.hash, "Language switch preserves the hash");
}

try {
  await visit("/paket?family=toko&billing=annual&source=pricing-qa#details");
  assert.equal(await page.locator("#pricing-family").getAttribute("data-value"), "commerce");
  assert.equal(await page.locator("#pricing-billing").getAttribute("data-value"), "annual");
  assert.equal(new URL(page.url()).searchParams.get("family"), "toko", "Alias links load without discarding their query");
  await select("pricing-family", "booking");
  assert.equal(new URL(page.url()).searchParams.get("source"), "pricing-qa");
  assert.equal(new URL(page.url()).searchParams.get("family"), "booking");
  assert.equal(new URL(page.url()).searchParams.get("billing"), "annual");
  assert.equal(new URL(page.url()).hash, "#details");
  await visit("/paket?family=pendidikan&billing=annual");
  assert.equal(await page.locator("#pricing-family").getAttribute("data-value"), "school");
  assert.equal(await page.locator('[data-price="setup"]').first().textContent(), "Rp990.000");
  await visit("/paket?family=invalid");
  assert.equal(await page.locator("#pricing-family").getAttribute("data-value"), "cafe");
  await visit("/paket");
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator("main").count(), 1);
  assert.deepEqual(await page.locator('[data-price="setup"]').allTextContents(), ["Rp499.000", "Rp899.000", "Rp1.390.000", "Rp1.790.000"]);
  assert.equal(await page.locator("#pricing-billing").getAttribute("data-value"), "quarterly");
  assert.equal(new URL(page.url()).searchParams.has("plan"), false, "A closed standard calculator does not inject its defaults");
  await assertBillingOptions("pricing-billing", ["monthly", "quarterly", "semiannual", "annual"]);

  const picker = page.locator("#pricing-family");
  await picker.focus();
  await page.keyboard.press("Enter");
  const listbox = page.getByRole("listbox");
  await listbox.waitFor({ state: "visible" });
  assert.equal(await listbox.locator('[role="option"][data-value="cafe"]').getAttribute("aria-selected"), "true");
  // Base UI mounts and focuses its popup separately. Anchor keyboard navigation
  // to the first option, then wait for each focus/highlight update before Enter.
  await listbox.locator('[role="option"][data-value="cafe"]').focus();
  await page.keyboard.press("Home");
  await page.waitForFunction(() => {
    const option = document.querySelector('[role="listbox"] [role="option"][data-value="cafe"]');
    return option === document.activeElement && option?.hasAttribute("data-highlighted");
  });
  await page.keyboard.press("ArrowDown");
  await page.waitForFunction(() => {
    const option = document.querySelector('[role="listbox"] [role="option"][data-value="commerce"]');
    return option === document.activeElement && option?.hasAttribute("data-highlighted");
  });
  await page.keyboard.press("Enter");
  await listbox.waitFor({ state: "hidden" });
  await page.waitForFunction(() => document.getElementById("pricing-family")?.getAttribute("data-value") === "commerce");
  await picker.press("Enter");
  await listbox.waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  await listbox.waitFor({ state: "hidden" });
  assert.equal(await picker.getAttribute("data-value"), "commerce");

  for (const family of families) {
    await select("pricing-family", family.id);
    const website = family.id === "website";
    const cycle = website ? "semiannual" : "quarterly";
    await select("pricing-billing", cycle);
    assert.equal(await page.locator("#family-title").textContent(), family.name[0]);
    const section = page.locator('.service-family[aria-labelledby="family-title"]');
    const cards = section.locator(".service-card");
    assert.equal(await cards.count(), tariffs[family.id].length);
    for (let index = 0; index < tariffs[family.id].length; index++) {
      const [setup, normalSetup, monthly, normalMonthly, sixMonth] = tariffs[family.id][index];
      const card = cards.nth(index);
      const invoice = (website ? sixMonth : monthly * 3) * 1000;
      const period = website ? "6 bulan" : "3 bulan";
      assert.equal(await card.locator("h3").textContent(), family.plans[index][0]);
      assert.equal(await card.locator('[data-price="setup"]').textContent(), money(setup * 1000));
      assert((await card.locator(".service-prices > s").innerText()).includes(money(normalSetup * 1000)));
      assert.equal(await card.locator('[data-price="recurring"]').textContent(), `${money(invoice)} / ${period}`);
      assert((await card.locator(".service-recurring").innerText()).includes(`Acuan bulanan: ${money(monthly * 1000)}`));
      if (normalMonthly === null) {
        assert.equal(await card.locator(".service-recurring s").count(), 0, "Website recurring normal prices must not be invented");
      } else {
        assert((await card.locator(".service-recurring s").innerText()).includes(`${money(normalMonthly * 3000)} / 3 bulan`));
      }
      const url = new URL(await card.locator("a").getAttribute("href"));
      assert.equal(url.origin, "https://wa.me");
      assert.match(url.pathname, /^\/\d{8,15}$/);
      assert.equal(url.searchParams.get("text"), [
        `Halo, saya ingin membahas paket ${family.plans[index][0]} (${family.name[0]}).`,
        `Penyiapan sekali: ${money(setup * 1000)}.`,
        `Langganan: ${money(invoice)} / ${period}.`,
      ].join("\n"));
    }
    const table = section.getByRole("region", { name: "Tabel perbandingan paket", exact: true });
    assert.equal(await table.locator("tbody tr").count(), family.rows.length);
    for (let index = 0; index < family.rows.length; index++) {
      const row = table.locator("tbody tr").nth(index), [label, values] = family.rows[index];
      assert.equal(await row.locator("th").textContent(), label[0]);
      assert.deepEqual(await row.locator("td").allTextContents(), values.map(value => value === 1 ? "✓" : value === 0 ? "×" : value));
    }
    assert((await section.locator(".scope-note").innerText()).startsWith(family.scope[0]));
  }
  await select("pricing-family", "operations");
  assert.equal(await page.locator(".service-family .service-card").count(), 3);
  assert.equal(await page.getByText("Sesuai penawaran", { exact: true }).count(), 3);
  assert((await page.locator(".service-family").innerText()).includes("sedang direncanakan"));
  console.log("All 18 service packages, explicit normal prices, limits, aliases, keyboard controls and WhatsApp drafts passed.");

  await visit("/paket?family=cafe&billing=quarterly&source=pricing-qa#estimasi");
  const estimate = page.locator("#estimasi");
  await estimate.waitFor({ state: "visible" });
  const summary = estimate.locator(".service-summary");
  await totals({ period: "Tagihan per 3 bulan", amounts: [499000, 69000, 207000, 1327000, 828000] });
  const whatsapp = new URL(await summary.getByRole("link", { name: "Diskusikan estimasi lewat WhatsApp", exact: true }).getAttribute("href"));
  assert.equal(whatsapp.origin, "https://wa.me");
  assert.equal(whatsapp.searchParams.get("text"), [
    "Perkiraan biaya", "Kafe dan restoran: Pesanan staf (pilihan awal: Pesanan staf)", "Periode langganan: Per 3 bulan",
    "Satu layanan", "Outlet kafe/restoran: 1", "Tanpa absensi staf", "Tanpa website tambahan", "Tanpa pembayaran online tambahan",
    "Penyiapan sekali: Rp499.000", "Acuan bulanan: Rp69.000", "Tagihan per 3 bulan: Rp207.000", "Tahun pertama: Rp1.327.000", "Tahun kedua: Rp828.000",
    "Belum termasuk domain, perangkat, internet, biaya transaksi, pesan berbayar, pajak bila berlaku, pemindahan data yang rumit dan pekerjaan khusus.",
  ].join("\n"));
  await select("estimate-billing", "annual");
  assert.equal(await page.locator("#pricing-billing").getAttribute("data-value"), "annual");
  await totals({ period: "Tagihan per tahun", amounts: [499000, 69000, 690000, 1189000, 690000] });
  await waitSavedEstimate({ billingCycle: "annual", level: ["cafe", 0] });
  assert.equal(new URL(page.url()).searchParams.get("source"), "pricing-qa");
  assert.equal(new URL(page.url()).hash, "#estimasi");
  await page.goBack();
  await page.waitForFunction(() => document.getElementById("estimate-billing")?.getAttribute("data-value") === "quarterly");
  await totals({ period: "Tagihan per 3 bulan", amounts: [499000, 69000, 207000, 1327000, 828000] });
  await page.goForward();
  await page.waitForFunction(() => document.getElementById("estimate-billing")?.getAttribute("data-value") === "annual");
  await page.reload();
  await estimate.waitFor({ state: "visible" });
  await page.waitForFunction(() => document.getElementById("estimate-billing")?.getAttribute("data-value") === "annual");
  await totals({ period: "Tagihan per tahun", amounts: [499000, 69000, 690000, 1189000, 690000] });
  await select("estimate-plan-cafe", "3");
  await waitSavedEstimate({ billingCycle: "annual", level: ["cafe", 3] });
  await totals({ period: "Tagihan per tahun", amounts: [1790000, 149000, 1490000, 3280000, 1490000] });
  await page.goBack();
  await page.waitForFunction(() => document.getElementById("estimate-plan-cafe")?.getAttribute("data-value") === "0");
  await totals({ period: "Tagihan per tahun", amounts: [499000, 69000, 690000, 1189000, 690000] });
  await page.goForward();
  await page.waitForFunction(() => document.getElementById("estimate-plan-cafe")?.getAttribute("data-value") === "3");
  await switchLanguage("en");
  await estimate.waitFor({ state: "visible" });
  await page.waitForFunction(() => document.getElementById("estimate-plan-cafe")?.getAttribute("data-value") === "3");
  assert.equal(await page.locator("h1").textContent(), "Packages for your business.");
  await totals({ period: "Billed every year", amounts: [1790000, 149000, 1490000, 3280000, 1490000] }, true);
  await page.reload();
  await estimate.waitFor({ state: "visible" });
  await page.waitForFunction(() => document.getElementById("estimate-plan-cafe")?.getAttribute("data-value") === "3");
  await totals({ period: "Billed every year", amounts: [1790000, 149000, 1490000, 3280000, 1490000] }, true);
  console.log("Annual invoices, first/second-year totals, shared billing controls, reload, back/forward and English locale state passed.");

  await visit("/paket?family=cafe&billing=quarterly#estimasi");
  await estimate.waitFor({ state: "visible" });
  await estimate.getByText("Lokasi, kapasitas, dan tambahan", { exact: true }).click();
  for (const invalid of ["0", "-1", "1000"]) {
    await page.locator("#estimate-outlets").fill(invalid);
    assert.equal(await page.locator("#estimate-outlets").getAttribute("aria-invalid"), "true");
    assert.equal(await summary.getByRole("link", { name: "Diskusikan estimasi lewat WhatsApp", exact: true }).count(), 0);
  }
  await page.locator("#estimate-outlets").fill("1");
  assert.equal(await page.locator("#estimate-outlets").getAttribute("aria-invalid"), "false");
  assert.equal(await summary.getByRole("link", { name: "Diskusikan estimasi lewat WhatsApp", exact: true }).count(), 1);
  await estimate.getByRole("checkbox", { name: "Toko dan brand lokal", exact: true }).check();
  await estimate.getByRole("checkbox", { name: "Ya, usaha, situs dan akun pembayaran sama", exact: true }).check();
  await estimate.getByRole("checkbox", { name: "Produk siap jual dan sumber stok sama", exact: true }).check();
  assert((await summary.innerText()).includes("Integrasi standar produk dan stok"));
  await estimate.getByRole("checkbox", { name: "Toko dan brand lokal", exact: true }).uncheck();
  assert.equal(await estimate.getByText("Untuk usaha yang sama?", { exact: true }).count(), 0);
  await estimate.getByRole("checkbox", { name: "Kafe dan restoran", exact: true }).uncheck();
  assert((await summary.innerText()).includes("Pilih layanan untuk melihat estimasi."));
  assert.equal(await summary.getByRole("link", { name: "Diskusikan estimasi lewat WhatsApp", exact: true }).count(), 0);
  await estimate.getByRole("checkbox", { name: "Kafe dan restoran", exact: true }).check();
  await select("estimate-billing", "monthly");
  await waitSavedEstimate({ billingCycle: "monthly", level: ["cafe", 0] });
  // Changing only the displayed family must not alter the saved calculator period.
  await select("pricing-family", "website");
  assert.equal(await page.locator("#pricing-billing").getAttribute("data-value"), "semiannual");
  assert.equal(await page.locator("#estimate-billing").getAttribute("data-value"), "monthly");
  assert.equal(new URL(page.url()).searchParams.get("billing"), "monthly");
  await waitSavedEstimate({ billingCycle: "monthly", level: ["cafe", 0] });
  await totals({ period: "Tagihan per bulan", amounts: [499000, 69000, 69000, 1327000, 828000] });
  await select("pricing-family", "cafe");
  assert.equal(await page.locator("#pricing-billing").getAttribute("data-value"), "monthly");
  assert.equal(await page.locator("#estimate-billing").getAttribute("data-value"), "monthly");
  const separateScope = new URL(page.url());
  separateScope.searchParams.set("family", "website");
  await visit(`${separateScope.pathname}${separateScope.search}${separateScope.hash}`);
  await estimate.waitFor({ state: "visible" });
  await page.waitForFunction(() => document.getElementById("estimate-billing")?.getAttribute("data-value") === "monthly");
  assert.equal(await page.locator("#pricing-billing").getAttribute("data-value"), "semiannual");
  await totals({ period: "Tagihan per bulan", amounts: [499000, 69000, 69000, 1327000, 828000] });
  console.log("Invalid outlet counts, missing services and combined service assumptions passed without sending messages.");

  await visit("/paket?family=website&billing=monthly#estimasi");
  await estimate.waitFor({ state: "visible" });
  assert.equal(await page.locator("#pricing-billing").getAttribute("data-value"), "semiannual");
  await assertBillingOptions("pricing-billing", ["semiannual", "annual"]);
  await assertBillingOptions("estimate-billing", ["semiannual", "annual"]);
  await totals({ period: "Tagihan per 6 bulan", amounts: [599000, 49000, 290000, 1179000, 580000] });
  await select("estimate-plan-website", "1");
  await totals({ period: "Tagihan per 6 bulan", amounts: [899000, 79000, 470000, 1839000, 940000] });
  await select("estimate-billing", "annual");
  await totals({ period: "Tagihan per tahun", amounts: [899000, 79000, 790000, 1689000, 790000] });
  assert.deepEqual(await page.locator('[data-price="recurring"]').allTextContents(), ["Rp490.000 / tahun", "Rp790.000 / tahun"]);
  await select("estimate-plan-website", "0");
  await totals({ period: "Tagihan per tahun", amounts: [599000, 49000, 490000, 1089000, 490000] });
  await page.evaluate(async () => { await document.fonts.ready; window.scrollTo(0, 0); });
  await page.screenshot({ path: resolve(screenshots, "pricing-desktop.png") });
  console.log("Website six-month invoices Rp290,000/Rp470,000 and annual invoices Rp490,000/Rp790,000 passed exactly.");

  // Reopening a saved website estimate must also restrict the top billing control.
  await waitSavedEstimate({ billingCycle: "annual", level: ["website", 0] });
  await page.getByRole("button", { name: "Hitung biaya dan kombinasi layanan", exact: true }).click();
  await estimate.waitFor({ state: "hidden" });
  await select("pricing-family", "cafe");
  await select("pricing-billing", "monthly");
  assert.equal(await page.locator("#pricing-billing").getAttribute("data-value"), "monthly");
  await page.getByRole("button", { name: "Hitung biaya dan kombinasi layanan", exact: true }).click();
  await estimate.waitFor({ state: "visible" });
  await page.waitForFunction(() => document.getElementById("estimate-plan-website")?.getAttribute("data-value") === "0");
  assert.equal(await page.locator("#pricing-family").getAttribute("data-value"), "cafe");
  assert.equal(await page.locator("#pricing-billing").getAttribute("data-value"), "semiannual");
  assert.equal(await page.locator("#estimate-billing").getAttribute("data-value"), "semiannual");
  await assertBillingOptions("pricing-billing", ["semiannual", "annual"]);
  await assertBillingOptions("estimate-billing", ["semiannual", "annual"]);
  await totals({ period: "Tagihan per 6 bulan", amounts: [599000, 49000, 290000, 1179000, 580000] });

  await visit("/paket?family=cafe&billing=annual&source=standard-qa#estimasi-website-signature");
  const standard = page.locator("#estimasi-website");
  await standard.waitFor({ state: "visible" });
  await page.waitForFunction(() => document.querySelector('input[name="standard-website-plan"][value="signature"]')?.checked);
  assert.deepEqual(await page.locator(".standard-pricing-card .service-prices strong").allTextContents(), ["Rp799.000", "Rp1.490.000", "Rp2.390.000", "Sesuai penawaran"]);
  assert((await page.locator("#standard-plan-menu").locator("..").innerText()).includes("30 item per kategori"));
  await select("standard-estimate-domain", "subdomain");
  await select("standard-estimate-care", "plus");
  assert.equal(await standard.getByLabel("Total tahun pertama website standar", { exact: true }).textContent(), "Rp4.418.000");
  assert.equal(await standard.getByLabel("Total tahun kedua website standar", { exact: true }).textContent(), "Rp2.327.000/tahun");
  assert((await page.locator("#standard-estimate-care").textContent()).includes("Rp507.000 / 3 bulan"));
  const careTable = page.getByRole("region", { name: "Harga perawatan konten website standar", exact: true });
  assert((await careTable.innerText()).includes("Rp99.000"));
  assert((await careTable.innerText()).includes("Rp149.000"));
  assert((await careTable.innerText()).includes("Rp237.000"));
  assert((await careTable.innerText()).includes("Rp507.000"));
  await standard.getByText("Fitur website", { exact: true }).click();
  assert.equal(await page.locator("#standard-addon-reservation").isDisabled(), true, "Signature does not charge again for its included reservation form");
  await page.locator("#standard-addon-page").fill("2");
  await standard.getByText("Konten & tampilan", { exact: true }).click();
  await page.locator("#standard-addon-photos").fill("1");
  assert.equal(await standard.getByLabel("Total tahun pertama website standar", { exact: true }).textContent(), "Rp5.265.000");
  assert.equal(await standard.getByLabel("Total tahun kedua website standar", { exact: true }).textContent(), "Rp2.327.000/tahun");
  const standardUrl = new URL(await standard.getByRole("link", { name: "Bahas lewat WhatsApp", exact: true }).getAttribute("href"));
  const standardText = standardUrl.searchParams.get("text");
  assert(standardText.includes("Rp507.000 setiap 3 bulan."));
  assert(standardText.includes("Total tahun pertama: Rp5.265.000"));
  assert(standardText.includes("Total tahun kedua: Rp2.327.000"));
  assert(!standardText.includes("40%"));
  assert(!/[—–]/.test(standardText));
  await page.waitForFunction(() => new URL(location.href).searchParams.get("addons") === "page:2,photos:1");
  assert.equal(new URL(page.url()).searchParams.get("family"), "cafe");
  assert.equal(new URL(page.url()).searchParams.get("billing"), "annual");
  assert.equal(new URL(page.url()).searchParams.get("source"), "standard-qa");
  assert.equal(new URL(page.url()).hash, "#estimasi-website-signature");
  await page.reload();
  await standard.waitFor({ state: "visible" });
  await page.waitForFunction(() => document.getElementById("standard-estimate-care")?.getAttribute("data-value") === "plus");
  assert.equal(await standard.getByLabel("Total tahun pertama website standar", { exact: true }).textContent(), "Rp5.265.000");
  await page.getByRole("button", { name: "Hitung biaya dan kombinasi layanan", exact: true }).click();
  await estimate.waitFor({ state: "visible" });
  assert.equal(await standard.isVisible(), true, "Both calculators can remain open together");
  await page.getByRole("button", { name: "Paket website sekali bayar", exact: true }).click();
  await standard.waitFor({ state: "hidden" });
  assert.equal(await estimate.isVisible(), true, "Closing the standard calculator keeps the combined calculator open");
  await page.getByRole("button", { name: "Paket website sekali bayar", exact: true }).click();
  await standard.waitFor({ state: "visible" });
  await page.waitForFunction(() => document.getElementById("standard-estimate-care")?.getAttribute("data-value") === "plus");
  await page.getByRole("button", { name: "Hitung biaya dan kombinasi layanan", exact: true }).click();
  await estimate.waitFor({ state: "hidden" });
  assert.equal(await standard.isVisible(), true, "Closing the combined calculator keeps the standard calculator open");
  await switchLanguage("en");
  await standard.waitFor({ state: "visible" });
  await page.waitForFunction(() => document.getElementById("standard-estimate-care")?.getAttribute("data-value") === "plus");
  assert.equal(await standard.getByLabel("Standard website first-year total", { exact: true }).textContent(), "IDR 5,265,000");
  assert.equal(await standard.getByLabel("Standard website second-year total", { exact: true }).textContent(), "IDR 2,327,000/year");
  assert(!/[—–]/.test(await page.locator(".standard-website-pricing").innerText()));
  await switchLanguage("id");
  await standard.waitFor({ state: "visible" });
  await page.waitForFunction(() => document.getElementById("standard-estimate-care")?.getAttribute("data-value") === "plus");
  await standard.screenshot({ path: resolve(screenshots, "pricing-standard-estimate-desktop.png") });
  console.log("Standard packages, quarterly Care Plus, included-feature protection, extras, URL restoration and bilingual totals passed.");

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px pricing page has horizontal overflow`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await standard.getByLabel("Total tahun pertama website standar", { exact: true }).scrollIntoViewIfNeeded();
  await page.screenshot({ path: resolve(screenshots, "pricing-standard-estimate-mobile.png") });
  await visit("/paket?family=website&billing=semiannual");
  assert.deepEqual(await page.locator('[data-price="recurring"]').allTextContents(), ["Rp290.000 / 6 bulan", "Rp470.000 / 6 bulan"]);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Mobile service cards fit the viewport");
  await page.locator("#family-title").scrollIntoViewIfNeeded();
  await page.screenshot({ path: resolve(screenshots, "pricing-mobile.png") });
  await visit("/paket#estimasi-signature");
  await standard.waitFor({ state: "visible" });
  await page.waitForFunction(() => document.querySelector('input[name="standard-website-plan"][value="signature"]')?.checked);
  assert.equal(new URL(page.url()).hash, "#estimasi-website-signature", "Legacy standard package anchors still select the requested plan");
  assert.deepEqual(errors, [], "No uncaught browser errors");
  console.log(`Responsive widths and browser runtime passed. Screenshots: ${screenshots}`);
} catch (error) {
  const ui = await page.evaluate(() => ({
    url: location.href,
    activeElement: document.activeElement?.outerHTML,
    selects: [...document.querySelectorAll('[role="combobox"]')].map(element => ({
      id: element.id, value: element.getAttribute("data-value"), expanded: element.getAttribute("aria-expanded"), controls: element.getAttribute("aria-controls"),
    })),
    options: [...document.querySelectorAll('[role="listbox"] [role="option"]')].map(element => ({
      value: element.getAttribute("data-value"), selected: element.getAttribute("aria-selected"), highlighted: element.hasAttribute("data-highlighted"), focused: element === document.activeElement, text: element.textContent,
    })),
    summaries: [...document.querySelectorAll(".service-summary")].map(element => element.textContent),
  })).catch(failure => ({ inspectionError: String(failure) }));
  await Promise.allSettled([
    writeFile(resolve(screenshots, "pricing-failure.json"), JSON.stringify({ error: String(error), browserErrors: errors, ui }, null, 2)),
    page.screenshot({ path: resolve(screenshots, "pricing-failure.png"), timeout: 10000 }),
  ]);
  console.error(`Pricing QA failed at ${page.url()}. Diagnostics: ${screenshots}`);
  throw error;
} finally {
  await browser.close();
}
