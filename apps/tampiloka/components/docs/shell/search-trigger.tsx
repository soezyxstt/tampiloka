"use client";

import { Search } from "lucide-react";
import type { DocsLocale } from "@/lib/docs/types";
import { DOCS_SEARCH_OPEN_EVENT } from "./docs-shell";
import { docsUiCopy } from "./ui-copy";

/** Landing-hero search trigger: opens the shell's ⌘K modal via a window event. */
export function DocsSearchTrigger({ locale }: { locale: DocsLocale }) {
  const copy = docsUiCopy(locale);
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(DOCS_SEARCH_OPEN_EVENT))}
      className="inline-flex min-h-12 items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 text-[0.95rem] text-slate-500 shadow-sm transition hover:border-emerald-300 hover:text-slate-900"
      aria-label={`${copy.searchTitle} (⌘K)`}
    >
      <Search size={18} aria-hidden="true" />
      <span>{copy.searchButton}</span>
      <kbd className="rounded border border-slate-300 bg-slate-50 px-1.5 py-0.5 font-mono text-[0.68rem] font-semibold text-slate-500">
        ⌘K
      </kbd>
    </button>
  );
}
