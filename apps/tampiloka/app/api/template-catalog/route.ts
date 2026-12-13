import { loadTemplateCatalog } from "@/lib/template-catalog-server";

export const revalidate = 300;

export async function GET() {
  try {
    return Response.json(await loadTemplateCatalog(), {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("[template-catalog] Failed to load catalog:", error);
    return Response.json({ error: "catalog_unavailable" }, {
      status: 503,
      headers: { "Cache-Control": "no-store", "Retry-After": "60" },
    });
  }
}
