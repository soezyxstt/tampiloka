"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Search, X } from "lucide-react";
import type { DocsSearchEntry, DocsTrackId } from "@/lib/docs/registry";
import type { DocsLocale } from "@/lib/docs/types";
import { docsUiCopy } from "./ui-copy";

export interface DocsSearchModalProps {
  open: boolean;
  onClose: () => void;
  entries: DocsSearchEntry[];
  locale: DocsLocale;
  /** Role filter from the utility bar; `"all"` searches every visible entry. */
  activeTrack: DocsTrackId | "all";
}

function searchTerms(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

function entryMatches(entry: DocsSearchEntry, terms: string[]): boolean {
  if (!terms.length) return true;
  const haystack = [entry.title, entry.summary, entry.trackTitle, ...entry.keywords]
    .join(" ")
    .toLowerCase();
  return terms.every((term) => haystack.includes(term));
}

export function DocsSearchModal({
  open,
  onClose,
  entries,
  locale,
  activeTrack,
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
    return entries
      .filter((entry) => activeTrack === "all" || entry.track === activeTrack)
      .filter((entry) => entryMatches(entry, terms))
      .slice(0, 12);
  }, [entries, query, activeTrack]);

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
    // window level for as long as it is open — not only while the input (or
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
      className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/55 p-4 pt-[8vh] backdrop-blur-sm"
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
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4">
          <Search size={18} className="flex-none text-slate-400" aria-hidden="true" />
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
            className="h-14 w-full bg-transparent text-[0.95rem] text-slate-900 outline-none placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === "id" ? "Tutup pencarian" : "Close search"}
            className="flex-none rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {results.length > 0 ? (
          <ul ref={listRef} className="max-h-[55vh] overflow-y-auto p-2" role="listbox" aria-label={copy.searchTitle}>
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
                    className={`flex w-full items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                      active ? "bg-emerald-50" : "bg-transparent"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900">{entry.title}</span>
                        {entry.isInternal ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2 py-0.5 text-[0.65rem] font-semibold text-white">
                            <Lock size={10} aria-hidden="true" />
                            {copy.internalBadge}
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-0.5 line-clamp-2 block text-[0.8125rem] leading-relaxed text-slate-500">
                        {entry.summary}
                      </span>
                    </span>
                    <span className="mt-0.5 flex-none text-[0.68rem] font-semibold tracking-wide text-slate-400 uppercase">
                      {entry.trackTitle}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="px-5 py-8 text-center text-sm text-slate-500">{copy.searchEmpty}</p>
        )}

        <p className="border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-[0.72rem] text-slate-400">
          {copy.searchNavigateHint}
        </p>
      </div>
    </div>
  );
}
