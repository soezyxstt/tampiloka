import type { DocsLocale, DocsTrackId } from "@/lib/docs/types";

interface DocsUiCopy {
  docsHome: string;
  searchPlaceholder: string;
  searchButton: string;
  searchTitle: string;
  searchHint: string;
  searchEmpty: string;
  searchNavigateHint: string;
  onThisPage: string;
  allRoles: string;
  internalTab: string;
  /** Top utility-bar role tab labels, in spec order. */
  trackTabs: Record<DocsTrackId, string>;
  internalLockedTitle: string;
  internalLockedBody: string;
  internalLockedCta: string;
  openMenu: string;
  closeMenu: string;
  menu: string;
  previous: string;
  next: string;
  previousPage: string;
  nextPage: string;
  readingTime: string;
  lastUpdated: string;
  internalBadge: string;
  minutesUnit: string;
  roleFilterLabel: string;
  internalModeActive: string;
  internalModeBody: string;
  gateTitle: string;
  gateBody: string;
  gateBodyAllowlist: string;
  gateCta: string;
  gateSecondary: string;
}

export const DOCS_UI_COPY: Record<DocsLocale, DocsUiCopy> = {
  id: {
    docsHome: "Dokumentasi",
    searchPlaceholder: "Cari panduan…",
    searchButton: "Cari panduan…",
    searchTitle: "Cari dokumentasi",
    searchHint: "Ketik kata kunci, lalu tekan Enter untuk mencari panduan.",
    searchEmpty: "Tidak ada hasil untuk pencarian ini. Coba kata kunci lain.",
    searchNavigateHint: "↑↓ untuk berpindah · Enter untuk membuka · Esc untuk menutup",
    onThisPage: "Di halaman ini",
    allRoles: "Semua",
    internalTab: "Internal",
    trackTabs: {
      "getting-started": "Mulai",
      "owner-manager": "Pemilik & Manajer",
      "cashier-kitchen": "Kasir & Dapur",
      internal: "Internal",
    },
    internalLockedTitle: "Dokumentasi internal tim",
    internalLockedBody: "Dokumentasi operasional tim Tampiloka ini hanya untuk akun internal yang terdaftar.",
    internalLockedCta: "Masuk sebagai admin",
    openMenu: "Buka navigasi dokumentasi",
    closeMenu: "Tutup navigasi dokumentasi",
    menu: "Menu",
    previous: "Sebelumnya",
    next: "Berikutnya",
    previousPage: "Halaman sebelumnya",
    nextPage: "Halaman berikutnya",
    readingTime: "menit baca",
    lastUpdated: "Terakhir diperbarui",
    internalBadge: "Internal 🔒",
    minutesUnit: "menit",
    roleFilterLabel: "Filter berdasarkan peran",
    internalModeActive: "Mode Internal Aktif",
    internalModeBody: "Anda melihat dokumentasi internal tim Tampiloka.",
    gateTitle: "Akses internal diperlukan",
    gateBody:
      "Dokumentasi operasional tim Tampiloka di /docs/internal tidak terbuka untuk publik. Masuk lewat Google: hanya email terverifikasi yang terdaftar di ADMIN_EMAIL_ALLOWLIST yang bisa membuka halaman ini.",
    gateBodyAllowlist:
      "Jika Anda anggota tim tetapi belum terdaftar, hubungi administrator untuk menambahkan email Anda ke daftar izin.",
    gateCta: "Masuk sebagai admin",
    gateSecondary: "Lihat dokumentasi publik",
  },
  en: {
    docsHome: "Docs",
    searchPlaceholder: "Search guides…",
    searchButton: "Search guides…",
    searchTitle: "Search documentation",
    searchHint: "Type a keyword, then press Enter to search guides.",
    searchEmpty: "No results for this search. Try different keywords.",
    searchNavigateHint: "↑↓ to navigate · Enter to open · Esc to close",
    onThisPage: "On this page",
    allRoles: "All",
    internalTab: "Internal",
    trackTabs: {
      "getting-started": "Getting Started",
      "owner-manager": "Owners & Managers",
      "cashier-kitchen": "Cashiers & Kitchen",
      internal: "Internal",
    },
    internalLockedTitle: "Internal team documentation",
    internalLockedBody: "Tampiloka team documentation is only for registered internal accounts.",
    internalLockedCta: "Sign in as admin",
    openMenu: "Open docs navigation",
    closeMenu: "Close docs navigation",
    menu: "Menu",
    previous: "Previous",
    next: "Next",
    previousPage: "Previous page",
    nextPage: "Next page",
    readingTime: "min read",
    lastUpdated: "Last updated",
    internalBadge: "Internal 🔒",
    minutesUnit: "min",
    roleFilterLabel: "Filter by role",
    internalModeActive: "Internal Mode Active",
    internalModeBody: "You're viewing documentation for the Tampiloka team.",
    gateTitle: "Internal Access Required",
    gateBody:
      "The documentation in /docs/internal is for the Tampiloka team and isn't public. Sign in through Google: only verified email addresses listed in ADMIN_EMAIL_ALLOWLIST can open these pages.",
    gateBodyAllowlist:
      "If you're on the team and your email isn't listed yet, ask an administrator to add it to the allowlist.",
    gateCta: "Sign in as admin",
    gateSecondary: "View public documentation",
  },
};

export function docsUiCopy(locale: DocsLocale): DocsUiCopy {
  return DOCS_UI_COPY[locale];
}

export type { DocsUiCopy };
