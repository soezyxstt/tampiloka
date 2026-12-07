import type { Metadata } from "next";
import type { ReactNode } from "react";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { getAdminSession } from "@/lib/auth";
import { locales, type Locale } from "@/i18n/routing";
import { DocsInternalGate } from "@/components/docs/shell/internal-gate";
import { docsUiCopy } from "@/components/docs/shell/ui-copy";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Internal | Tampiloka" },
  robots: { index: false, follow: false, nocache: true },
};

interface InternalDocsLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

/**
 * Auth gate for /docs/internal/*. The session is verified server-side on
 * every request (force-dynamic). Without a verified, allowlisted admin
 * session the gated pages are NOT rendered at all — only the branded
 * access card is shown.
 */
export default async function InternalDocsLayout({ children, params }: InternalDocsLayoutProps) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  const locale = requestedLocale as Locale;
  setRequestLocale(locale);

  const session = await getAdminSession().catch(() => null);

  if (!session) {
    return <DocsInternalGate locale={locale} />;
  }

  const copy = docsUiCopy(locale);
  const email = (session as { user?: { email?: string } }).user?.email;

  return (
    <>
      <div className="docs-internal-banner" role="status">
        <ShieldCheck aria-hidden="true" />
        <p>
          <strong>{copy.internalModeActive}</strong>
          {email ? <> · {email}</> : null} — {copy.internalModeBody}
        </p>
      </div>
      {children}
    </>
  );
}
