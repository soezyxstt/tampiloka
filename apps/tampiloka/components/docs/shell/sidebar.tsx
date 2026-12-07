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
                <h3 className="docs-nav__group-title docs-nav__group-toggle">
                  <span className="docs-nav__group-head">
                    <Icon aria-hidden="true" />
                    <span className="docs-nav__group-label">{track.shortTitle}</span>
                    <span className="docs-nav__badge docs-nav__badge--locked" title={copy.internalBadge}>
                      <Lock size={11} aria-hidden="true" />
                    </span>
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
                className="docs-nav__group-title docs-nav__group-toggle w-full cursor-pointer border-0 bg-transparent text-left"
                aria-expanded={!isCollapsed}
                onClick={() =>
                  setCollapsed((current) => ({ ...current, [track.id]: !isCollapsed }))
                }
              >
                <span className="docs-nav__group-head">
                  <Icon aria-hidden="true" />
                  <span className="docs-nav__group-label">{track.shortTitle}</span>
                  <ChevronDown
                    size={14}
                    aria-hidden="true"
                    className="docs-nav__group-chevron"
                    style={{
                      transform: isCollapsed ? "rotate(-90deg)" : "none",
                      transition: "transform 180ms ease",
                    }}
                  />
                </span>
                <span className="docs-nav__group-audience">{track.badge}</span>
              </button>

              {!isCollapsed ? (
                <ul className="m-0 grid list-none gap-0.5 p-0">
                  {track.pages.map((page) => {
                    const isActive = page.track === activeTrack && page.slug === activeSlug;
                    // The track group above already establishes the audience,
                    // so per-page KLIEN/POS pills are redundant noise in a
                    // narrow rail. Only a `demo-note` page keeps a pill.
                    const demoBadge = page.badges.find((badge) => badge.variant === "demo-note");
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
                          <span className="docs-nav__link-label">{page.shortTitle}</span>
                          {demoBadge ? (
                            <span className="docs-nav__badge docs-nav__badge--demo">Demo</span>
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
