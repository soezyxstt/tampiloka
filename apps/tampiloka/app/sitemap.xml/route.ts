import {
  PUBLIC_PAGES,
  PUBLIC_PAGE_PATHS,
  absoluteSiteUrl,
  localizedDocsUrl,
  localizedSiteUrl,
  publicDocsSitemapEntries,
} from "@/lib/seo";
import { locales } from "@/i18n/routing";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

interface SitemapUrlEntry {
  path: string;
  priority: number;
  changeFrequency: string;
  updatedAt: string;
  /** Docs paths use `localizedDocsUrl`; marketing paths use `localizedSiteUrl`. */
  isDocsPage: boolean;
}

/**
 * Built by hand instead of with the `sitemap` metadata route because Next.js
 * writes image entries before `lastmod`, which violates the sitemap schema and
 * makes Google Search Console reject the file. Standard elements must come
 * first, followed by the image extension.
 *
 * Docs inclusion rule: only the `/docs` landing (via `PUBLIC_PAGE_PATHS`) and
 * individual *public* docs pages (`publicDocsSitemapEntries()`, filtered to
 * `!isInternal`). `/docs/internal/*` is never emitted here.
 */
export function GET() {
  const marketingEntries: SitemapUrlEntry[] = PUBLIC_PAGE_PATHS.map((path) => {
    const page = PUBLIC_PAGES[path];
    return {
      path,
      priority: page.priority,
      changeFrequency: page.changeFrequency,
      updatedAt: page.updatedAt,
      isDocsPage: false,
    };
  });

  const docsEntries: SitemapUrlEntry[] = publicDocsSitemapEntries().map((entry) => ({
    path: entry.path,
    priority: entry.priority,
    changeFrequency: entry.changeFrequency,
    updatedAt: entry.updatedAt,
    isDocsPage: true,
  }));

  const allEntries = [...marketingEntries, ...docsEntries];

  const localizedUrl = (locale: (typeof locales)[number], entry: SitemapUrlEntry) =>
    entry.isDocsPage ? localizedDocsUrl(locale, entry.path) : localizedSiteUrl(locale, entry.path);

  const urls = allEntries
    .flatMap((entry) => locales.map((entryLocale) => ({ entry, entryLocale })))
    .map(({ entry, entryLocale }) => {
      const pageImages = entry.isDocsPage ? [] : (PUBLIC_PAGES[entry.path as (typeof PUBLIC_PAGE_PATHS)[number]]?.images ?? []);
      const images = pageImages
        .map(
          (image) =>
            `<image:image><image:loc>${escapeXml(absoluteSiteUrl(image))}</image:loc></image:image>`,
        )
        .join("");
      const alternates = [
        ...locales.map((locale) => ({ locale, hreflang: locale === "id" ? "id" : "en" })),
        { locale: "id" as (typeof locales)[number], hreflang: "x-default" },
      ]
        .map(
          ({ locale, hreflang }) =>
            `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(localizedUrl(locale, entry))}"/>`,
        )
        .join("");

      return [
        "<url>",
        `<loc>${escapeXml(localizedUrl(entryLocale, entry))}</loc>`,
        `<lastmod>${entry.updatedAt}</lastmod>`,
        `<changefreq>${entry.changeFrequency}</changefreq>`,
        `<priority>${entry.priority}</priority>`,
        alternates,
        images,
        "</url>",
      ].join("");
    })
    .join("");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    urls,
    "</urlset>",
  ].join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
