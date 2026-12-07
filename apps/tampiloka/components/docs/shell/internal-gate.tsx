import Link from "next/link";
import { ArrowRight, ShieldLock } from "lucide-react";
import type { DocsLocale } from "@/lib/docs/types";
import { localizeDocsHref } from "./localize";
import { docsUiCopy } from "./ui-copy";

/**
 * Branded gate shown instead of internal docs content for visitors without
 * a verified, allowlisted admin session. Rendered by the internal layout —
 * `{children}` is never rendered in this state.
 */
export function DocsInternalGate({ locale }: { locale: DocsLocale }) {
  const copy = docsUiCopy(locale);
  return (
    <section
      aria-labelledby="docs-internal-gate-title"
      className="mx-auto max-w-2xl px-1 py-10 sm:py-16"
    >
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
        <div className="border-b border-slate-100 bg-gradient-to-b from-red-50 to-white px-6 py-8 text-center sm:px-10">
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-red-600 text-white shadow-lg shadow-red-600/25">
            <ShieldLock size={30} aria-hidden="true" />
          </span>
          <h1
            id="docs-internal-gate-title"
            className="mt-5 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            {copy.gateTitle}
          </h1>
          <p className="mt-2 font-mono text-xs font-semibold tracking-[0.14em] text-red-600 uppercase">
            /docs/internal 🔒
          </p>
        </div>

        <div className="space-y-4 px-6 py-7 text-[0.95rem] leading-relaxed text-slate-600 sm:px-10">
          <p>{copy.gateBody}</p>
          <p>{copy.gateBodyAllowlist}</p>
        </div>

        <div className="flex flex-col gap-3 px-6 pb-8 sm:flex-row sm:px-10">
          <Link
            href="/admin/login"
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <ShieldLock size={16} aria-hidden="true" />
            {copy.gateCta}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href={localizeDocsHref("/docs", locale)}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 transition hover:border-emerald-400 hover:text-emerald-800"
          >
            {copy.gateSecondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
