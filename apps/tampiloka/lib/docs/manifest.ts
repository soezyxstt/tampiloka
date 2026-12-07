import type {
  DocsAdjacentPages,
  DocsPageMeta,
  DocsTrackId,
  DocsTrackMeta,
} from "./types";

export type {
  DocsAdjacentPages,
  DocsAudience,
  DocsBadgeTone,
  DocsBadgeVariant,
  DocsBlock,
  DocsCalloutTone,
  DocsLocale,
  DocsPageBadge,
  DocsPageContent,
  DocsPageMeta,
  DocsSection,
  DocsTrackId,
  DocsTrackMeta,
  DocsVisualId,
} from "./types";

/**
 * Documentation manifest: the single source of truth for tracks and pages.
 *
 * Exactly 4 tracks and 23 pages:
 * - `getting-started`  (public, 3 pages, audience `all`)
 * - `owner-manager`    (public, 5 pages, audience `owner-manager`)
 * - `cashier-kitchen`  (public, 7 pages, audience `cashier-kitchen`)
 * - `internal`         (internal, 8 pages, audience `internal`)
 *
 * Every `href` is `/docs/${track}/${slug}` (internal: `/docs/internal/${slug}`).
 * Content authors: keep this order. The sidebar, prev/next navigation, and
 * search all derive their ordering from these arrays.
 */

export const DOCS_TRACKS: DocsTrackMeta[] = [
  {
    id: "getting-started",
    isInternal: false,
    audience: "all",
    icon: "rocket",
    badge: {
      id: "Untuk semua peran",
      en: "For every role",
    },
    title: {
      id: "Mulai & Gambaran Produk",
      en: "Getting Started & Product Overview",
    },
    shortTitle: {
      id: "Mulai",
      en: "Getting Started",
    },
    description: {
      id: "Gambaran produk Tampiloka: cara kerja platform untuk banyak outlet yang datanya terpisah, dan panduan memilih bacaan sesuai peran Anda.",
      en: "How Tampiloka works as one platform for many outlets, and how to choose the guide for your role.",
    },
  },
  {
    id: "owner-manager",
    isInternal: false,
    audience: "owner-manager",
    icon: "building-2",
    badge: {
      id: "Untuk pemilik & manajer",
      en: "For owners & managers",
    },
    title: {
      id: "Panduan Pemilik & Manajer",
      en: "Guide for Owners & Managers",
    },
    shortTitle: {
      id: "Pemilik & Manajer",
      en: "Owners & Managers",
    },
    description: {
      id: "Panduan pemilik dan manajer untuk aktivasi akun, pengaturan outlet, menu dan stok, tim dan peran, serta laporan shift.",
      en: "For owners and managers: account activation, outlet settings, menu and stock, team roles, and shift reports.",
    },
  },
  {
    id: "cashier-kitchen",
    isInternal: false,
    audience: "cashier-kitchen",
    icon: "store",
    badge: {
      id: "Untuk kasir & dapur",
      en: "For cashiers & kitchen staff",
    },
    title: {
      id: "Panduan Kasir & Dapur",
      en: "Guide for Cashiers & Kitchen Staff",
    },
    shortTitle: {
      id: "Kasir & Dapur",
      en: "Cashiers & Kitchen",
    },
    description: {
      id: "Panduan kasir dan tim dapur untuk memasang aplikasi, membuka dan menutup shift, menangani pesanan dan pembayaran, dan memeriksa masalah harian di POS.",
      en: "For cashiers and kitchen teams: install the app, open and close shifts, handle orders and payments, and check daily POS problems.",
    },
  },
  {
    id: "internal",
    isInternal: true,
    audience: "internal",
    icon: "shield-check",
    badge: {
      id: "Internal",
      en: "Internal",
    },
    title: {
      id: "Dokumentasi Internal",
      en: "Internal Documentation",
    },
    shortTitle: {
      id: "Internal",
      en: "Internal",
    },
    description: {
      id: "Dokumentasi operasional untuk tim Tampiloka: arsitektur, onboarding klien, CLI, secret, provisioning operator, rilis, dan runbook.",
      en: "Operations documentation for the Tampiloka team: architecture, client onboarding, CLI, secrets, operator provisioning, releases, and runbooks.",
    },
  },
];

export const DOCS_PAGES: DocsPageMeta[] = [
  // -- Track: getting-started (public, audience: all) --
  {
    track: "getting-started",
    slug: "product-overview",
    href: "/docs/getting-started/product-overview",
    isInternal: false,
    audience: "all",
    badges: [{ label: { id: "Klien", en: "Client" }, variant: "client" }],
    title: {
      id: "Gambaran Produk Tampiloka",
      en: "Tampiloka Product Overview",
    },
    shortTitle: {
      id: "Gambaran Produk",
      en: "Product Overview",
    },
    summary: {
      id: "Katalog publik, POS kasir dan dapur, serta aplikasi Android dan desktop Tampiloka dalam satu platform.",
      en: "The public catalog, cashier and kitchen POS, and the Android and desktop apps, all on one Tampiloka platform.",
    },
    keywords: {
      id: ["gambaran produk", "ekosistem", "tampiloka", "pos", "katalog publik"],
      en: ["product overview", "ecosystem", "tampiloka", "pos", "public catalog"],
    },
    readingTimeMinutes: 5,
  },
  {
    track: "getting-started",
    slug: "architecture-domains",
    href: "/docs/getting-started/architecture-domains",
    isInternal: false,
    audience: "all",
    badges: [{ label: { id: "Klien", en: "Client" }, variant: "client" }],
    title: {
      id: "Arsitektur Multi-Tenant & Empat Domain",
      en: "Multi-Tenant Architecture & Four Domains",
    },
    shortTitle: {
      id: "Arsitektur & Domain",
      en: "Architecture & Domains",
    },
    summary: {
      id: "Satu platform Tampiloka untuk banyak outlet dengan data yang terpisah, dibagi ke dalam empat domain utama.",
      en: "One Tampiloka platform serves many outlets with separate data, organized into four main domains.",
    },
    keywords: {
      id: ["multi-tenant", "arsitektur", "isolasi tenant", "domain"],
      en: ["multi-tenant", "architecture", "tenant isolation", "domains"],
    },
    readingTimeMinutes: 7,
  },
  {
    track: "getting-started",
    slug: "choose-your-role",
    href: "/docs/getting-started/choose-your-role",
    isInternal: false,
    audience: "all",
    badges: [{ label: { id: "Klien", en: "Client" }, variant: "client" }],
    title: {
      id: "Pilih Panduan Sesuai Peran Anda",
      en: "Choose the Guide for Your Role",
    },
    shortTitle: {
      id: "Pilih Peran Anda",
      en: "Choose Your Role",
    },
    summary: {
      id: "Panduan untuk pemilik, manajer, kasir, dan tim dapur, beserta urutan baca yang disarankan untuk tiap peran.",
      en: "Guides for owners, managers, cashiers, and kitchen teams, with a suggested reading order for each role.",
    },
    keywords: {
      id: ["peran", "owner", "manager", "kasir", "dapur", "panduan"],
      en: ["roles", "owner", "manager", "cashier", "kitchen", "guide"],
    },
    readingTimeMinutes: 4,
  },

  // -- Track: owner-manager (public, audience: owner-manager) --
  {
    track: "owner-manager",
    slug: "account-activation",
    href: "/docs/owner-manager/account-activation",
    isInternal: false,
    audience: "owner-manager",
    badges: [{ label: { id: "Klien", en: "Client" }, variant: "client" }],
    title: {
      id: "Aktivasi Akun & Undangan",
      en: "Account Activation & Invitations",
    },
    shortTitle: {
      id: "Aktivasi Akun",
      en: "Account Activation",
    },
    summary: {
      id: "Cara pemilik dan anggota tim mengaktifkan akun lewat undangan, dan langkah pertama setelah undangan diterima.",
      en: "How owners and team members activate their accounts by invitation, and what to do first after you accept an invitation.",
    },
    keywords: {
      id: ["aktivasi akun", "undangan", "invitation", "owner", "tim"],
      en: ["account activation", "invitations", "owner", "team"],
    },
    readingTimeMinutes: 5,
  },
  {
    track: "owner-manager",
    slug: "outlet-controls",
    href: "/docs/owner-manager/outlet-controls",
    isInternal: false,
    audience: "owner-manager",
    badges: [{ label: { id: "Klien", en: "Client" }, variant: "client" }],
    title: {
      id: "Kelola Outlet, Pesanan Online & Kebijakan",
      en: "Manage Outlets, Online Ordering & Policies",
    },
    shortTitle: {
      id: "Kendali Outlet",
      en: "Outlet Controls",
    },
    summary: {
      id: "Profil outlet, tombol pesanan online, dan kebijakan operasional yang dipakai POS ketika memproses pesanan.",
      en: "The outlet profile, the online ordering switch, and the operational policies POS uses when it processes orders.",
    },
    keywords: {
      id: ["outlet", "toggle pesanan", "kebijakan", "ordering"],
      en: ["outlet", "ordering toggle", "policies", "ordering"],
    },
    readingTimeMinutes: 6,
  },
  {
    track: "owner-manager",
    slug: "menu-media-stock",
    href: "/docs/owner-manager/menu-media-stock",
    isInternal: false,
    audience: "owner-manager",
    badges: [
      { label: { id: "Klien", en: "Client" }, variant: "client" },
      { label: { id: "POS", en: "POS" }, variant: "pos" },
    ],
    title: {
      id: "Menu, Foto Produk & Stok",
      en: "Menu, Product Photos & Stock",
    },
    shortTitle: {
      id: "Menu, Foto & Stok",
      en: "Menu, Photos & Stock",
    },
    summary: {
      id: "Cara menyusun menu, mengunggah foto produk, dan mengelola stok agar katalog publik dan POS tetap sama.",
      en: "How to build the menu, upload product photos, and manage stock so the public catalog and POS stay in sync.",
    },
    keywords: {
      id: ["menu", "foto produk", "stok", "media", "upload"],
      en: ["menu", "product photos", "stock", "media", "upload"],
    },
    readingTimeMinutes: 8,
  },
  {
    track: "owner-manager",
    slug: "team-roles",
    href: "/docs/owner-manager/team-roles",
    isInternal: false,
    audience: "owner-manager",
    badges: [
      { label: { id: "Klien", en: "Client" }, variant: "client" },
      { label: { id: "Keamanan", en: "Security" }, variant: "security" },
    ],
    title: {
      id: "Tim, Peran & Matriks Akses",
      en: "Team, Roles & Access Matrix",
    },
    shortTitle: {
      id: "Tim & Peran",
      en: "Team & Roles",
    },
    summary: {
      id: "Cara mengundang anggota tim dan membaca matriks akses tiap peran: siapa boleh melihat apa dan melakukan apa.",
      en: "How to invite team members and read the access matrix for each role: who can view what, and who can do what.",
    },
    keywords: {
      id: ["tim", "peran", "matriks akses", "rbac", "izin"],
      en: ["team", "roles", "access matrix", "rbac", "permissions"],
    },
    readingTimeMinutes: 7,
  },
  {
    track: "owner-manager",
    slug: "shift-reports",
    href: "/docs/owner-manager/shift-reports",
    isInternal: false,
    audience: "owner-manager",
    badges: [
      { label: { id: "Klien", en: "Client" }, variant: "client" },
      { label: { id: "POS", en: "POS" }, variant: "pos" },
    ],
    title: {
      id: "Laporan & Rekap Shift",
      en: "Shift Summaries & Daily Reports",
    },
    shortTitle: {
      id: "Laporan Shift",
      en: "Shift Reports",
    },
    summary: {
      id: "Rekap shift dan laporan harian untuk pemilik: penjualan, pembayaran, pembatalan, dan selisih kas.",
      en: "Shift summaries and daily reports for owners: sales, payments, cancellations, and cash differences.",
    },
    keywords: {
      id: ["laporan", "rekap shift", "penjualan", "kas"],
      en: ["reports", "shift summaries", "sales", "cash"],
    },
    readingTimeMinutes: 6,
  },

  // -- Track: cashier-kitchen (public, audience: cashier-kitchen) --
  {
    track: "cashier-kitchen",
    slug: "install-and-sign-in",
    href: "/docs/cashier-kitchen/install-and-sign-in",
    isInternal: false,
    audience: "cashier-kitchen",
    badges: [{ label: { id: "POS", en: "POS" }, variant: "pos" }],
    title: {
      id: "Pasang & Masuk (Web, APK, Desktop)",
      en: "Install & Sign In (Web, APK, Desktop)",
    },
    shortTitle: {
      id: "Pasang & Masuk",
      en: "Install & Sign In",
    },
    summary: {
      id: "Tiga cara memasang POS (web, APK Android, dan desktop), dan langkah masuk pertama untuk tiap cara.",
      en: "Three ways to install POS (web, Android APK, and desktop), and the first sign-in steps for each one.",
    },
    keywords: {
      id: ["install", "pasang", "apk", "desktop", "masuk", "login"],
      en: ["install", "apk", "desktop", "sign in", "login"],
    },
    readingTimeMinutes: 6,
  },
  {
    track: "cashier-kitchen",
    slug: "open-shift-cashier",
    href: "/docs/cashier-kitchen/open-shift-cashier",
    isInternal: false,
    audience: "cashier-kitchen",
    badges: [{ label: { id: "POS", en: "POS" }, variant: "pos" }],
    title: {
      id: "Buka Shift & Transaksi Kasir",
      en: "Open Shift & Cashier Transactions",
    },
    shortTitle: {
      id: "Buka Shift & Kasir",
      en: "Open Shift & Cashier",
    },
    summary: {
      id: "Buka shift dengan saldo awal kas, lalu catat transaksi kasir harian di POS.",
      en: "Open a shift with starting cash, then record everyday cashier transactions in POS.",
    },
    keywords: {
      id: ["buka shift", "kasir", "transaksi", "saldo awal"],
      en: ["open shift", "cashier", "transactions", "starting balance"],
    },
    readingTimeMinutes: 7,
  },
  {
    track: "cashier-kitchen",
    slug: "kitchen-workflow",
    href: "/docs/cashier-kitchen/kitchen-workflow",
    isInternal: false,
    audience: "cashier-kitchen",
    badges: [{ label: { id: "POS", en: "POS" }, variant: "pos" }],
    title: {
      id: "Alur Dapur & Status Pesanan",
      en: "Kitchen Workflow & Order Statuses",
    },
    shortTitle: {
      id: "Alur Dapur",
      en: "Kitchen Workflow",
    },
    summary: {
      id: "Status pesanan dari masuk sampai selesai, dan cara layar dapur menyusun antrian kerja tim dapur.",
      en: "Order statuses from incoming to completed, and how the kitchen screen organizes the work queue for the kitchen team.",
    },
    keywords: {
      id: ["dapur", "kitchen", "status pesanan", "alur pesanan"],
      en: ["kitchen", "order statuses", "workflow"],
    },
    readingTimeMinutes: 6,
  },
  {
    track: "cashier-kitchen",
    slug: "incoming-orders",
    href: "/docs/cashier-kitchen/incoming-orders",
    isInternal: false,
    audience: "cashier-kitchen",
    badges: [{ label: { id: "POS", en: "POS" }, variant: "pos" }],
    title: {
      id: "Pesanan Masuk: Terima & Tolak",
      en: "Incoming Orders: Accept & Reject",
    },
    shortTitle: {
      id: "Pesanan Masuk",
      en: "Incoming Orders",
    },
    summary: {
      id: "Pesanan online yang masuk: kapan pesanan diterima, kapan ditolak, dan pengaruhnya ke pelanggan dan stok.",
      en: "Incoming online orders: when to accept or reject one, and how your choice affects customers and stock.",
    },
    keywords: {
      id: ["pesanan masuk", "terima", "tolak", "incoming orders"],
      en: ["incoming orders", "accept", "reject"],
    },
    readingTimeMinutes: 5,
  },
  {
    track: "cashier-kitchen",
    slug: "bills-payments-cancellations",
    href: "/docs/cashier-kitchen/bills-payments-cancellations",
    isInternal: false,
    audience: "cashier-kitchen",
    badges: [{ label: { id: "POS", en: "POS" }, variant: "pos" }],
    title: {
      id: "Tagihan, Pembayaran & Pembatalan",
      en: "Bills, Payments & Cancellations",
    },
    shortTitle: {
      id: "Tagihan & Pembayaran",
      en: "Bills & Payments",
    },
    summary: {
      id: "Cetak tagihan, terima pembayaran tunai dan non-tunai, dan tangani pembatalan sesuai prosedurnya.",
      en: "Print bills, accept cash and cashless payments, and follow the procedure for cancellations.",
    },
    keywords: {
      id: ["tagihan", "pembayaran", "pembatalan", "bill", "payment"],
      en: ["bills", "payments", "cancellations"],
    },
    readingTimeMinutes: 7,
  },
  {
    track: "cashier-kitchen",
    slug: "close-shift-reconciliation",
    href: "/docs/cashier-kitchen/close-shift-reconciliation",
    isInternal: false,
    audience: "cashier-kitchen",
    badges: [{ label: { id: "POS", en: "POS" }, variant: "pos" }],
    title: {
      id: "Tutup Shift & Rekonsiliasi Kas",
      en: "Close Shift & Cash Reconciliation",
    },
    shortTitle: {
      id: "Tutup Shift",
      en: "Close Shift",
    },
    summary: {
      id: "Tutup shift, hitung kas fisik, periksa selisihnya, lalu serahkan laporan ke pemilik.",
      en: "Close the shift, count the physical cash, check the difference, and hand the report to the owner.",
    },
    keywords: {
      id: ["tutup shift", "rekonsiliasi", "kas", "selisih"],
      en: ["close shift", "reconciliation", "cash", "variance"],
    },
    readingTimeMinutes: 6,
  },
  {
    track: "cashier-kitchen",
    slug: "daily-troubleshooting",
    href: "/docs/cashier-kitchen/daily-troubleshooting",
    isInternal: false,
    audience: "cashier-kitchen",
    badges: [
      { label: { id: "POS", en: "POS" }, variant: "pos" },
      { label: { id: "Catatan Demo", en: "Demo note" }, variant: "demo-note" },
    ],
    title: {
      id: "Troubleshooting Operasional Harian",
      en: "Daily Operations Troubleshooting",
    },
    shortTitle: {
      id: "Troubleshooting Harian",
      en: "Daily Troubleshooting",
    },
    summary: {
      id: "Langkah memeriksa masalah harian: gagal masuk, pesanan macet, printer bermasalah, dan jaringan putus.",
      en: "Steps for daily problems: failed sign-ins, stuck orders, printer trouble, and network outages.",
    },
    keywords: {
      id: ["troubleshooting", "masalah", "operasional harian", "printer", "jaringan"],
      en: ["troubleshooting", "daily operations", "printer", "network"],
    },
    readingTimeMinutes: 8,
  },

  // -- Track: internal (isInternal: true) --
  {
    track: "internal",
    slug: "architecture-and-domains",
    href: "/docs/internal/architecture-and-domains",
    isInternal: true,
    audience: "internal",
    badges: [{ label: { id: "Internal", en: "Internal" }, variant: "internal" }],
    title: {
      id: "Arsitektur Internal & Peta Domain",
      en: "Internal Architecture & Domain Map",
    },
    shortTitle: {
      id: "Arsitektur Internal",
      en: "Internal Architecture",
    },
    summary: {
      id: "Peta domain untuk tim Tampiloka: batas modul, pemilik kode tiap domain, dan cara data tenant dipisahkan.",
      en: "The domain map for the Tampiloka team: module boundaries, code owners, and how tenant data stays separate.",
    },
    keywords: {
      id: ["arsitektur internal", "peta domain", "multi-tenant", "isolasi"],
      en: ["internal architecture", "domain map", "multi-tenant", "isolation"],
    },
    readingTimeMinutes: 10,
  },
  {
    track: "internal",
    slug: "client-onboarding",
    href: "/docs/internal/client-onboarding",
    isInternal: true,
    audience: "internal",
    badges: [{ label: { id: "Internal", en: "Internal" }, variant: "internal" }],
    title: {
      id: "Onboarding Klien Baru",
      en: "New Client Onboarding",
    },
    shortTitle: {
      id: "Onboarding Klien",
      en: "Client Onboarding",
    },
    summary: {
      id: "Langkah onboarding klien baru: buat tenant dan akun pemilik, siapkan outlet pertama, lalu serahkan aksesnya.",
      en: "Onboard a new client step by step: create the tenant and owner account, set up the first outlet, and hand over access.",
    },
    keywords: {
      id: ["onboarding", "klien baru", "tenant", "provisioning"],
      en: ["onboarding", "new client", "tenant", "provisioning"],
    },
    readingTimeMinutes: 9,
  },
  {
    track: "internal",
    slug: "cli-reference",
    href: "/docs/internal/cli-reference",
    isInternal: true,
    audience: "internal",
    badges: [{ label: { id: "Internal", en: "Internal" }, variant: "internal" }],
    title: {
      id: "Referensi CLI `tampiloka`",
      en: "`tampiloka` CLI Reference",
    },
    shortTitle: {
      id: "CLI `tampiloka`",
      en: "`tampiloka` CLI",
    },
    summary: {
      id: "Perintah `tampiloka` untuk operator internal: sintaks, flag, contoh yang aman dipakai, dan perintah yang tidak boleh dijalankan.",
      en: "The `tampiloka` CLI for internal operators: syntax, flags, safe examples, and commands you must not run.",
    },
    keywords: {
      id: ["cli", "tampiloka cli", "perintah", "operator"],
      en: ["cli", "tampiloka cli", "commands", "operator"],
    },
    readingTimeMinutes: 8,
  },
  {
    track: "internal",
    slug: "infisical-github-sync",
    href: "/docs/internal/infisical-github-sync",
    isInternal: true,
    audience: "internal",
    badges: [
      { label: { id: "Internal", en: "Internal" }, variant: "internal" },
      { label: { id: "Keamanan", en: "Security" }, variant: "security" },
    ],
    title: {
      id: "Manajemen Secret Infisical & GitHub Sync",
      en: "Infisical Secrets & GitHub Sync",
    },
    shortTitle: {
      id: "Infisical & GitHub Sync",
      en: "Infisical & GitHub Sync",
    },
    summary: {
      id: "Struktur folder Infisical, rotasi secret, dan sinkronisasi ke GitHub Actions, tanpa menyimpan nilai secret di repo.",
      en: "Infisical folder structure, secret rotation, and sync to GitHub Actions, without storing secret values in the repo.",
    },
    keywords: {
      id: ["infisical", "secret", "github sync", "rotasi"],
      en: ["infisical", "secrets", "github sync", "rotation"],
    },
    readingTimeMinutes: 9,
  },
  {
    track: "internal",
    slug: "operator-provisioning",
    href: "/docs/internal/operator-provisioning",
    isInternal: true,
    audience: "internal",
    badges: [
      { label: { id: "Internal", en: "Internal" }, variant: "internal" },
      { label: { id: "Keamanan", en: "Security" }, variant: "security" },
    ],
    title: {
      id: "Provisioning Operator (`provision:admin`)",
      en: "Operator Provisioning (`provision:admin`)",
    },
    shortTitle: {
      id: "Provisioning Operator",
      en: "Operator Provisioning",
    },
    summary: {
      id: "Cara memakai `provision:admin` untuk membuat akun operator internal, lengkap dengan verifikasi dan catatan audit.",
      en: "How to use `provision:admin` to create an internal operator account, with verification and an audit trail.",
    },
    keywords: {
      id: ["provisioning", "operator", "provision:admin", "admin"],
      en: ["provisioning", "operator", "provision:admin", "admin"],
    },
    readingTimeMinutes: 7,
  },
  {
    track: "internal",
    slug: "native-direct-release",
    href: "/docs/internal/native-direct-release",
    isInternal: true,
    audience: "internal",
    badges: [{ label: { id: "Internal", en: "Internal" }, variant: "internal" }],
    title: {
      id: "Rilis Aplikasi Native Direct-Distribution",
      en: "Native Direct-Distribution Releases",
    },
    shortTitle: {
      id: "Rilis Native",
      en: "Native Releases",
    },
    summary: {
      id: "Rilis aplikasi native di luar toko aplikasi: build, penandatanganan, distribusi langsung, dan pemeriksaan update.",
      en: "Release native apps outside an app store: build, signing, direct distribution, and update checks.",
    },
    keywords: {
      id: ["rilis", "native", "direct distribution", "apk", "desktop"],
      en: ["release", "native", "direct distribution", "apk", "desktop"],
    },
    readingTimeMinutes: 8,
  },
  {
    track: "internal",
    slug: "operations-and-incidents",
    href: "/docs/internal/operations-and-incidents",
    isInternal: true,
    audience: "internal",
    badges: [
      { label: { id: "Internal", en: "Internal" }, variant: "internal" },
      { label: { id: "Keamanan", en: "Security" }, variant: "security" },
    ],
    title: {
      id: "Runbook Operasional, Backup Turso & Insiden",
      en: "Operations Runbook, Turso Backup & Incidents",
    },
    shortTitle: {
      id: "Runbook & Insiden",
      en: "Runbook & Incidents",
    },
    summary: {
      id: "Runbook tim untuk pemeriksaan harian, backup Turso, dan langkah yang diambil saat insiden terjadi.",
      en: "The team runbook for daily checks and Turso backups, and what to do when an incident occurs.",
    },
    keywords: {
      id: ["runbook", "operasional", "backup turso", "insiden"],
      en: ["runbook", "operations", "turso backup", "incidents"],
    },
    readingTimeMinutes: 12,
  },
  {
    track: "internal",
    slug: "rbac-command-matrix",
    href: "/docs/internal/rbac-command-matrix",
    isInternal: true,
    audience: "internal",
    badges: [
      { label: { id: "Internal", en: "Internal" }, variant: "internal" },
      { label: { id: "Keamanan", en: "Security" }, variant: "security" },
    ],
    title: {
      id: "Lampiran: Matriks Peran & Perintah",
      en: "Appendix: Role & Command Matrix",
    },
    shortTitle: {
      id: "Matriks Peran & Perintah",
      en: "Role & Command Matrix",
    },
    summary: {
      id: "Matriks peran terhadap perintah dan kemampuan, untuk referensi otorisasi internal.",
      en: "Which commands and capabilities each role can use, as an internal authorization reference.",
    },
    keywords: {
      id: ["lampiran", "matriks peran", "matriks perintah", "rbac"],
      en: ["appendix", "role matrix", "command matrix", "rbac"],
    },
    readingTimeMinutes: 9,
  },
];

/**
 * Track metadata by id.
 *
 * `DocsTrackId` is a closed union and the manifest is complete, so a miss is
 * a programming error (e.g. unchecked runtime input). This throws rather
 * than returning `undefined` so callers with typed ids stay ergonomic.
 */
export function getTrackMeta(track: DocsTrackId): DocsTrackMeta {
  const meta = DOCS_TRACKS.find((t) => t.id === track);
  if (!meta) {
    throw new Error(`Unknown docs track: ${track}`);
  }
  return meta;
}

/** Page metadata by track + slug, or `undefined` when no such page exists. */
export function getPageMeta(
  track: DocsTrackId,
  slug: string,
): DocsPageMeta | undefined {
  return DOCS_PAGES.find((p) => p.track === track && p.slug === slug);
}

/** All pages of a track, in manifest (sidebar) order. */
export function getTrackPages(track: DocsTrackId): DocsPageMeta[] {
  return DOCS_PAGES.filter((p) => p.track === track);
}

/** Every public page. Strictly excludes `isInternal === true` pages. */
export function getPublicPages(): DocsPageMeta[] {
  return DOCS_PAGES.filter((p) => !p.isInternal);
}

/**
 * Previous/next page within a track, in manifest order.
 *
 * Leak guard: when `includeInternal` is `false`, internal pages are removed
 * from the candidate pool *before* neighbours are computed, so a public
 * reader can never receive an internal page as `prev`/`next`, and asking for
 * neighbours of an internal page as a public user yields
 * `{ prev: undefined, next: undefined }`. Pass `includeInternal: true` only
 * on the authenticated internal surface.
 */
export function getAdjacentPages(
  track: DocsTrackId,
  slug: string,
  includeInternal: boolean,
): DocsAdjacentPages {
  const pool = includeInternal
    ? getTrackPages(track)
    : getTrackPages(track).filter((p) => !p.isInternal);
  const index = pool.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { prev: undefined, next: undefined };
  }
  return {
    prev: pool[index - 1],
    next: pool[index + 1],
  };
}
