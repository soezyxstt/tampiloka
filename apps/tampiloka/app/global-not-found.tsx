import type { Metadata } from "next";
import { headers } from "next/headers";
import { hasLocale } from "next-intl";
import { NotFoundContent } from "@/components/not-found-content";
import { geistMono, inter, manrope } from "@/lib/fonts";
import { defaultLocale, locales } from "@/i18n/routing";
import { SITE_METADATA_BASE } from "@/lib/seo";
import "./globals.css";
import "./inner-pages.css";

export const metadata: Metadata = {
  title: "404 | Tampiloka",
  description: "The requested page could not be found.",
  metadataBase: SITE_METADATA_BASE,
  robots: { index: false, follow: false },
};

export default async function GlobalNotFound() {
  const requestHeaders = await headers();
  const requestedLocale = requestHeaders.get("x-next-intl-locale");
  const locale = hasLocale(locales, requestedLocale) ? requestedLocale : defaultLocale;

  return (
    <html lang={locale} className={`${inter.variable} ${manrope.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <div className="marketing-site" id="top">
          <main id="main-content"><NotFoundContent locale={locale} /></main>
        </div>
      </body>
    </html>
  );
}
