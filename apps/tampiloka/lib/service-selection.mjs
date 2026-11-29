import { families } from "./service-pricing.mjs";

const fieldFamilies = { "kafe-restoran": "cafe", umkm: "website", sekolah: "school", "toko-online": "commerce", booking: "booking", portofolio: "website" };
export function familyForField(field) { return Object.hasOwn(fieldFamilies, field) ? fieldFamilies[field] : null; }
const familyAliases = { toko: "commerce", pendidikan: "school" };
export function selectedFamily(value) {
 if (typeof value !== "string") return "cafe";
 const familyId = Object.hasOwn(familyAliases, value) ? familyAliases[value] : value;
 return familyId === "operations" || families.some(family => family.id === familyId) ? familyId : "cafe";
}
export function familyUrl(href, family) { const url = new URL(href); url.searchParams.set("family", family); return `${url.pathname}${url.search}${url.hash}`; }
export function representativeDemos(entries, family) { return entries.filter(entry => entry.family === family).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))).slice(0, 3); }
