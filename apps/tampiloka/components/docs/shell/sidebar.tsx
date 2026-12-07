"use client";

import Link from "next/link";
import { Lock, Search, X } from "lucide-react";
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

      {/* Home link */}
      <Link
        href={localizeDocsHref("/docs", locale)}
        onClick={onNavigate}
        aria-current={isHomeActive ? "page" : undefined}
        className={`docs-nav__link mb-5 flex items-center px-2.5 py-1.5 text-sm transition ${
          isHomeActive
            ? "docs-nav__link--active rounded-r-lg rounded-l-none bg-[#edf6ee] font-semibold text-[#15803d] shadow-[inset_2px_0_0_#15803d]"
            : "rounded-lg font-medium text-[#36463d] hover:bg-[#edf6ee] hover:text-[#15241e]"
        }`}
      >
        <span className="docs-nav__link-label">{homeLabel}</span>
      </Link>

      <div className="docs-nav grid gap-6">
        {nav.map((track) => {
          if (track.locked) {
            return (
              <div key={track.id} className="border-t border-[#dfe5df] pt-4">
                <Link
                  href={localizeDocsHref("/docs/internal", locale)}
                  onClick={onNavigate}
                  className="docs-nav__link flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[0.8125rem] font-medium text-[#59665e] transition hover:bg-[#edf6ee] hover:text-[#15241e]"
                >
                  <Lock size={13} className="flex-none text-[#64706a]" aria-hidden="true" />
                  <span className="docs-nav__link-label">
                    {track.shortTitle} · {copy.internalLockedCta}
                  </span>
                </Link>
              </div>
            );
          }

          return (
            <section
              key={track.id}
              className={`docs-nav__group grid gap-1${
                track.isInternal ? " border-t border-[#dfe5df] pt-4" : ""
              }`}
              aria-label={track.title}
            >
              <h3 className="docs-nav__group-title m-0 mb-1 px-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-[#64706a]">
                {track.shortTitle}
              </h3>

              <ul className="m-0 grid list-none gap-0.5 p-0">
                {track.pages.map((page) => {
                  const isActive = page.track === activeTrack && page.slug === activeSlug;
                  return (
                    <li key={page.slug}>
                      <Link
                        href={page.href}
                        onClick={onNavigate}
                        aria-current={isActive ? "page" : undefined}
                        className={`docs-nav__link flex items-center px-2.5 py-1.5 text-sm transition ${
                          isActive
                            ? "docs-nav__link--active rounded-r-lg rounded-l-none bg-[#edf6ee] font-semibold text-[#15803d] shadow-[inset_2px_0_0_#15803d]"
                            : "rounded-lg font-medium text-[#36463d] hover:bg-[#edf6ee] hover:text-[#15241e]"
                        }${page.isInternal ? " docs-nav__link--internal" : ""}`}
                      >
                        <span className="docs-nav__link-label">{page.shortTitle}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </nav>
  );
}
