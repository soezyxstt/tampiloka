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
  quickStart: string;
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
    searchHint: "Ketik untuk mencari panduan, lalu tekan Enter.",
    searchEmpty: "Tidak ada hasil untuk pencarian ini. Coba kata kunci lain.",
    searchNavigateHint: "↑↓ untuk berpindah · Enter untuk membuka · Esc untuk menutup",
    onThisPage: "Di halaman ini",
    allRoles: "Semua",
    internalTab: "Internal",
    trackTabs: {
      "getting-started": "Memulai",
      "owner-manager": "Owner & Manager",
      "cashier-kitchen": "Kasir & Dapur",
      internal: "Internal",
    },
    internalLockedTitle: "Panduan Internal Tim",
    internalLockedBody: "Dokumentasi operasional tim Tampiloka. Terbatas untuk akun internal yang terdaftar.",
    internalLockedCta: "Login Admin",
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
    quickStart: "Mulai dari sini",
    internalModeActive: "Mode Internal Aktif",
    internalModeBody: "Anda melihat dokumentasi internal tim Tampiloka.",
    gateTitle: "Akses Internal Diperlukan",
    gateBody:
      "Area /docs/internal berisi dokumentasi operasional tim Tampiloka dan tidak terbuka untuk publik. Masuk dengan akun tim Tampiloka melalui Google — hanya alamat email terverifikasi yang terdaftar di ADMIN_EMAIL_ALLOWLIST yang dapat membuka halaman ini.",
    gateBodyAllowlist:
      "Jika Anda anggota tim tetapi belum terdaftar, hubungi administrator untuk menambahkan email Anda ke daftar izin.",
    gateCta: "Masuk Admin",
    gateSecondary: "Lihat panduan klien",
  },
  en: {
    docsHome: "Docs",
    searchPlaceholder: "Search guides…",
    searchButton: "Search guides…",
    searchTitle: "Search documentation",
    searchHint: "Type to search guides, then press Enter.",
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
    internalLockedTitle: "Internal Team Guides",
    internalLockedBody: "Tampiloka team operations documentation. Restricted to registered internal accounts.",
    internalLockedCta: "Admin Login",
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
    quickStart: "Start here",
    internalModeActive: "Internal Mode Active",
    internalModeBody: "You are viewing Tampiloka internal team documentation.",
    gateTitle: "Internal Access Required",
    gateBody:
      "The /docs/internal area contains Tampiloka team operations documentation and is not public. Sign in with a Tampiloka team account via Google — only verified email addresses listed in ADMIN_EMAIL_ALLOWLIST can open these pages.",
    gateBodyAllowlist:
      "If you are a team member but not listed yet, contact an administrator to add your email to the allowlist.",
    gateCta: "Admin Sign In",
    gateSecondary: "View client guides",
  },
};

export function docsUiCopy(locale: DocsLocale): DocsUiCopy {
  return DOCS_UI_COPY[locale];
}

export type { DocsUiCopy };
