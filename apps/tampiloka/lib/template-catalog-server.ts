import "server-only";
import { fetchTemplateCatalog, type TemplateCatalog } from "./template-catalog";

export const DEFAULT_TEMPLATE_CATALOG_URL = "https://catalog.tampiloka.site/catalog.v1.json";

/** A runtime read: the marketing build never contains a copy of the demo list. */
export async function loadTemplateCatalog(): Promise<TemplateCatalog> {
  return fetchTemplateCatalog(process.env.TEMPLATE_CATALOG_URL || DEFAULT_TEMPLATE_CATALOG_URL);
}

/** ISR-cacheable page read (300s) so public pages do not opt into dynamic per-request SSR. */
export async function loadTemplateCatalogCached(): Promise<TemplateCatalog> {
  return fetchTemplateCatalog(
    process.env.TEMPLATE_CATALOG_URL || DEFAULT_TEMPLATE_CATALOG_URL,
    ((input: URL | RequestInfo, init?: RequestInit) =>
      fetch(input, {
        ...init,
        cache: "force-cache",
        next: { revalidate: 300 },
      } as RequestInit)) as typeof fetch,
  );
}
