import { Clock } from "lucide-react";
import type { DocsPageMeta, DocsTrackMeta } from "@/lib/docs/manifest";
import type { DocsLocale, DocsPageContent } from "@/lib/docs/types";
import { DocsBreadcrumbs } from "./breadcrumbs";
import { localizeDocsHref } from "./localize";
import { docsUiCopy } from "./ui-copy";
import { getTrackLandingHref } from "@/lib/docs/registry";

export interface DocsPageHeaderProps {
  locale: DocsLocale;
  meta: DocsPageMeta;
  track: DocsTrackMeta;
  content?: DocsPageContent;
}

function formatDate(isoDate: string, locale: DocsLocale): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function DocsPageHeader({ locale, meta, track, content }: DocsPageHeaderProps) {
  const copy = docsUiCopy(locale);
  const readingTime = content?.readingTimeMinutes ?? meta.readingTimeMinutes;
  const lastUpdated = content?.lastUpdated;

  return (
    <header>
      <DocsBreadcrumbs
        items={[
          { label: copy.docsHome, href: localizeDocsHref("/docs", locale) },
          { label: track.title[locale], href: getTrackLandingHref(track.id, locale) },
          { label: meta.title[locale] },
        ]}
      />
      <p className="docs__eyebrow">
        {track.badge[locale]}
        {meta.isInternal ? ` · ${copy.internalBadge}` : ""}
      </p>
      <h1 className="docs__title">{meta.title[locale]}</h1>
      <p className="docs__summary">{meta.summary[locale]}</p>

      {meta.badges.length > 0 ? (
        <div className="docs__badges">
          {meta.badges.map((badge) => (
            <span key={badge.variant} className={`docs-badge docs-badge--${badge.variant}`}>
              {badge.label[locale]}
            </span>
          ))}
          {meta.isInternal && !meta.badges.some((badge) => badge.variant === "internal") ? (
            <span className="docs-badge docs-badge--internal">🔒 Internal</span>
          ) : null}
        </div>
      ) : null}

      <div className="docs__meta">
        <span className="docs-badge" aria-label={`${copy.readingTime}`}>
          <Clock size={12} aria-hidden="true" />
          {readingTime} {copy.readingTime}
        </span>
        {lastUpdated ? (
          <span>
            {copy.lastUpdated}:{" "}
            <time dateTime={lastUpdated}>{formatDate(lastUpdated, locale)}</time>
          </span>
        ) : null}
        <span>{track.shortTitle[locale]}</span>
      </div>
    </header>
  );
}
