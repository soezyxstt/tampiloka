/**
 * Server-side docs registry — the strict public/internal boundary.
 *
 * SECURITY CONTRACT
 * - `getPublicDocsPage()` only ever reads the three public content modules
 *   and returns `null` for the `internal` track. It is safe to call from
 *   public routes.
 * - `getInternalDocsPage()` reads `INTERNAL_PAGES`. Call it ONLY inside
 *   `app/[locale]/docs/internal/` after `getAdminSession()` succeeds.
 * - `getVisibleDocsNavigation()` / `getDocsSearchIndex()` are the only
 *   navigation/search projections passed to client components. When
 *   `isInternalAuthorized === false` they contain NO internal page titles,
 *   summaries, keywords, or slugs — the internal track collapses to a
 *   single locked entry.
 *
 * This module imports every content module, so it must only be imported
 * from server components (routes/layouts), never from client components.
 * Client components receive already-filtered, serialized props.
 */

import {
  DOCS_TRACKS,
  getPageMeta,
  getTrackPages,
  type DocsPageMeta,
} from "./manifest";
import type {
  DocsLocale,
  DocsPageContent,
  DocsTrackId,
} from "./types";
import { GETTING_STARTED_PAGES } from "./content/getting-started";
import { OWNER_MANAGER_PAGES } from "./content/owner-manager";
import { CASHIER_KITCHEN_PAGES } from "./content/cashier-kitchen";
import { INTERNAL_PAGES } from "./content/internal";
import { localizeDocsHref } from "@/components/docs/shell/localize";

export { localizeDocsHref } from "@/components/docs/shell/localize";
export type { DocsLocale, DocsPageContent, DocsPageMeta, DocsTrackId } from "./types";

export const PUBLIC_DOCS_TRACK_IDS: DocsTrackId[] = [
  "getting-started",
  "owner-manager",
  "cashier-kitchen",
];

/**
 * Generic description shown for the locked internal track to
 * unauthenticated visitors. Never leak the real internal track
 * description (or any internal titles/summaries) on public surfaces.
 */
export const LOCKED_INTERNAL_TRACK_DESCRIPTION: Record<DocsLocale, string> = {
  id: "Akses terbatas untuk tim internal Tampiloka. Masuk dengan akun admin untuk membuka panduan internal.",
  en: "Restricted to the Tampiloka internal team. Sign in with an allowlisted admin account to view internal guides.",
};

type LocalePageMap = Record<DocsLocale, Record<string, DocsPageContent>>;

const PUBLIC_CONTENT_BY_TRACK: Record<Exclude<DocsTrackId, "internal">, LocalePageMap> = {
  "getting-started": GETTING_STARTED_PAGES,
  "owner-manager": OWNER_MANAGER_PAGES,
  "cashier-kitchen": CASHIER_KITCHEN_PAGES,
};

export function isDocsLocale(value: string): value is DocsLocale {
  return value === "id" || value === "en";
}

export function isPublicDocsTrack(value: string): value is Exclude<DocsTrackId, "internal"> {
  return value === "getting-started" || value === "owner-manager" || value === "cashier-kitchen";
}

export function isDocsTrackId(value: string): value is DocsTrackId {
  return isPublicDocsTrack(value) || value === "internal";
}

/**
 * Public page content by track + slug + locale.
 * Returns `null` for `internal`, unknown tracks, unknown slugs, and any
 * slug whose manifest entry is missing or marked internal.
 */
export function getPublicDocsPage(
  track: string,
  slug: string,
  locale: DocsLocale,
): DocsPageContent | null {
  if (track === "internal" || !isPublicDocsTrack(track)) return null;
  const meta = getPageMeta(track, slug);
  if (!meta || meta.isInternal) return null;
  return PUBLIC_CONTENT_BY_TRACK[track][locale]?.[slug] ?? null;
}

/**
 * Internal page content by slug + locale.
 * ONLY call from `app/[locale]/docs/internal/` after verifying
 * `await getAdminSession()` — never from public routes.
 */
export function getInternalDocsPage(
  slug: string,
  locale: DocsLocale,
): DocsPageContent | null {
  const meta = getPageMeta("internal", slug);
  if (!meta || !meta.isInternal) return null;
  const pages: LocalePageMap = INTERNAL_PAGES;
  return pages[locale]?.[slug] ?? null;
}

/* ── Serializable projections for client components ────────────────────── */

export interface DocsNavPage {
  slug: string;
  track: DocsTrackId;
  title: string;
  shortTitle: string;
  href: string;
  isInternal: boolean;
  badges: Array<{ label: string; variant: DocsPageMeta["badges"][number]["variant"] }>;
}

export interface DocsNavTrack {
  id: DocsTrackId;
  title: string;
  shortTitle: string;
  description: string;
  badge: string;
  icon: string;
  isInternal: boolean;
  /** True only for the internal track when the visitor is not authorized. */
  locked: boolean;
  pages: DocsNavPage[];
}

export interface DocsSearchEntry {
  slug: string;
  track: DocsTrackId;
  title: string;
  summary: string;
  keywords: string[];
  href: string;
  trackTitle: string;
  isInternal: boolean;
}

function toNavPage(meta: DocsPageMeta, locale: DocsLocale): DocsNavPage {
  return {
    slug: meta.slug,
    track: meta.track,
    title: meta.title[locale],
    shortTitle: meta.shortTitle[locale],
    href: localizeDocsHref(meta.href, locale),
    isInternal: meta.isInternal,
    badges: meta.badges.map((badge) => ({
      label: badge.label[locale],
      variant: badge.variant,
    })),
  };
}

/**
 * Sidebar navigation for `locale`. Unauthenticated visitors get the
 * internal track as a locked group with an empty `pages` array — no
 * internal slugs, titles, or summaries leave the server.
 */
export function getVisibleDocsNavigation(
  locale: DocsLocale,
  isInternalAuthorized: boolean,
): DocsNavTrack[] {
  return DOCS_TRACKS.map((track) => {
    const locked = track.isInternal && !isInternalAuthorized;
    const pages = locked
      ? []
      : getTrackPages(track.id)
          .filter((page) => isInternalAuthorized || !page.isInternal)
          .map((page) => toNavPage(page, locale));
    return {
      id: track.id,
      title: track.title[locale],
      shortTitle: track.shortTitle[locale],
      description: locked
        ? LOCKED_INTERNAL_TRACK_DESCRIPTION[locale]
        : track.description[locale],
      badge: track.badge[locale],
      icon: track.icon,
      isInternal: track.isInternal,
      locked,
      pages,
    };
  });
}

/**
 * Search index for the ⌘K modal. Internal entries are included only when
 * the server has verified an admin session (`isInternalAuthorized`).
 */
export function getDocsSearchIndex(
  locale: DocsLocale,
  isInternalAuthorized: boolean,
): DocsSearchEntry[] {
  const trackTitleById = new Map(DOCS_TRACKS.map((track) => [track.id, track.title[locale]]));
  const entries: DocsSearchEntry[] = [];
  for (const track of DOCS_TRACKS) {
    if (track.isInternal && !isInternalAuthorized) continue;
    for (const page of getTrackPages(track.id)) {
      if (page.isInternal && !isInternalAuthorized) continue;
      entries.push({
        slug: page.slug,
        track: page.track,
        title: page.title[locale],
        summary: page.summary[locale],
        keywords: page.keywords[locale],
        href: localizeDocsHref(page.href, locale),
        trackTitle: trackTitleById.get(page.track) ?? page.track,
        isInternal: page.isInternal,
      });
    }
  }
  return entries;
}

/** Localized href of the first page of a track (track cards / breadcrumbs). */
export function getTrackLandingHref(track: DocsTrackId, locale: DocsLocale): string {
  if (track === "internal") return localizeDocsHref("/docs/internal", locale);
  const first = getTrackPages(track).find((page) => !page.isInternal);
  return localizeDocsHref(first?.href ?? `/docs/${track}`, locale);
}
