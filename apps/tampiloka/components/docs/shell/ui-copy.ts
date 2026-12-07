import type { DocsLocale } from "@/lib/docs/types";

interface DocsUiCopy {
  docsHome: string;
  searchPlaceholder: string;
  searchButton: string;
  searchShort: string;
  searchTitle: string;
  searchEmpty: string;
  searchNavigateHint: string;
  onThisPage: string;
  backToAllGuides: string;
  internalOverview: string;
  internalTab: string;
  internalLockedTitle: string;
  internalLockedBody: string;
  internalLockedCta: string;
  openMenu: string;
  closeMenu: string;
  menu: string;
  previousPage: string;
  nextPage: string;
  readingTime: string;
  lastUpdated: string;
  minutesUnit: string;
  internalModeActive: string;
  internalModeBody: string;
  gateTitle: string;
  gateBody: string;
  gateCta: string;
  gateSecondary: string;
}

export const DOCS_UI_COPY: Record<DocsLocale, DocsUiCopy> = {
  id: {
    docsHome: "Dokumentasi",
    searchPlaceholder: "Cari panduan…",
    searchButton: "Cari panduan…",
    searchShort: "Cari",
    searchTitle: "Cari dokumentasi",
    searchEmpty: "Tidak ada hasil.",
    searchNavigateHint: "↑↓ pindah · Enter buka · Esc tutup",
    onThisPage: "Di halaman ini",
    backToAllGuides: "Kembali ke semua panduan",
    internalOverview: "Ringkasan",
    internalTab: "Internal",
    internalLockedTitle: "Dokumentasi internal",
    internalLockedBody: "Khusus akun tim internal Tampiloka.",
    internalLockedCta: "Masuk admin",
    openMenu: "Buka navigasi dokumentasi",
    closeMenu: "Tutup navigasi dokumentasi",
    menu: "Panduan",
    previousPage: "Sebelumnya",
    nextPage: "Berikutnya",
    readingTime: "menit baca",
    lastUpdated: "Diperbarui",
    minutesUnit: "menit",
    internalModeActive: "Internal",
    internalModeBody: "",
    gateTitle: "Khusus tim internal",
    gateBody: "Halaman ini hanya tersedia untuk akun internal Tampiloka yang terdaftar.",
    gateCta: "Masuk dengan Google",
    gateSecondary: "Kembali ke dokumentasi",
  },
  en: {
    docsHome: "Docs",
    searchPlaceholder: "Search docs…",
    searchButton: "Search docs…",
    searchShort: "Search",
    searchTitle: "Search documentation",
    searchEmpty: "No results found.",
    searchNavigateHint: "↑↓ move · Enter open · Esc close",
    onThisPage: "On this page",
    backToAllGuides: "Back to all guides",
    internalOverview: "Overview",
    internalTab: "Internal",
    internalLockedTitle: "Internal docs",
    internalLockedBody: "Restricted to the Tampiloka team.",
    internalLockedCta: "Admin sign in",
    openMenu: "Open docs navigation",
    closeMenu: "Close docs navigation",
    menu: "Guides",
    previousPage: "Previous",
    nextPage: "Next",
    readingTime: "min read",
    lastUpdated: "Updated",
    minutesUnit: "min",
    internalModeActive: "Internal",
    internalModeBody: "",
    gateTitle: "Internal access only",
    gateBody: "These pages are only available to registered Tampiloka team accounts.",
    gateCta: "Sign in with Google",
    gateSecondary: "Back to docs",
  },
};

export function docsUiCopy(locale: DocsLocale): DocsUiCopy {
  return DOCS_UI_COPY[locale];
}

export type { DocsUiCopy };
