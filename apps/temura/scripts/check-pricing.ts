import assert from "node:assert/strict";
import { INVITATION_PLANS } from "@tampiloka/brand-system/creative-pricing";
import { TEMPLATE_CATALOG, TEMPLATE_TIERS } from "../lib/template-catalog";

assert.deepEqual(INVITATION_PLANS.map(({ price, normalPrice }) => [price, normalPrice]), [
  [79_000, 129_000], [149_000, 249_000], [249_000, 399_000],
]);
assert.deepEqual(INVITATION_PLANS.map((plan) => plan.name[0]), ["Dasar", "Standar", "Lengkap"]);
for (const item of TEMPLATE_CATALOG) {
  const tier = ["islamic", "minimalist"].includes(item.categoryId) ? "essential" : "standard";
  assert.equal(item.tier, tier, item.id);
  assert.ok(TEMPLATE_TIERS[item.tier], item.id);
}
console.log(`Verified three shared invitation price pairs and ${TEMPLATE_CATALOG.length} design references.`);
