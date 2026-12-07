import localFont from "next/font/local";

/**
 * Self-hosted fonts (latin subsets from Google Fonts; Inter, Manrope and
 * Geist Mono are SIL Open Font License families).
 *
 * These were previously loaded with `next/font/google`, which downloads the
 * css2 stylesheet at build time. Google Fonts intermittently answers with
 * extensionless `/l/font?kit=...&skey=...&v=...` URLs (about 1 in 60
 * responses). On the pinned Next.js 16.3.8 that shape breaks both bundlers:
 * Turbopack splits the serialized font options on the URL's `&` characters
 * and fails with `next/font/google queries have exactly one entry`
 * (vercel/next.js#99114; the webpack loader crashes on the missing file
 * extension too). Vendoring the woff2 files makes the build hermetic and
 * removes that failure class entirely.
 *
 * Inter and Manrope are variable fonts, so Google serves a single file per
 * family; the repeated `src` entries preserve exactly the discrete
 * @font-face weights the site was served before (Inter 400/600,
 * Manrope 600/700). Geist Mono was already served as the full variable
 * range.
 */
export const inter = localFont({
  src: [
    { path: "./fonts/inter-variable.woff2", weight: "400" },
    { path: "./fonts/inter-variable.woff2", weight: "600" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const manrope = localFont({
  src: [
    { path: "./fonts/manrope-variable.woff2", weight: "600" },
    { path: "./fonts/manrope-variable.woff2", weight: "700" },
  ],
  variable: "--font-manrope",
  display: "swap",
});

export const geistMono = localFont({
  src: [{ path: "./fonts/geist-mono-variable.woff2", weight: "100 900" }],
  variable: "--font-geist-mono",
  display: "swap",
});
