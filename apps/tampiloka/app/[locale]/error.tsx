"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { MarketingCTA } from "@/components/marketing-cta";
import { localePath, type Locale } from "@/i18n/routing";

export default function LocalizedError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const locale: Locale = pathname === "/en" || pathname?.startsWith("/en/") ? "en" : "id";
  const english = locale === "en";

  useEffect(() => {
    console.error("Unhandled route error:", error);
  }, [error]);

  return (
    <div className="inner-page">
      <section className="inner-page__hero" aria-labelledby="error-title">
        <div className="inner-page__intro">
          <p className="type-label text-brand-primary-dark">500</p>
          <h1 id="error-title" className="type-display-xl">
            {english ? "Something went wrong." : "Terjadi kendala sementara."}
          </h1>
          <p className="type-body-lg">
            {english
              ? "Please try loading this page again, or return to the home page."
              : "Silakan coba muat ulang halaman ini, atau kembali ke beranda."}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <MarketingCTA primary render={<button type="button" onClick={reset} />}>
              {english ? "Try again" : "Coba lagi"}
            </MarketingCTA>
            <a className="contact-page__email type-body" href={localePath(locale, "/")}>
              {english ? "Back to home" : "Kembali ke beranda"}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
