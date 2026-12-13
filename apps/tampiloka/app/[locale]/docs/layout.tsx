import type { ReactNode } from "react";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/routing";
import {
  getDocsSearchIndex,
  getVisibleDocsNavigation,
} from "@/lib/docs/registry";
import { DocsShell } from "@/components/docs/shell/docs-shell";
import "@/app/docs.css";

interface DocsLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

/**
 * Public docs portal shell. Kept free of per-request session/header reads
 * so all public `/docs` routes remain statically renderable (SSG).
 * Authentication and internal docs gating live strictly under the
 * `force-dynamic` `/docs/internal` subtree.
 */
export default async function DocsLayout({ children, params }: DocsLayoutProps) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  const locale = requestedLocale as Locale;
  setRequestLocale(locale);

  const nav = getVisibleDocsNavigation(locale, false);
  const searchIndex = getDocsSearchIndex(locale, false);

  return (
    <div className="docs">
      <DocsShell
        locale={locale}
        nav={nav}
        searchIndex={searchIndex}
        isInternalAuthorized={false}
      >
        {children}
      </DocsShell>
    </div>
  );
}
