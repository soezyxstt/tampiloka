import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/routing";
import {
  getAdjacentPages,
  getPageMeta,
  getPublicPages,
  getTrackMeta,
  type DocsTrackId,
} from "@/lib/docs/manifest";
import { getPublicDocsPage, isPublicDocsTrack } from "@/lib/docs/registry";
import { createDocsPageMetadata } from "@/lib/seo";
import { DocsVisual } from "@/components/docs/visuals";
import { DocsAdjacentNav } from "@/components/docs/shell/adjacent-nav";
import { DocsContentRenderer } from "@/components/docs/shell/content-renderer";
import { DocsPageHeader } from "@/components/docs/shell/page-header";

interface PublicDocsPageProps {
  params: Promise<{ locale: string; track: string; slug: string }>;
}

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getPublicPages().map((page) => ({ locale, track: page.track, slug: page.slug })),
  );
}

export async function generateMetadata({ params }: PublicDocsPageProps): Promise<Metadata> {
  const { locale: requestedLocale, track, slug } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  // Internal pages are strictly served by the gated internal/ subtree.
  if (track === "internal" || !isPublicDocsTrack(track)) notFound();
  const locale = requestedLocale as Locale;
  const meta = getPageMeta(track, slug);
  if (!meta || meta.isInternal) notFound();
  return createDocsPageMetadata({
    href: meta.href,
    locale,
    title: meta.title[locale],
    description: meta.summary[locale],
  });
}

export default async function PublicDocsPage({ params }: PublicDocsPageProps) {
  const { locale: requestedLocale, track: requestedTrack, slug } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  // Strict isolation: /docs/internal/* must never render through this route.
  if (requestedTrack === "internal") notFound();
  if (!isPublicDocsTrack(requestedTrack)) notFound();

  const locale = requestedLocale as Locale;
  setRequestLocale(locale);
  const track = requestedTrack as DocsTrackId;

  const meta = getPageMeta(track, slug);
  if (!meta || meta.isInternal) notFound();

  const content = getPublicDocsPage(track, slug, locale);
  if (!content) notFound();

  const adjacent = getAdjacentPages(track, slug, false);
  const trackMeta = getTrackMeta(track);

  return (
    <div className="docs__content">
      <DocsPageHeader locale={locale} meta={meta} track={trackMeta} content={content} />

      {content.leadVisual ? (
        <div style={{ marginTop: "2rem" }}>
          <DocsVisual visualId={content.leadVisual} locale={locale} />
        </div>
      ) : null}

      <DocsContentRenderer page={content} locale={locale} />

      <DocsAdjacentNav locale={locale} prev={adjacent.prev} next={adjacent.next} />
    </div>
  );
}
