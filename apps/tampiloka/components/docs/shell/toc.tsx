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
      <p className="docs-toc__title">{copy.onThisPage}</p>
      <ul className="docs-toc">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={item.id === activeId ? "true" : undefined}
              className={`docs-toc__link${item.id === activeId ? " docs-toc__link--active" : ""}`}
              onClick={() => setActiveId(item.id)}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
