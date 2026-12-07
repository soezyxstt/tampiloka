"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Lock, Menu, Search, X } from "lucide-react";
import type { DocsNavTrack, DocsSearchEntry, DocsTrackId } from "@/lib/docs/registry";
import type { DocsLocale } from "@/lib/docs/types";
import { DocsSidebar } from "./sidebar";
import { DocsSearchModal } from "./search-modal";
import { DocsToc } from "./toc";
import { DOCS_TRACK_ICONS } from "./track-icons";
import { docsUiCopy } from "./ui-copy";

export const DOCS_SEARCH_OPEN_EVENT = "tampiloka:docs-open-search";

export interface DocsShellProps {
  children: ReactNode;
  locale: DocsLocale;
  nav: DocsNavTrack[];
  searchIndex: DocsSearchEntry[];
  isInternalAuthorized: boolean;
}

function parseDocsRoute(pathname: string | null): {
  track: DocsTrackId | null;
  slug: string | null;
} {
  if (!pathname) return { track: null, slug: null };
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] === "en" || segments[0] === "id") segments.shift();
  // Expected shapes: docs | docs/[track]/[slug] | docs/internal | docs/internal/[slug]
  if (segments[0] !== "docs") return { track: null, slug: null };
  if (segments.length === 1) return { track: null, slug: null };
  if (segments[1] === "internal") {
    return { track: "internal", slug: segments[2] ?? null };
  }
  const track = segments[1] as DocsTrackId;
  return { track, slug: segments[2] ?? null };
}

/** Client trigger used by the landing hero / server pages to open ⌘K search. */
export function openDocsSearch() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(DOCS_SEARCH_OPEN_EVENT));
  }
}

export function DocsShell({ children, locale, nav, searchIndex }: DocsShellProps) {
  // Note: `isInternalAuthorized` is already baked into the server-built
  // `nav` / `searchIndex` props (locked internal group, filtered search),
  // so the shell never needs to branch on internal content client-side.
  const copy = docsUiCopy(locale);
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [roleFilter, setRoleFilter] = useState<DocsTrackId | "all">("all");

  const { track: activeTrack, slug: activeSlug } = useMemo(
    () => parseDocsRoute(pathname),
    [pathname],
  );

  // Close the mobile sidebar whenever the route changes
  // (adjust-state-during-render pattern; also runs on first mount as a no-op).
  const [previousPathname, setPreviousPathname] = useState(pathname);
  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setSidebarOpen(false);
  }

  // ⌘K / Ctrl-K toggles search, "tampiloka:docs-open-search" opens it.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((current) => !current);
      }
    }
    function onOpenEvent() {
      setSearchOpen(true);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(DOCS_SEARCH_OPEN_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(DOCS_SEARCH_OPEN_EVENT, onOpenEvent);
    };
  }, []);

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  const currentTrackTitle =
    nav.find((track) => track.id === activeTrack)?.shortTitle ?? copy.docsHome;

  return (
    <>
      {/* ── Top utility bar: role filter tabs + search + mobile toggle ── */}
      {/* Static (not sticky): the sidebar/TOC rails already stick at
          --docs-header-height per docs.css; a second sticky bar at the same
          offset would overlap them while scrolling. */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center gap-2 px-4 py-2.5 sm:gap-3 sm:px-6">
          <button
            type="button"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-900 transition hover:border-emerald-300 hover:text-emerald-700 max-[860px]:inline-flex min-[861px]:hidden"
            aria-expanded={sidebarOpen}
            aria-controls="docs-sidebar"
            aria-label={sidebarOpen ? copy.closeMenu : copy.openMenu}
            onClick={() => setSidebarOpen((current) => !current)}
          >
            {sidebarOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            {copy.menu}
          </button>

          <div
            role="tablist"
            aria-label={copy.roleFilterLabel}
            className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={roleFilter === "all"}
              onClick={() => setRoleFilter("all")}
              className={`inline-flex min-h-9 items-center rounded-full px-3 text-[0.8125rem] font-semibold transition ${
                roleFilter === "all"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"
              }`}
            >
              {copy.allRoles}
            </button>
            {nav.map((track) => {
              const Icon = DOCS_TRACK_ICONS[track.id];
              const selected = roleFilter === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setRoleFilter(track.id)}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] font-semibold transition ${
                    selected
                      ? track.isInternal
                        ? "bg-slate-900 text-white"
                        : "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"
                  }`}
                >
                  <Icon size={13} aria-hidden="true" />
                  {copy.trackTabs[track.id] ?? track.shortTitle}
                  {track.isInternal ? (
                    track.locked ? (
                      <Lock size={11} aria-hidden="true" />
                    ) : (
                      <span aria-hidden="true">🔒</span>
                    )
                  ) : null}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex min-h-10 flex-none items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-500 transition hover:border-emerald-300 hover:bg-white hover:text-slate-900"
            aria-label={`${copy.searchTitle} (⌘K)`}
          >
            <Search size={16} aria-hidden="true" />
            <span className="hidden sm:inline">{copy.searchButton}</span>
            <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[0.65rem] font-semibold text-slate-500 md:inline">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>

      {/* Mobile sidebar backdrop */}
      {sidebarOpen ? (
        <button
          type="button"
          aria-label={copy.closeMenu}
          className="fixed inset-0 z-30 cursor-default bg-slate-950/40 min-[861px]:hidden"
          onClick={closeSidebar}
        />
      ) : null}

      <div className="docs__layout">
        <aside
          id="docs-sidebar"
          className={`docs__sidebar${sidebarOpen ? " docs__sidebar--open" : ""}`}
          aria-label={locale === "id" ? "Navigasi dokumentasi" : "Docs navigation"}
        >
          <DocsSidebar
            nav={nav}
            locale={locale}
            activeTrack={activeTrack}
            activeSlug={activeSlug}
            activeFilter={roleFilter}
            onNavigate={closeSidebar}
          />
        </aside>

        <div className="docs__main">
          <div className="docs__mobilebar" style={{ margin: "-0.5rem -1.25rem 1rem" }}>
            <span className="docs__mobilebar-title">{currentTrackTitle}</span>
          </div>
          {children}
        </div>

        <aside className="docs__toc" aria-label={copy.onThisPage}>
          <DocsToc locale={locale} />
        </aside>
      </div>

      <DocsSearchModal
        key={searchOpen ? "docs-search-open" : "docs-search-closed"}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        entries={searchIndex}
        locale={locale}
        activeTrack={roleFilter}
      />
    </>
  );
}
