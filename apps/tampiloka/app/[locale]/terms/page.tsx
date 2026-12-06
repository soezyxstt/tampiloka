import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { LegalDocument } from "@/components/legal-document";
import { getLegalCopy } from "@/i18n/legal-copy";
import { locales, type Locale } from "@/i18n/routing";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  const locale: Locale = requestedLocale;
  const copy = getLegalCopy(locale).terms;
  return createPageMetadata({ path: "/terms", locale, ...copy.metadata, imageAlt: copy.title });
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(locales, requestedLocale)) notFound();
  setRequestLocale(requestedLocale);
  const locale: Locale = requestedLocale;
  const legalCopy = getLegalCopy(locale);

  return (
    <LegalDocument
      locale={locale}
      path="/terms"
      copy={legalCopy.terms}
      relatedHref="/privacy"
      relatedLabel={legalCopy.privacy.title}
    />
  );
}
