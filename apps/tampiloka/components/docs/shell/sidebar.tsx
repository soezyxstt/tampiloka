"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Lock, Search, X } from "lucide-react";
import type { DocsNavTrack, DocsTrackId } from "@/lib/docs/registry";
import type { DocsLocale } from "@/lib/docs/types";
import { localizeDocsHref } from "./localize";
import { docsUiCopy } from "./ui-copy";

export interface DocsSidebarProps {
  nav: DocsNavTrack[];
  locale: DocsLocale;
  activeTrack: DocsTrackId | null;
  activeSlug: string | null;
  onNavigate?: () => void;
  onOpenSearch?: () => void;
}

export function DocsSidebar({
  nav,
  locale,
  activeTrack,
  activeSlug,
  onNavigate,
  onOpenSearch,
}: DocsSidebarProps) {
  const copy = docsUiCopy(locale);
  const homeLabel = locale === "id" ? "Beranda" : "Overview";
  const drawerTitle = locale === "id" ? "Dokumentasi" : "Documentation";
  const isHomeActive = !activeTrack;
  const docsRootHref = localizeDocsHref("/docs", locale);
  const internalHref = localizeDocsHref("/docs/internal", locale);

  // Vercel Docs style drill-down: one sidebar, two levels. Root level
  // (drilledTrackId === null) lists Beranda plus one row per track.
  // Drilled level lists only the pages of the selected track, with a
  // back row on top. The internal track is only drillable when the
  // server did not lock it (track.locked is the client projection of
  // isInternalAuthorized; locked tracks carry no pages at all).
  const resolveDrilledTrackId = (trackId: DocsTrackId | null): DocsTrackId | null => {
    if (!trackId) return null;
    const track = nav.find((item) => item.id === trackId);
    return track && !track.locked ? trackId : null;
  };

  const [drilledTrackId, setDrilledTrackId] = useState<DocsTrackId | null>(() =>
    resolveDrilledTrackId(activeTrack),
  );

  // Auto-sync with the route whenever the active track changes (adjust
  // state during render, same pattern as DocsShell): landing on
  // /docs/<track>/<slug> or /docs/internal opens that track drilled
  // down, landing back on /docs returns to the root level. Manual
  // drill-down and back clicks between route changes are preserved.
  const [previousActiveTrack, setPreviousActiveTrack] = useState(activeTrack);
  if (activeTrack !== previousActiveTrack) {
    setPreviousActiveTrack(activeTrack);
    setDrilledTrackId(resolveDrilledTrackId(activeTrack));
  }

  const drilledTrack = drilledTrackId
    ? (nav.find((track) => track.id === drilledTrackId) ?? null)
    : null;
  const effectiveDrilledTrack = drilledTrack && !drilledTrack.locked ? drilledTrack : null;

  const pageLinkClassName = (isActive: boolean) =>
    `docs-nav__link flex items-center px-2.5 py-1.5 text-sm transition ${
      isActive
        ? "docs-nav__link--active rounded-r-lg rounded-l-none bg-[#edf6ee] font-semibold text-[#15803d] shadow-[inset_2px_0_0_#15803d]"
        : "rounded-lg font-medium text-[#36463d] hover:bg-[#edf6ee] hover:text-[#15241e]"
    }`;

  return (
    <nav aria-label={locale === "id" ? "Navigasi dokumentasi" : "Docs navigation"}>
      {/* Mobile drawer top row */}
      <div className="mb-4 flex items-center justify-between border-b border-[#dfe5df] pb-3 min-[861px]:hidden">
        <span className="font-[family-name:var(--font-manrope)] text-base font-bold text-[#15241e]">
          {drawerTitle}
        </span>
        <button
          type="button"
          onClick={onNavigate}
          aria-label={copy.closeMenu}
          className="grid size-10 place-items-center rounded-full border border-[#dfe5df] bg-white text-[#36463d] transition hover:border-[#cddad0] hover:text-[#15241e]"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      {/* Desktop search trigger (hidden inside mobile drawer) */}
      {onOpenSearch ? (
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label={`${copy.searchTitle} (⌘K)`}
          className="mb-5 hidden h-10 w-full items-center justify-between gap-2 rounded-lg border border-[#dfe5df] bg-white px-3 text-sm text-[#59665e] transition hover:border-[#cddad0] hover:text-[#15241e] min-[861px]:flex"
        >
          <span className="inline-flex min-w-0 items-center gap-2">
            <Search size={15} className="flex-none text-[#64706a]" aria-hidden="true" />
            <span className="truncate">{copy.searchButton}</span>
          </span>
          <span
            className="flex-none font-mono text-[0.72rem] font-medium text-[#64706a]"
            aria-hidden="true"
          >
            ⌘K
          </span>
        </button>
      ) : null}

      {effectiveDrilledTrack ? (
        <div>
          <button
            type="button"
            onClick={() => setDrilledTrackId(null)}
            aria-label={copy.backToAllGuides}
            className="mb-2 flex w-full items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-left text-sm font-semibold text-[#15241e] transition hover:bg-[#edf6ee]"
          >
            <ChevronLeft size={16} className="flex-none text-[#59665e]" aria-hidden="true" />
            <span className="min-w-0 truncate">{effectiveDrilledTrack.shortTitle}</span>
          </button>

          <ul className="m-0 grid list-none gap-0.5 p-0">
            {effectiveDrilledTrack.isInternal ? (
              <li>
                <Link
                  href={internalHref}
                  onClick={onNavigate}
                  aria-current={
                    activeTrack === "internal" && !activeSlug ? "page" : undefined
                  }
                  className={pageLinkClassName(activeTrack === "internal" && !activeSlug)}
                >
                  <span className="docs-nav__link-label">{copy.internalOverview}</span>
                </Link>
              </li>
            ) : null}

            {effectiveDrilledTrack.pages.map((page) => {
              const isActive = page.track === activeTrack && page.slug === activeSlug;
              return (
                <li key={page.slug}>
                  <Link
                    href={page.href}
                    onClick={onNavigate}
                    aria-current={isActive ? "page" : undefined}
                    className={`${pageLinkClassName(isActive)}${
                      page.isInternal ? " docs-nav__link--internal" : ""
                    }`}
                  >
                    <span className="docs-nav__link-label">{page.shortTitle}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <div className="grid gap-0.5">
          <Link
            href={docsRootHref}
            onClick={onNavigate}
            aria-current={isHomeActive ? "page" : undefined}
            className={pageLinkClassName(isHomeActive)}
          >
            <span className="docs-nav__link-label">{homeLabel}</span>
          </Link>

          <ul className="m-0 grid list-none gap-0.5 p-0">
            {nav.map((track) => {
              if (track.locked) {
                return (
                  <li key={track.id} className="mt-3 border-t border-[#dfe5df] pt-3">
                    <Link
                      href={internalHref}
                      onClick={onNavigate}
                      className="docs-nav__link flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[0.8125rem] font-medium text-[#59665e] transition hover:bg-[#edf6ee] hover:text-[#15241e]"
                    >
                      <Lock size={13} className="flex-none text-[#64706a]" aria-hidden="true" />
                      <span className="docs-nav__link-label">
                        {track.shortTitle} · {copy.internalLockedCta}
                      </span>
                    </Link>
                  </li>
                );
              }

              return (
                <li key={track.id}>
                  <button
                    type="button"
                    data-docs-track={track.id}
                    onClick={() => setDrilledTrackId(track.id)}
                    className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm font-medium text-[#36463d] transition hover:bg-[#edf6ee] hover:text-[#15241e]"
                  >
                    <span className="min-w-0 truncate">{track.shortTitle}</span>
                    <ChevronRight
                      size={15}
                      className="flex-none text-[#64706a]"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
