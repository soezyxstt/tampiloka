"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Search, X } from "lucide-react";
import type { DocsSearchEntry } from "@/lib/docs/registry";
import type { DocsLocale } from "@/lib/docs/types";
import { docsUiCopy } from "./ui-copy";

export interface DocsSearchModalProps {
  open: boolean;
  onClose: () => void;
  entries: DocsSearchEntry[];
  locale: DocsLocale;
}

function searchTerms(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

function getTrackLabel(entry: DocsSearchEntry): string {
  return (entry as { trackShortTitle?: string }).trackShortTitle ?? entry.trackTitle;
}

function entryMatches(entry: DocsSearchEntry, terms: string[]): boolean {
  if (!terms.length) return true;
  const haystack = [
    entry.title,
    entry.summary,
    entry.trackTitle,
    getTrackLabel(entry),
    ...entry.keywords,
  ]
    .join(" ")
    .toLowerCase();
  return terms.every((term) => haystack.includes(term));
}

export function DocsSearchModal({
  open,
  onClose,
  entries,
  locale,
}: DocsSearchModalProps) {
  const copy = docsUiCopy(locale);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  const results = useMemo(() => {
    const terms = searchTerms(query);
    return entries.filter((entry) => entryMatches(entry, terms)).slice(0, 12);
  }, [entries, query]);

  // The shell remounts this modal on every open (via `key`), so query and
  // highlight state start fresh without resetting state in an effect.
  const clampedHighlighted = results.length
    ? Math.min(highlighted, results.length - 1)
    : 0;

  useEffect(() => {
    if (!open) return;
    const activeElement = document.activeElement;
    previouslyFocusedRef.current =
      activeElement instanceof HTMLElement && !dialogRef.current?.contains(activeElement)
        ? activeElement
        : null;
    const raf = window.requestAnimationFrame(() => inputRef.current?.focus());
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // The dialog is `aria-modal="true"`, so Escape and Tab are handled at the
    // window level for as long as it is open, not only while the input (or
    // any other control inside the dialog) has focus.
    const trapKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!active || !dialog.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", trapKeyDown, true);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", trapKeyDown, true);
      document.body.style.overflow = previousOverflow;
      const previouslyFocused = previouslyFocusedRef.current;
      previouslyFocusedRef.current = null;
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [open]);

  useEffect(() => {
    const active = listRef.current?.querySelector<HTMLElement>(`[data-index="${clampedHighlighted}"]`);
    active?.scrollIntoView({ block: "nearest" });
  }, [clampedHighlighted]);

  if (!open) return null;

  function goToEntry(entry: DocsSearchEntry) {
    onClose();
    router.push(entry.href);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlighted((current) => Math.min(current + 1, Math.max(results.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlighted((current) => Math.max(current - 1, 0));
    } else if (event.key === "Enter") {
      const entry = results[clampedHighlighted];
      if (entry) {
        event.preventDefault();
        goToEntry(entry);
      }
    }
    // Escape is handled at the window level while the dialog is open.
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-[#15241e]/35 p-3 pt-[6vh] backdrop-blur-[3px] sm:p-4 sm:pt-[8vh]"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={copy.searchTitle}
        className="w-full max-w-xl overflow-hidden rounded-[18px] border border-[#d6e2d8] bg-[#fcfdfb] shadow-[0_20px_48px_rgba(21,36,30,0.14)]"
      >
        <div className="docs-search-modal__header flex items-center gap-3 border-b border-[#dfe5df] bg-white px-4 transition-colors">
          <Search size={18} className="flex-none text-[#64706a]" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setHighlighted(0);
            }}
            onKeyDown={onKeyDown}
            type="search"
            placeholder={copy.searchPlaceholder}
            aria-label={copy.searchTitle}
            className="docs-search-modal__input h-14 w-full bg-transparent text-[0.95rem] text-[#15241e] outline-none placeholder:text-[#64706a]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === "id" ? "Tutup pencarian" : "Close search"}
            className="flex-none rounded-lg p-1.5 text-[#59665e] transition hover:bg-[#edf6ee] hover:text-[#15241e]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {results.length > 0 ? (
          <ul
            ref={listRef}
            className="max-h-[58vh] overflow-y-auto p-2"
            role="listbox"
            aria-label={copy.searchTitle}
          >
            {results.map((entry, index) => {
              const active = index === clampedHighlighted;
              return (
                <li key={`${entry.track}/${entry.slug}`}>
                  <button
                    type="button"
                    data-index={index}
                    role="option"
                    aria-selected={active}
                    onMouseEnter={() => setHighlighted(index)}
                    onClick={() => goToEntry(entry)}
                    className={`flex w-full flex-col items-start gap-0.5 rounded-xl px-3.5 py-3 text-left transition ${
                      active ? "bg-[#edf6ee]" : "bg-transparent"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-[#64706a]">
                      {entry.isInternal ? <Lock size={11} aria-hidden="true" /> : null}
                      <span>{getTrackLabel(entry)}</span>
                    </span>
                    <span className="text-sm font-semibold text-[#15241e]">{entry.title}</span>
                    <span className="line-clamp-1 block w-full text-[0.8125rem] leading-relaxed text-[#59665e]">
                      {entry.summary}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="px-5 py-8 text-center text-sm text-[#59665e]">{copy.searchEmpty}</p>
        )}

        <p className="hidden border-t border-[#dfe5df] bg-[#f0f5ed]/60 px-4 py-2 text-xs text-[#64706a] sm:block">
          {copy.searchNavigateHint}
        </p>
      </div>
    </div>
  );
}
