import type { Metadata } from "next";
import Link from "next/link";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { locales, type Locale } from "@/i18n/routing";
import { getTrackMeta, getTrackPages } from "@/lib/docs/manifest";
import { DocsInternalGate } from "@/components/docs/shell/internal-gate";
import { DocsBreadcrumbs } from "@/components/docs/shell/breadcrumbs";
import { localizeDocsHref } from "@/components/docs/shell/localize";
import { docsUiCopy } from "@/components/docs/shell/ui-copy";

export const dynamic = "force-dynamic";

interface InternalHubProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: InternalHubProps): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  const locale = requestedLocale as Locale;
  const session = await getAdminSession().catch(() => null);
  if (!session) {
    return {
      title: { absolute: "Internal | Tampiloka" },
      robots: { index: false, follow: false, nocache: true },
    };
  }
  const track = getTrackMeta("internal");
  return {
    title: { absolute: `${track.title[locale]} | Tampiloka` },
    description: track.description[locale],
    robots: { index: false, follow: false, nocache: true },
  };
}

export default async function InternalDocsHubPage({ params }: InternalHubProps) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  const locale = requestedLocale as Locale;
  setRequestLocale(locale);

  // Defense in depth: the internal layout already gates rendering, but the
  // page re-verifies before touching any internal metadata.
  const session = await getAdminSession().catch(() => null);
  if (!session) return <DocsInternalGate locale={locale} />;

  const copy = docsUiCopy(locale);
  const track = getTrackMeta("internal");
  const pages = getTrackPages("internal");

  return (
    <div className="docs__content">
      <DocsBreadcrumbs
        items={[
          { label: copy.docsHome, href: localizeDocsHref("/docs", locale) },
          { label: track.shortTitle[locale] },
        ]}
      />
      <h1 className="docs__title">{track.title[locale]}</h1>
      <p className="docs__summary">{track.description[locale]}</p>

      <div className="docs-directory">
        <section className="docs-directory__group" aria-label={track.title[locale]}>
          <ul className="docs-directory__list">
            {pages.map((page) => (
              <li key={page.slug}>
                <Link
                  href={localizeDocsHref(page.href, locale)}
                  className="docs-directory__row"
                >
                  <div className="min-w-0">
                    <div className="docs-directory__title">{page.title[locale]}</div>
                    <p className="docs-directory__summary">{page.summary[locale]}</p>
                  </div>
                  <span className="docs-directory__arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
