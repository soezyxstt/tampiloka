import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { locales, type Locale } from "@/i18n/routing";
import {
  getAdjacentPages,
  getPageMeta,
  getTrackMeta,
} from "@/lib/docs/manifest";
import { getInternalDocsPage } from "@/lib/docs/registry";
import { DocsAdjacentNav } from "@/components/docs/shell/adjacent-nav";
import { DocsContentRenderer } from "@/components/docs/shell/content-renderer";
import { DocsInternalGate } from "@/components/docs/shell/internal-gate";
import { DocsPageHeader } from "@/components/docs/shell/page-header";
import { DocsVisual } from "@/components/docs/visuals";

export const dynamic = "force-dynamic";

interface InternalDocsPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: InternalDocsPageProps): Promise<Metadata> {
  const { locale: requestedLocale, slug } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  const locale = requestedLocale as Locale;
  // Fail closed: without a verified admin session, metadata must not leak
  // the internal page's manifest title/summary into the document head.
  const session = await getAdminSession().catch(() => null);
  if (!session) {
    return {
      title: { absolute: "Internal | Tampiloka" },
      robots: { index: false, follow: false, nocache: true },
    };
  }
  const meta = getPageMeta("internal", slug);
  if (!meta) {
    return {
      title: { absolute: "Internal | Tampiloka" },
      robots: { index: false, follow: false, nocache: true },
    };
  }
  return {
    title: { absolute: `${meta.title[locale]} | Tampiloka` },
    description: meta.summary[locale],
    robots: { index: false, follow: false, nocache: true },
  };
}

export default async function InternalDocsArticlePage({ params }: InternalDocsPageProps) {
  const { locale: requestedLocale, slug } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  const locale = requestedLocale as Locale;
  setRequestLocale(locale);

  // Verify the admin session BEFORE reading any internal content.
  const session = await getAdminSession().catch(() => null);
  if (!session) return <DocsInternalGate locale={locale} />;

  const meta = getPageMeta("internal", slug);
  if (!meta || !meta.isInternal) notFound();

  const content = getInternalDocsPage(slug, locale);
  if (!content) notFound();

  const adjacent = getAdjacentPages("internal", slug, true);
  const trackMeta = getTrackMeta("internal");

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
