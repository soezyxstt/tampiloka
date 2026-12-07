import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { DocsPageMeta } from "@/lib/docs/manifest";
import type { DocsLocale } from "@/lib/docs/types";
import { localizeDocsHref } from "./localize";
import { docsUiCopy } from "./ui-copy";

export interface DocsAdjacentNavProps {
  locale: DocsLocale;
  prev?: DocsPageMeta;
  next?: DocsPageMeta;
}

export function DocsAdjacentNav({ locale, prev, next }: DocsAdjacentNavProps) {
  const copy = docsUiCopy(locale);
  if (!prev && !next) return null;

  return (
    <nav className="docs-adjacent" aria-label={locale === "id" ? "Navigasi antarhalaman dokumentasi" : "Docs pagination"}>
      {prev ? (
        <Link
          href={localizeDocsHref(prev.href, locale)}
          className="docs-adjacent__link docs-adjacent__link--prev"
          rel="prev"
        >
          <span className="docs-adjacent__direction inline-flex items-center gap-1.5">
            <ArrowLeft size={13} aria-hidden="true" />
            {copy.previousPage}
          </span>
          <span className="docs-adjacent__label">{prev.title[locale]}</span>
        </Link>
      ) : (
        <span className="docs-adjacent__link docs-adjacent__link--prev docs-adjacent__link--empty" aria-hidden="true" />
      )}

      {next ? (
        <Link
          href={localizeDocsHref(next.href, locale)}
          className="docs-adjacent__link docs-adjacent__link--next"
          rel="next"
        >
          <span className="docs-adjacent__direction inline-flex items-center gap-1.5">
            {copy.nextPage}
            <ArrowRight size={13} aria-hidden="true" />
          </span>
          <span className="docs-adjacent__label">{next.title[locale]}</span>
        </Link>
      ) : (
        <span className="docs-adjacent__link docs-adjacent__link--next docs-adjacent__link--empty" aria-hidden="true" />
      )}
    </nav>
  );
}
