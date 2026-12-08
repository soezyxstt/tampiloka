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
 * Exactly 4 tracks and 26 pages:
 * - `getting-started`  (public, 3 pages, audience `all`)
 * - `owner-manager`    (public, 5 pages, audience `owner-manager`)
 * - `cashier-kitchen`  (public, 7 pages, audience `cashier-kitchen`)
 * - `internal`         (internal, 11 pages, audience `internal`)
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
      id: "Mulai",
      en: "Getting Started",
    },
    shortTitle: {
      id: "Mulai",
      en: "Getting Started",
    },
    description: {
      id: "Kenali cara kerja Tampiloka, keamanan data tiap cabang, dan panduan sesuai peran Anda.",
      en: "Learn how Tampiloka works, how each outlet's data stays separate, and where to start for your role.",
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
      id: "Pemilik & Manajer",
      en: "Owners & Managers",
    },
    shortTitle: {
      id: "Pemilik & Manajer",
      en: "Owners & Managers",
    },
    description: {
      id: "Aktifkan akun, atur outlet, kelola menu dan stok, atur peran tim, dan baca laporan shift.",
      en: "Activate accounts, manage outlets, update menus and stock, set team roles, and read shift reports.",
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
      id: "Kasir & Dapur",
      en: "Cashiers & Kitchen",
    },
    shortTitle: {
      id: "Kasir & Dapur",
      en: "Cashiers & Kitchen",
    },
    description: {
      id: "Pasang aplikasi kasir, buka/tutup shift, terima pesanan, kelola dapur, terima pembayaran, dan atasi kendala harian.",
      en: "Set up the POS app, open and close shifts, take orders, run the kitchen queue, process payments, and solve daily issues.",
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
      id: "Internal",
      en: "Internal",
    },
    shortTitle: {
      id: "Internal",
      en: "Internal",
    },
    description: {
      id: "Setup developer, arsitektur, onboarding klien, CLI, secret, rilis native, admin CMS, dan tata kelola operasional.",
      en: "Developer setup, architecture, client onboarding, CLI, secrets, native releases, CMS admin, and operational governance.",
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
      id: "Menu QR pelanggan, kasir, layar dapur, dan pengelolaan outlet dalam satu tempat.",
      en: "Customer QR menu, cashier, kitchen screen, and outlet management in one place.",
    },
    keywords: {
      id: ["gambaran produk", "tampiloka", "kasir", "pos", "qr menu", "katalog pelanggan"],
      en: ["product overview", "tampiloka", "pos", "qr menu", "customer catalog"],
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
      id: "Cara Kerja Portal & Keamanan Data Outlet",
      en: "How the Portal & Outlet Data Separation Work",
    },
    shortTitle: {
      id: "Portal & Data Outlet",
      en: "Portal & Outlet Data",
    },
    summary: {
      id: "Di mana tim membuka Portal, mengapa data dan foto tiap outlet tetap terpisah aman, serta pilihan alur pembayaran.",
      en: "Where your team opens the Portal, how each outlet's data and photos stay separate, and how payment flows work.",
    },
    keywords: {
      id: ["portal", "keamanan data", "outlet", "cabang", "foto menu", "bayar di awal", "bayar di akhir"],
      en: ["portal", "data separation", "outlet", "branch", "menu photos", "pay upfront", "pay at the end"],
    },
    readingTimeMinutes: 6,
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
      id: "Urutan baca praktis untuk pemilik, manajer, kasir, dan tim dapur.",
      en: "Practical reading order for owners, managers, cashiers, and kitchen teams.",
    },
    keywords: {
      id: ["peran", "pemilik", "manajer", "kasir", "dapur", "staf", "panduan"],
      en: ["roles", "owner", "manager", "cashier", "kitchen", "staff", "guide"],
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
      id: "Aktivasi Akun & Undangan Tim",
      en: "Account Activation & Team Invitations",
    },
    shortTitle: {
      id: "Aktivasi Akun",
      en: "Account Activation",
    },
    summary: {
      id: "Cara mengaktifkan akun lewat email undangan dan masuk ke Portal pertama kali.",
      en: "How to activate your account from an email invitation and sign in to the Portal for the first time.",
    },
    keywords: {
      id: ["aktivasi akun", "undangan", "email", "pemilik", "tim"],
      en: ["account activation", "invitations", "email", "owner", "team"],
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
      id: "Atur profil outlet, buka atau tutup pesanan online, dan sesuaikan aturan operasional kasir.",
      en: "Update your outlet profile, turn online ordering on or off, and set daily POS rules.",
    },
    keywords: {
      id: ["outlet", "pesanan online", "buka tutup pesanan", "kebijakan"],
      en: ["outlet", "online ordering", "ordering switch", "policies"],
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
      id: "Susun daftar menu, unggah foto makanan dan minuman, serta tandai stok habis saat ramai.",
      en: "Organize menus, upload food and drink photos, and mark items sold out during rush hours.",
    },
    keywords: {
      id: ["menu", "foto produk", "stok", "stok habis", "unggah foto"],
      en: ["menu", "product photos", "stock", "sold out", "upload"],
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
      id: "Tim, Peran & Hak Akses",
      en: "Team, Roles & Access",
    },
    shortTitle: {
      id: "Tim & Peran",
      en: "Team & Roles",
    },
    summary: {
      id: "Kenali tugas tiap peran staf dan apa saja yang bisa dilakukan masing-masing di Portal.",
      en: "Understand each staff role and what everyone can do inside the Portal.",
    },
    keywords: {
      id: ["tim", "peran", "hak akses", "izin", "staf"],
      en: ["team", "roles", "access", "permissions", "staff"],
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
      id: "Cara membaca rekap shift harian: total penjualan, metode pembayaran, pembatalan, dan selisih kas.",
      en: "How to read daily shift summaries: sales totals, payment methods, cancellations, and cash variance.",
    },
    keywords: {
      id: ["laporan", "rekap shift", "penjualan", "kas", "selisih kas"],
      en: ["reports", "shift summaries", "sales", "cash", "cash variance"],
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
      id: "Pasang & Masuk Aplikasi (Web, Android, Windows)",
      en: "Install & Sign In (Web, Android, Windows)",
    },
    shortTitle: {
      id: "Pasang & Masuk",
      en: "Install & Sign In",
    },
    summary: {
      id: "Cara membuka kasir Tampiloka lewat browser web, aplikasi HP Android, atau komputer Windows.",
      en: "How to open Tampiloka POS on a web browser, Android phone/tablet, or Windows computer.",
    },
    keywords: {
      id: ["pasang", "instalasi", "aplikasi android", "komputer windows", "masuk", "login"],
      en: ["install", "android app", "windows desktop", "web", "sign in", "login"],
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
      id: "Buka shift dengan modal awal kas laci dan catat transaksi pelanggan di meja kasir.",
      en: "Open a shift with starting drawer cash and record customer transactions at the register.",
    },
    keywords: {
      id: ["buka shift", "kasir", "transaksi", "modal awal", "saldo awal"],
      en: ["open shift", "cashier", "transactions", "starting cash"],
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
      id: "Kelola antrean pesanan di layar dapur dari mulai dimasak sampai siap disajikan.",
      en: "Manage the order queue on the kitchen screen from preparation to ready to serve.",
    },
    keywords: {
      id: ["dapur", "antrean dapur", "status pesanan", "alur pesanan"],
      en: ["kitchen", "kitchen queue", "order statuses", "workflow"],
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
      id: "Cara menerima atau menolak pesanan dari QR menu dan merespons panggilan bantuan meja.",
      en: "How to accept or reject QR menu orders and respond to table-help requests.",
    },
    keywords: {
      id: ["pesanan masuk", "terima pesanan", "tolak pesanan", "qr menu", "bantuan meja"],
      en: ["incoming orders", "accept", "reject", "qr menu", "table help"],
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
      id: "Kelola tagihan terbuka, terima pembayaran tunai atau QRIS/non-tunai, dan batalkan item dengan rapi.",
      en: "Manage open bills, accept cash or QRIS/cashless payments, and cancel items cleanly.",
    },
    keywords: {
      id: ["tagihan", "pembayaran", "qris", "non-tunai", "pembatalan"],
      en: ["bills", "payments", "qris", "cashless", "cancellations"],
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
      id: "Tutup Shift & Hitung Kas",
      en: "Close Shift & Cash Count",
    },
    shortTitle: {
      id: "Tutup Shift",
      en: "Close Shift",
    },
    summary: {
      id: "Hitung uang tunai di laci, cek bila ada selisih kas, dan tutup shift kasir dengan aman.",
      en: "Count cash in the drawer, check any variance, and close the cashier shift cleanly.",
    },
    keywords: {
      id: ["tutup shift", "hitung kas", "rekonsiliasi", "kas", "selisih"],
      en: ["close shift", "cash count", "reconciliation", "cash", "variance"],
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
      id: "Solusi Kendala Harian",
      en: "Daily Operations Troubleshooting",
    },
    shortTitle: {
      id: "Kendala Harian",
      en: "Daily Troubleshooting",
    },
    summary: {
      id: "Langkah cepat saat kasir terkunci, pesanan tidak masuk, notifikasi tidak berbunyi, atau gagal masuk.",
      en: "Quick fixes when the register is locked, orders stop coming in, notifications stay silent, or sign-in fails.",
    },
    keywords: {
      id: ["kendala harian", "masalah", "solusi cepat", "notifikasi", "login", "jaringan"],
      en: ["troubleshooting", "daily issues", "notifications", "sign in", "network"],
    },
    readingTimeMinutes: 8,
  },

  // -- Track: internal (isInternal: true) --
  {
    track: "internal",
    slug: "developer-setup",
    href: "/docs/internal/developer-setup",
    isInternal: true,
    audience: "internal",
    badges: [
      { label: { id: "Internal", en: "Internal" }, variant: "internal" },
      { label: { id: "Keamanan", en: "Security" }, variant: "security" },
    ],
    title: {
      id: "Setup Lokal, Katalog Repo & Template Developer",
      en: "Local Setup, Repository & Developer Template Catalog",
    },
    shortTitle: {
      id: "Setup Developer",
      en: "Developer Setup",
    },
    summary: {
      id: "Prasyarat mesin developer, peta lima repo inti dan template, katalog nama env Infisical, checklist secret manual, alur PR, dan publikasi demo publik.",
      en: "Developer machine prerequisites, the five core repos and template map, the Infisical envvar name catalog, the manual secrets checklist, the PR workflow, and public demo publishing.",
    },
    keywords: {
      id: [
        "setup lokal",
        "developer setup",
        "pnpm",
        "infisical",
        "katalog repo",
        "template",
        "env variable",
        "demo publik",
      ],
      en: [
        "local setup",
        "developer setup",
        "pnpm",
        "infisical",
        "repo catalog",
        "templates",
        "environment variables",
        "public demo",
      ],
    },
    readingTimeMinutes: 15,
  },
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
      id: "Lima repo inti, batas modul, domain staging/produksi, dan isolasi tenant.",
      en: "Five core repos, module boundaries, staging/prod domains, and tenant isolation.",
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
      id: "SOP tujuh langkah membuat tenant, R2, DB Turso, dan deploy klien baru.",
      en: "Seven-step SOP to create tenant, R2, Turso DB, and deploy a new client.",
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
      id: "Autentikasi CLI, pola infisical run multi-path, tabel flag lengkap per perintah, contoh operasional, serta pemulihan lease/lock Turso dan retry idempoten.",
      en: "CLI authentication, multi-path infisical run patterns, full per-command flag tables, operational examples, and Turso lease/lock recovery with idempotent retries.",
    },
    keywords: {
      id: ["cli", "tampiloka cli", "perintah", "operator", "infisical", "turso lease"],
      en: ["cli", "tampiloka cli", "commands", "operator", "infisical", "turso lease"],
    },
    readingTimeMinutes: 14,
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
      id: "Struktur folder Infisical, rotasi secret, dan sinkronisasi GitHub Actions.",
      en: "Infisical folder layout, secret rotation, and GitHub Actions sync.",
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
      id: "Membuat, memverifikasi, dan mencabut akses operator via provision:admin.",
      en: "Create, verify, and revoke operator access via provision:admin.",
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
      id: "Build, signing, distribusi langsung APK & desktop, serta cek pembaruan.",
      en: "Build, signing, direct APK & desktop distribution, and update checks.",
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
      id: "Pemeriksaan harian, backup Turso, dan alur penanganan insiden.",
      en: "Daily checks, Turso backups, and incident response workflow.",
    },
    keywords: {
      id: ["runbook", "operasional", "backup turso", "insiden"],
      en: ["runbook", "operations", "turso backup", "incidents"],
    },
    readingTimeMinutes: 12,
  },
  {
    track: "internal",
    slug: "staff-cms-admin",
    href: "/docs/internal/staff-cms-admin",
    isInternal: true,
    audience: "internal",
    badges: [{ label: { id: "Internal", en: "Internal" }, variant: "internal" }],
    title: {
      id: "Panduan Admin Situs `tampiloka.site`: CMS, Form Builder, SEO & Harga",
      en: "Site Admin Guide for `tampiloka.site`: CMS, Form Builder, SEO & Pricing",
    },
    shortTitle: {
      id: "Admin Situs & CMS",
      en: "Site Admin & CMS",
    },
    summary: {
      id: "Akses /admin lewat Identity tunggal, kelola konten & portofolio, Form Builder, SEO, dan SOP pembaruan harga untuk staff non-developer.",
      en: "Access /admin through single Identity, manage content & portfolio, Form Builder, SEO, and the pricing update SOP for non-developer staff.",
    },
    keywords: {
      id: ["admin situs", "cms", "form builder", "seo", "harga", "staff"],
      en: ["site admin", "cms", "form builder", "seo", "pricing", "staff"],
    },
    readingTimeMinutes: 12,
  },
  {
    track: "internal",
    slug: "management-operations",
    href: "/docs/internal/management-operations",
    isInternal: true,
    audience: "internal",
    badges: [
      { label: { id: "Internal", en: "Internal" }, variant: "internal" },
      { label: { id: "Keamanan", en: "Security" }, variant: "security" },
    ],
    title: {
      id: "Tata Kelola Manajemen, Approval Go-Live, Biaya, Support SLA & Akses Staf",
      en: "Management Governance, Go-Live Approval, Costs, Support SLA & Staff Access",
    },
    shortTitle: {
      id: "Tata Kelola & Operasional",
      en: "Governance & Operations",
    },
    summary: {
      id: "Inventaris vendor, ambang upgrade Cloudflare Workers, sign-off go-live klien, SLA support, dan SOP Joiner/Mover/Leaver keamanan akun.",
      en: "Vendor inventory, Cloudflare Workers upgrade thresholds, client go-live sign-off, support SLA, and the Joiner/Mover/Leaver account-access SOP.",
    },
    keywords: {
      id: [
        "tata kelola",
        "go-live",
        "approval",
        "sla",
        "biaya",
        "akses staf",
        "joiner mover leaver",
      ],
      en: [
        "governance",
        "go-live",
        "approval",
        "sla",
        "costs",
        "staff access",
        "joiner mover leaver",
      ],
    },
    readingTimeMinutes: 13,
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
      id: "Referensi lengkap pemetaan peran ke perintah dan kapabilitas.",
      en: "Complete reference mapping roles to commands and capabilities.",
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
