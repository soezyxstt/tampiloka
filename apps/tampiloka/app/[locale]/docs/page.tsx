import type { Metadata } from "next";
import Link from "next/link";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Lock } from "lucide-react";
import { getAdminSession } from "@/lib/auth";
import { locales, type Locale } from "@/i18n/routing";
import { DOCS_TRACKS, getTrackPages } from "@/lib/docs/manifest";
import { LOCKED_INTERNAL_TRACK_DESCRIPTION } from "@/lib/docs/registry";
import { createPageMetadata } from "@/lib/seo";
import { localizeDocsHref } from "@/components/docs/shell/localize";

interface DocsLandingProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: DocsLandingProps): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  const locale = requestedLocale as Locale;
  return createPageMetadata({
    path: "/docs",
    locale,
    title: locale === "id" ? "Dokumentasi Tampiloka" : "Tampiloka Documentation",
    description:
      locale === "id"
        ? "Panduan produk dan operasional harian untuk pemilik, manajer, kasir, dan dapur."
        : "Product and daily operations guides for owners, managers, cashiers, and kitchen teams.",
    imageAlt: "Tampiloka",
  });
}

export default async function DocsLandingPage({ params }: DocsLandingProps) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  const locale = requestedLocale as Locale;
  setRequestLocale(locale);

  const session = await getAdminSession().catch(() => null);
  const isAdmin = Boolean(session);

  const publicTracks = DOCS_TRACKS.filter((track) => !track.isInternal);
  const internalTrack = DOCS_TRACKS.find((track) => track.id === "internal");
  const internalPages = isAdmin ? getTrackPages("internal") : [];

  return (
    <div className="docs__content">
      <h1 className="docs__title">
        {locale === "id" ? "Dokumentasi" : "Documentation"}
      </h1>
      <p className="docs__summary">
        {locale === "id"
          ? "Panduan produk dan operasional harian untuk pemilik, manajer, kasir, dan dapur."
          : "Product and daily operations guides for owners, managers, cashiers, and kitchen teams."}
      </p>

      <div className="docs-directory">
        {publicTracks.map((track) => {
          const pages = getTrackPages(track.id).filter((page) => !page.isInternal);
          return (
            <section
              key={track.id}
              className="docs-directory__group"
              aria-labelledby={`docs-track-${track.id}`}
            >
              <h2 id={`docs-track-${track.id}`} className="docs-directory__group-title">
                {track.shortTitle[locale]}
              </h2>
              <p className="docs-directory__group-desc">{track.description[locale]}</p>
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
          );
        })}

        {internalTrack ? (
          isAdmin ? (
            <section
              className="docs-directory__group"
              aria-labelledby="docs-track-internal"
            >
              <h2 id="docs-track-internal" className="docs-directory__group-title">
                {internalTrack.shortTitle[locale]}
              </h2>
              <p className="docs-directory__group-desc">{internalTrack.description[locale]}</p>
              <ul className="docs-directory__list">
                {internalPages.map((page) => (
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
          ) : (
            <div className="border-t border-[#dfe5df] pt-6 mt-2 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-sm text-[#59665e]">
                <Lock size={14} className="shrink-0 text-[#64706a]" aria-hidden="true" />
                <span className="font-medium text-[#15241e]">
                  {internalTrack.shortTitle[locale]}
                </span>
                <span>{LOCKED_INTERNAL_TRACK_DESCRIPTION[locale]}</span>
              </div>
              <Link
                href={localizeDocsHref("/docs/internal", locale)}
                className="text-sm font-medium text-[#15803d] hover:text-[#116d35] transition-colors"
              >
                {locale === "id" ? "Masuk admin" : "Admin sign in"}
              </Link>
            </div>
          )
        ) : null}
      </div>
    </div>
  );
}
