"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Lock } from "lucide-react";
import type { DocsNavTrack, DocsTrackId } from "@/lib/docs/registry";
import type { DocsLocale } from "@/lib/docs/types";
import { localizeDocsHref } from "./localize";
import { DOCS_TRACK_ICONS } from "./track-icons";
import { docsUiCopy } from "./ui-copy";

export interface DocsSidebarProps {
  nav: DocsNavTrack[];
  locale: DocsLocale;
  activeTrack: DocsTrackId | null;
  activeSlug: string | null;
  /** Role filter from the utility bar; `"all"` shows every visible group. */
  activeFilter: DocsTrackId | "all";
  onNavigate?: () => void;
}

export function DocsSidebar({
  nav,
  locale,
  activeTrack,
  activeSlug,
  activeFilter,
  onNavigate,
}: DocsSidebarProps) {
  const copy = docsUiCopy(locale);
  const [collapsed, setCollapsed] = useState<Partial<Record<DocsTrackId, boolean>>>({});

  // Keep the group containing the current page expanded when the route
  // changes (React's adjust-state-during-render pattern, not an effect).
  const [previousActiveTrack, setPreviousActiveTrack] = useState(activeTrack);
  if (activeTrack !== previousActiveTrack) {
    setPreviousActiveTrack(activeTrack);
    if (activeTrack) {
      setCollapsed((current) => ({ ...current, [activeTrack]: false }));
    }
  }

  const visibleTracks = nav.filter(
    (track) => activeFilter === "all" || track.id === activeFilter,
  );

  return (
    <nav aria-label={locale === "id" ? "Navigasi dokumentasi" : "Docs navigation"}>
      <Link
        href={localizeDocsHref("/docs", locale)}
        onClick={onNavigate}
        className="docs-nav__link"
        aria-current={!activeTrack ? "page" : undefined}
        style={{ marginBottom: "1rem", fontWeight: 600 }}
      >
        {copy.docsHome}
      </Link>

      <div className="docs-nav">
        {visibleTracks.map((track) => {
          const Icon = DOCS_TRACK_ICONS[track.id];
          const isCollapsed = collapsed[track.id] ?? false;

          if (track.locked) {
            return (
              <section key={track.id} className="docs-nav__group" aria-label={track.title}>
                <h3 className="docs-nav__group-title">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon aria-hidden="true" />
                    {track.shortTitle}
                  </span>
                  <span className="docs-nav__badge">
                    <Lock size={10} aria-label={copy.internalBadge} /> 🔒
                  </span>
                </h3>
                <Link
                  href={localizeDocsHref("/docs/internal", locale)}
                  onClick={onNavigate}
                  className="docs-card"
                  style={{ borderStyle: "dashed", padding: "0.9rem 1rem" }}
                >
                  <span className="docs-card__icon" aria-hidden="true">
                    <Lock size={16} />
                  </span>
                  <span className="docs-card__title" style={{ fontSize: "0.9rem" }}>
                    {copy.internalLockedTitle} 🔒 — {copy.internalLockedCta}
                  </span>
                  <span className="docs-card__description" style={{ fontSize: "0.8125rem" }}>
                    {copy.internalLockedBody}
                  </span>
                </Link>
              </section>
            );
          }

          return (
            <section key={track.id} className="docs-nav__group" aria-label={track.title}>
              <button
                type="button"
                className="docs-nav__group-title w-full cursor-pointer border-0 bg-transparent text-left"
                aria-expanded={!isCollapsed}
                onClick={() =>
                  setCollapsed((current) => ({ ...current, [track.id]: !isCollapsed }))
                }
              >
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <Icon aria-hidden="true" />
                  <span className="truncate">{track.shortTitle}</span>
                </span>
                <span className="inline-flex flex-none items-center gap-1">
                  <span className="docs-nav__badge" title={track.badge}>
                    {track.badge}
                  </span>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    style={{
                      transform: isCollapsed ? "rotate(-90deg)" : "none",
                      transition: "transform 180ms ease",
                    }}
                  />
                </span>
              </button>

              {!isCollapsed ? (
                <ul className="m-0 grid list-none gap-0.5 p-0">
                  {track.pages.map((page) => {
                    const isActive = page.track === activeTrack && page.slug === activeSlug;
                    return (
                      <li key={page.slug}>
                        <Link
                          href={page.href}
                          onClick={onNavigate}
                          aria-current={isActive ? "page" : undefined}
                          className={`docs-nav__link${isActive ? " docs-nav__link--active" : ""}${
                            page.isInternal ? " docs-nav__link--internal" : ""
                          }`}
                        >
                          <span>{page.shortTitle}</span>
                          {page.isInternal ? (
                            <span className="docs-nav__badge">🔒</span>
                          ) : page.badges[0] ? (
                            <span className="docs-nav__badge">{page.badges[0].label}</span>
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </section>
          );
        })}
      </div>
    </nav>
  );
}
