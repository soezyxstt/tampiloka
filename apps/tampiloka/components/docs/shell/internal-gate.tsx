import Link from "next/link";
import { Lock } from "lucide-react";
import type { DocsLocale } from "@/lib/docs/types";
import { localizeDocsHref } from "./localize";
import { docsUiCopy } from "./ui-copy";

/**
 * Restrained access gate shown instead of internal docs content for visitors
 * without a verified, allowlisted admin session. The internal layout renders
 * this gate, and `{children}` is never rendered in this state.
 */
export function DocsInternalGate({ locale }: { locale: DocsLocale }) {
  const copy = docsUiCopy(locale);
  const internalNext =
    locale === "en" ? "/en/docs/internal" : "/docs/internal";
  const loginHref = `/admin/login?next=${encodeURIComponent(internalNext)}`;
  const gateCta = locale === "en" ? "Sign in as operator" : "Masuk sebagai operator";
  return (
    <section
      aria-labelledby="docs-internal-gate-title"
      className="mx-auto max-w-xl py-8 sm:py-14"
    >
      <div className="rounded-[18px] border border-[#dfe5df] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#64706a]">
          <Lock size={14} aria-hidden="true" />
          <span>{copy.internalTab}</span>
        </div>

        <h1
          id="docs-internal-gate-title"
          className="mt-3 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-[-0.02em] text-[#15241e]"
        >
          {copy.gateTitle}
        </h1>

        <p className="mt-3 text-[0.95rem] leading-relaxed text-[#59665e]">
          {copy.gateBody}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href={loginHref}
            className="inline-flex items-center justify-center rounded-full bg-[#15803d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#116d35]"
          >
            {gateCta}
          </Link>
          <Link
            href={localizeDocsHref("/docs", locale)}
            className="text-sm font-medium text-[#59665e] underline-offset-4 transition hover:text-[#15803d] hover:underline"
          >
            {copy.gateSecondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
