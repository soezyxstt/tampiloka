import type { Metadata } from "next";
import { inter, manrope } from "@/lib/fonts";
import { SITE_METADATA_BASE } from "@/lib/seo";
import "../globals.css";
import "../../components/forms/form-ui.css";
export const metadata: Metadata = { metadataBase: SITE_METADATA_BASE, robots: { index: false, follow: false } };
export default function FormLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id" className={`${inter.variable} ${manrope.variable} antialiased`}><body>{children}</body></html>;
}
