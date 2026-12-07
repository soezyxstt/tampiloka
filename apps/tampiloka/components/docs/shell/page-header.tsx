import type { DocsPageMeta, DocsTrackMeta } from "@/lib/docs/manifest";
import type { DocsLocale, DocsPageContent } from "@/lib/docs/types";
import { getTrackLandingHref } from "@/lib/docs/registry";
import { DocsBreadcrumbs } from "./breadcrumbs";
import { localizeDocsHref } from "./localize";
import { docsUiCopy } from "./ui-copy";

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
    month: "short",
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
          { label: track.shortTitle[locale], href: getTrackLandingHref(track.id, locale) },
        ]}
      />
      <h1 className="docs__title">{meta.title[locale]}</h1>
      <p className="docs__summary">{meta.summary[locale]}</p>

      <p className="docs-meta-line mt-4 flex flex-wrap items-center gap-x-2 border-t border-[#dfe5df] pt-3 text-[0.8125rem] text-[#64706a]">
        {meta.isInternal ? (
          <>
            <span>{copy.internalTab}</span>
            <span aria-hidden="true">·</span>
          </>
        ) : null}
        <span>
          {readingTime} {copy.readingTime}
        </span>
        {lastUpdated ? (
          <>
            <span aria-hidden="true">·</span>
            <span>
              {copy.lastUpdated}{" "}
              <time dateTime={lastUpdated}>{formatDate(lastUpdated, locale)}</time>
            </span>
          </>
        ) : null}
      </p>
    </header>
  );
}
