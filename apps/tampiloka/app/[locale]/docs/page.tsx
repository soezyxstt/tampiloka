import type { Metadata } from "next";
import Link from "next/link";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, Lock } from "lucide-react";
import { getAdminSession } from "@/lib/auth";
import { locales, type Locale } from "@/i18n/routing";
import { DOCS_TRACKS, getTrackPages } from "@/lib/docs/manifest";
import {
  LOCKED_INTERNAL_TRACK_DESCRIPTION,
  getTrackLandingHref,
} from "@/lib/docs/registry";
import { createPageMetadata } from "@/lib/seo";
import { DocsVisual } from "@/components/docs/visuals";
import { DocsBreadcrumbs } from "@/components/docs/shell/breadcrumbs";
import { DocsSearchTrigger } from "@/components/docs/shell/search-trigger";
import { DOCS_TRACK_ICONS } from "@/components/docs/shell/track-icons";
import { localizeDocsHref } from "@/components/docs/shell/localize";
import { docsUiCopy } from "@/components/docs/shell/ui-copy";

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
    title: locale === "id" ? "Dokumentasi" : "Docs",
    description:
      locale === "id"
        ? "Dokumentasi Tampiloka: mulai & gambaran produk, panduan owner & manager, kasir & dapur, serta referensi internal tim."
        : "Tampiloka documentation: getting started & product overview, owner & manager guides, cashier & kitchen, and internal team reference.",
    imageAlt: "Tampiloka",
  });
}

export default async function DocsLandingPage({ params }: DocsLandingProps) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  const locale = requestedLocale as Locale;
  setRequestLocale(locale);
  const copy = docsUiCopy(locale);

  const session = await getAdminSession().catch(() => null);
  const isInternalAuthorized = Boolean(session);

  const publicTracks = DOCS_TRACKS.filter((track) => !track.isInternal);
  const internalTrack = DOCS_TRACKS.find((track) => track.id === "internal");
  const quickStartPages = publicTracks
    .map((track) => getTrackPages(track.id)[0])
    .filter(Boolean);

  return (
    <div className="docs__content">
      <DocsBreadcrumbs items={[{ label: copy.docsHome }]} />

      <p className="docs__eyebrow">{copy.docsHome} Tampiloka</p>
      <h1 className="docs__title">
        {locale === "id" ? "Semua yang perlu Anda tahu, per peran." : "Everything you need, by role."}
      </h1>
      <p className="docs__summary">
        {locale === "id"
          ? "Panduan resmi Tampiloka untuk pemilik, manager, kasir, dan dapur — dari gambaran produk hingga alur operasional harian. Pilih jalur Anda, atau cari panduan dengan ⌘K."
          : "The official Tampiloka guides for owners, managers, cashiers, and kitchen teams — from product overview to daily operations. Pick your path, or search guides with ⌘K."}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <DocsSearchTrigger locale={locale} />
        <span className="text-sm text-slate-500">
          {locale === "id"
            ? "Tekan Ctrl/⌘ + K dari mana saja di halaman dokumentasi."
            : "Press Ctrl/⌘ + K anywhere on the docs pages."}
        </span>
      </div>

      {/* ── Interactive 4-track role cards ── */}
      <div className="docs-tracks" role="list">
        {DOCS_TRACKS.map((track) => {
          const Icon = DOCS_TRACK_ICONS[track.id];
          const pages = getTrackPages(track.id).filter((page) => !page.isInternal || isInternalAuthorized);
          const totalMinutes = getTrackPages(track.id).reduce(
            (sum, page) => sum + page.readingTimeMinutes,
            0,
          );
          const href =
            track.id === "internal"
              ? localizeDocsHref("/docs/internal", locale)
              : getTrackLandingHref(track.id, locale);
          const locked = track.isInternal && !isInternalAuthorized;
          return (
            <Link
              key={track.id}
              href={href}
              role="listitem"
              className={`docs-track-card${track.isInternal ? " docs-track-card--internal" : ""}`}
            >
              <span className="docs-track-card__icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <span className="docs-badge docs-card__badge">
                {track.badge[locale]}
                {track.isInternal ? " 🔒" : ""}
              </span>
              <h2 className="docs-track-card__title">{track.title[locale]}</h2>
              <p className="docs-track-card__description">
                {locked
                  ? LOCKED_INTERNAL_TRACK_DESCRIPTION[locale]
                  : track.description[locale]}
              </p>
              <span className="docs-track-card__meta inline-flex items-center gap-2">
                {locked ? (
                  <>
                    <Lock size={13} aria-hidden="true" />
                    {copy.internalLockedCta}
                  </>
                ) : (
                  <>
                    {pages.length}{" "}
                    {locale === "id" ? "panduan" : "guides"} · ±{totalMinutes}{" "}
                    {copy.minutesUnit}
                    <ArrowRight size={13} aria-hidden="true" />
                  </>
                )}
              </span>
            </Link>
          );
        })}
      </div>

      {!isInternalAuthorized && internalTrack ? (
        <div className="docs-internal-banner" role="note" style={{ marginTop: "1.5rem" }}>
          <Lock aria-hidden="true" />
          <p>
            <strong>{copy.internalLockedTitle} 🔒.</strong> {copy.internalLockedBody}{" "}
            <Link
              href={localizeDocsHref("/docs/internal", locale)}
              style={{ fontWeight: 600, textDecoration: "underline" }}
            >
              {copy.internalLockedCta}
            </Link>
          </p>
        </div>
      ) : null}

      {/* ── Quick-start visual overview ── */}
      <section id="quick-start" className="docs-section" data-docs-section aria-labelledby="docs-quickstart-heading">
        <p className="docs-section__eyebrow">{copy.quickStart}</p>
        <h2 id="docs-quickstart-heading" className="docs-section__heading" data-docs-heading>
          {locale === "id" ? "Gambaran cepat sistem Tampiloka" : "Tampiloka system at a glance"}
        </h2>
        <DocsVisual
          visualId="system-architecture"
          locale={locale}
          title={locale === "id" ? "Arsitektur sistem Tampiloka" : "Tampiloka system architecture"}
        />
        <p className="docs-paragraph">
          {locale === "id"
            ? "Mulai dari gambaran produk dan arsitektur multi-tenant, lalu ikuti jalur sesuai peran Anda:"
            : "Start with the product overview and multi-tenant architecture, then follow the path for your role:"}
        </p>
        <ol className="docs-steps__list" style={{ marginTop: "1rem" }}>
          {quickStartPages.map((page, index) => (
            <li key={page.slug} className="docs-step">
              <span className="docs-step__index" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <div className="docs-step__head">
                  <Link
                    href={localizeDocsHref(page.href, locale)}
                    className="docs-step__title"
                    style={{ textDecoration: "none" }}
                  >
                    {page.title[locale]}
                  </Link>
                  <span className="docs-step__badge inline-flex items-center gap-1">
                    <Clock size={11} aria-hidden="true" />
                    {page.readingTimeMinutes} {copy.minutesUnit}
                  </span>
                </div>
                <p className="docs-step__description">{page.summary[locale]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
