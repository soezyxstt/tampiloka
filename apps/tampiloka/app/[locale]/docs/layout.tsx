import type { ReactNode } from "react";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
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
 * Docs portal shell. A session check decides — server-side only — whether
 * the client shell may receive internal navigation/search entries.
 * Unauthenticated visitors strictly receive public entries; a failed auth
 * lookup fails closed to public-only (never to internal).
 */
export default async function DocsLayout({ children, params }: DocsLayoutProps) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  const locale = requestedLocale as Locale;
  setRequestLocale(locale);

  const session = await getAdminSession().catch(() => null);
  const isInternalAuthorized = Boolean(session);

  const nav = getVisibleDocsNavigation(locale, isInternalAuthorized);
  const searchIndex = getDocsSearchIndex(locale, isInternalAuthorized);

  return (
    <div className="docs">
      <DocsShell
        locale={locale}
        nav={nav}
        searchIndex={searchIndex}
        isInternalAuthorized={isInternalAuthorized}
      >
        {children}
      </DocsShell>
    </div>
  );
}
