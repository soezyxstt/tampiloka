"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Menu, Search } from "lucide-react";
import type { DocsNavTrack, DocsSearchEntry, DocsTrackId } from "@/lib/docs/registry";
import type { DocsLocale } from "@/lib/docs/types";
import { DocsSidebar } from "./sidebar";
import { DocsSearchModal } from "./search-modal";
import { DocsToc } from "./toc";
import { docsUiCopy } from "./ui-copy";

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

export function DocsShell({ children, locale, nav, searchIndex }: DocsShellProps) {
  // Note: `isInternalAuthorized` is already baked into the server-built
  // `nav` / `searchIndex` props (locked internal group, filtered search),
  // so the shell never needs to branch on internal content client-side.
  const copy = docsUiCopy(locale);
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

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

  // Cmd/Ctrl + K toggles search; Escape closes the mobile sidebar drawer.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((current) => !current);
        return;
      }
      if (event.key === "Escape" && sidebarOpen && !searchOpen) {
        setSidebarOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sidebarOpen, searchOpen]);

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);
  const openSearch = useCallback(() => setSearchOpen(true), []);

  const mobileMenuLabel = activeTrack
    ? (nav.find((track) => track.id === activeTrack)?.shortTitle ?? copy.menu)
    : copy.menu;

  return (
    <>
      {/* Single slim mobile utility bar (<= 860px only; zero extra desktop top bar) */}
      <div className="docs-mobile-bar flex h-12 items-center justify-between gap-3 border-b border-[#dfe5df] bg-[#fcfdfb] px-[6%] min-[861px]:hidden">
        <button
          type="button"
          className="inline-flex min-h-9 min-w-0 items-center gap-2 rounded-lg px-1.5 text-sm font-medium text-[#15241e] transition hover:text-[#15803d]"
          aria-expanded={sidebarOpen}
          aria-controls="docs-sidebar"
          aria-label={sidebarOpen ? copy.closeMenu : copy.openMenu}
          onClick={() => setSidebarOpen((current) => !current)}
        >
          <Menu size={18} className="flex-none text-[#36463d]" aria-hidden="true" />
          <span className="truncate">{mobileMenuLabel}</span>
        </button>

        <button
          type="button"
          onClick={openSearch}
          className="inline-flex h-9 flex-none items-center gap-1.5 rounded-lg border border-[#dfe5df] bg-white px-3 text-sm font-medium text-[#59665e] transition hover:border-[#cddad0] hover:text-[#15241e]"
          aria-label={copy.searchTitle}
        >
          <Search size={16} aria-hidden="true" />
          <span>{copy.searchShort}</span>
        </button>
      </div>

      {/* Mobile sidebar backdrop */}
      {sidebarOpen ? (
        <button
          type="button"
          aria-label={copy.closeMenu}
          className="fixed inset-0 z-50 cursor-default bg-[#15241e]/35 backdrop-blur-[2px] min-[861px]:hidden"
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
            onNavigate={closeSidebar}
            onOpenSearch={openSearch}
          />
        </aside>

        <div className="docs__main">{children}</div>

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
      />
    </>
  );
}
