import type { Metadata } from "next";
import { inter, manrope } from "@/lib/fonts";
import { SITE_METADATA_BASE } from "@/lib/seo";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: SITE_METADATA_BASE,
  title: "Masuk | Tampiloka",
  description: "Pintu masuk terpusat untuk seluruh bisnis dan layanan Tampiloka.",
  robots: { index: false, follow: false },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${manrope.variable} antialiased`}
    >
      <body className="bg-stone-50 text-zinc-900">{children}</body>
    </html>
  );
}
