"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { DocsLocale } from "@/lib/docs/types";
import { docsUiCopy } from "./ui-copy";

interface TocItem {
  id: string;
  title: string;
}

function collectTocItems(): TocItem[] {
  const sections = document.querySelectorAll<HTMLElement>("[data-docs-section]");
  const items: TocItem[] = [];
  sections.forEach((section) => {
    const id = section.id;
    const heading = section.querySelector<HTMLElement>("[data-docs-heading]");
    const title = heading?.textContent?.trim() || section.getAttribute("data-docs-title") || id;
    if (id) items.push({ id, title });
  });
  return items;
}

/**
 * Right-rail "On this page" scrollspy.
 * The docs layout is shared by every page, so headings are collected from
 * the rendered article sections (`data-docs-section`) after each navigation
 * instead of being passed through the layout as props.
 */
export function DocsToc({ locale }: { locale: DocsLocale }) {
  const copy = docsUiCopy(locale);
  const pathname = usePathname();
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    const observe = () => {
      const collected = collectTocItems();
      setItems(collected);
      observer?.disconnect();
      observer = null;
      if (!collected.length) {
        setActiveId(null);
        return;
      }
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActiveId(entry.target.id);
          }
        },
        { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
      );
      collected.forEach((item) => {
        const el = document.getElementById(item.id);
        if (el) observer?.observe(el);
      });
    };

    // Sections render before this effect on navigation; a rAF tick also
    // covers transitions where the article mounts a beat later.
    const raf = window.requestAnimationFrame(observe);
    const main = document.querySelector(".docs__main");
    const mutation = main
      ? new MutationObserver(observe)
      : null;
    if (main && mutation) {
      mutation.observe(main, { childList: true, subtree: false });
    }

    // Fallback: keep the last heading above the activation line highlighted
    // while scrolling through a long section.
    const onScroll = () => {
      const collected = collectTocItems();
      if (!collected.length) return;
      let current: string | null = collected[0].id;
      for (const item of collected) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = item.id;
        }
      }
      if (current) setActiveId(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(raf);
      observer?.disconnect();
      mutation?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  if (!items.length) return null;

  return (
    <nav aria-label={copy.onThisPage}>
      <p className="docs-toc__title m-0 mb-3 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-[#64706a]">
        {copy.onThisPage}
      </p>
      <ul className="docs-toc m-0 grid list-none gap-0.5 p-0">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`docs-toc__link block border-l py-1.5 pl-3.5 text-[0.8125rem] leading-snug no-underline transition-colors ${
                  isActive
                    ? "docs-toc__link--active border-[#15803d] font-semibold text-[#15803d]"
                    : "border-[#dfe5df] font-medium text-[#59665e] hover:text-[#36463d]"
                }`}
                onClick={() => setActiveId(item.id)}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
