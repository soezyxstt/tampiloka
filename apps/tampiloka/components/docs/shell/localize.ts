import type { DocsLocale } from "@/lib/docs/types";

/**
 * Build a locale-correct href for the docs portal without going through
 * `toLocalizedHref()` (which throws for dynamic `/docs/[track]/[slug]`
 * paths that are not exact keys of the next-intl pathname table).
 *
 * Canonical docs hrefs are unprefixed (`/docs/...`). With
 * `localePrefix: "as-needed"` the default locale (`id`) has no prefix and
 * `en` is prefixed with `/en`. Query string and hash are preserved.
 */
export function localizeDocsHref(href: string, locale: DocsLocale): string {
  if (!href) return href;
  if (
    href.startsWith("#") ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("//") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return href;
  }

  const suffixIndex = href.search(/[?#]/);
  const rawPathname = suffixIndex === -1 ? href : href.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? "" : href.slice(suffixIndex);

  // Normalize: strip an existing locale prefix so re-localizing is idempotent.
  const pathname =
    rawPathname === "/en" || rawPathname === "/id"
      ? "/"
      : rawPathname.startsWith("/en/")
        ? rawPathname.slice(3)
        : rawPathname.startsWith("/id/")
          ? rawPathname.slice(3)
          : rawPathname;

  if (locale === "id") return `${pathname}${suffix}`;
  return `${pathname === "/" ? "/en" : `/en${pathname}`}${suffix}`;
}

/** Canonical href for a docs track landing target (its first page is linked from pages). */
export function docsTrackHref(track: string, locale: DocsLocale): string {
  return localizeDocsHref(track === "internal" ? "/docs/internal" : `/docs/${track}`, locale);
}
