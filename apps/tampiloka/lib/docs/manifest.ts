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
 * Documentation manifest — the single source of truth for tracks and pages.
 *
 * Exactly 4 tracks and 23 pages:
 * - `getting-started`  (public, 3 pages, audience `all`)
 * - `owner-manager`    (public, 5 pages, audience `owner-manager`)
 * - `cashier-kitchen`  (public, 7 pages, audience `cashier-kitchen`)
 * - `internal`         (internal, 8 pages, audience `internal`)
 *
 * Every `href` is `/docs/${track}/${slug}` (internal: `/docs/internal/${slug}`).
 * Content authors: keep this order — the sidebar, prev/next navigation, and
 * search all derive their ordering from these arrays.
 */

export const DOCS_TRACKS: DocsTrackMeta[] = [
  {
    id: "getting-started",
    isInternal: false,
    audience: "all",
    icon: "rocket",
    badge: {
      id: "Mulai di sini",
      en: "Start here",
    },
    title: {
      id: "Mulai & Gambaran Produk",
      en: "Getting Started & Product Overview",
    },
    shortTitle: {
      id: "Mulai",
      en: "Start",
    },
    description: {
      id: "Gambaran ekosistem Tampiloka, arsitektur multi-tenant, dan cara memilih panduan sesuai peran Anda.",
      en: "An overview of the Tampiloka ecosystem, multi-tenant architecture, and how to pick the guide that matches your role.",
    },
  },
  {
    id: "owner-manager",
    isInternal: false,
    audience: "owner-manager",
    icon: "building-2",
    badge: {
      id: "Untuk Owner & Manager",
      en: "For Owners & Managers",
    },
    title: {
      id: "Panduan Owner & Manager",
      en: "Owner & Manager Guide",
    },
    shortTitle: {
      id: "Owner & Manager",
      en: "Owners & Managers",
    },
    description: {
      id: "Aktivasi akun, kendali outlet, menu dan stok, tim dan peran, serta laporan shift untuk pemilik dan manager.",
      en: "Account activation, outlet controls, menu and stock, team and roles, and shift reporting for owners and managers.",
    },
  },
  {
    id: "cashier-kitchen",
    isInternal: false,
    audience: "cashier-kitchen",
    icon: "store",
    badge: {
      id: "Untuk Kasir & Dapur",
      en: "For Cashiers & Kitchen",
    },
    title: {
      id: "Panduan Kasir & Dapur",
      en: "Cashier & Kitchen Guide",
    },
    shortTitle: {
      id: "Kasir & Dapur",
      en: "Cashiers & Kitchen",
    },
    description: {
      id: "Pasang aplikasi, buka shift, alur dapur dan status pesanan, pembayaran, tutup shift, hingga troubleshooting harian.",
      en: "Install the apps, open a shift, kitchen workflow and order statuses, payments, close shift, and daily troubleshooting.",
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
      id: "Arsitektur internal, onboarding klien, referensi CLI, manajemen secret, provisioning operator, rilis, dan runbook operasional tim Tampiloka.",
      en: "Internal architecture, client onboarding, CLI reference, secrets management, operator provisioning, releases, and the Tampiloka team operations runbook.",
    },
  },
];

export const DOCS_PAGES: DocsPageMeta[] = [
  // ── Track: getting-started (public, audience: all) ──────────────────────
  {
    track: "getting-started",
    slug: "product-overview",
    href: "/docs/getting-started/product-overview",
    isInternal: false,
    audience: "all",
    badges: [{ label: { id: "Klien", en: "Client" }, variant: "client" }],
    title: {
      id: "Gambaran Produk & Ekosistem",
      en: "Product Overview & Ecosystem",
    },
    shortTitle: {
      id: "Gambaran Produk",
      en: "Product Overview",
    },
    summary: {
      id: "Mengenal ekosistem Tampiloka — katalog publik, POS kasir dan dapur, serta aplikasi Android dan desktop yang terhubung ke satu platform.",
      en: "Meet the Tampiloka ecosystem — the public catalog, cashier and kitchen POS, and the Android and desktop apps connected to one platform.",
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
      id: "Arsitektur Multi-Tenant & 4 Domain",
      en: "Multi-Tenant Architecture & 4 Domains",
    },
    shortTitle: {
      id: "Arsitektur & Domain",
      en: "Architecture & Domains",
    },
    summary: {
      id: "Bagaimana satu platform melayani banyak outlet secara terisolasi, dan empat domain utama yang membagi tanggung jawab sistem.",
      en: "How one platform serves many outlets in isolation, and the four core domains that divide the system's responsibilities.",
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
      id: "Pilih Peran & Panduan Anda",
      en: "Choose Your Role & Guide",
    },
    shortTitle: {
      id: "Pilih Peran Anda",
      en: "Choose Your Role",
    },
    summary: {
      id: "Pemilik, manager, kasir, atau dapur — temukan panduan yang sesuai peran Anda dan urutan bacaan yang disarankan.",
      en: "Owner, manager, cashier, or kitchen — find the guide that matches your role and the recommended reading order.",
    },
    keywords: {
      id: ["peran", "owner", "manager", "kasir", "dapur", "panduan"],
      en: ["roles", "owner", "manager", "cashier", "kitchen", "guide"],
    },
    readingTimeMinutes: 4,
  },

  // ── Track: owner-manager (public, audience: owner-manager) ─────────────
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
      id: "Cara akun owner dan anggota tim diaktifkan melalui undangan, dan apa yang harus dilakukan penerima undangan pertama kali.",
      en: "How owner and team-member accounts are activated through invitations, and what invite recipients do on first sign-in.",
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
      id: "Kelola Outlet, Toggle Pesanan & Kebijakan",
      en: "Outlet Controls, Ordering Toggle & Policies",
    },
    shortTitle: {
      id: "Kendali Outlet",
      en: "Outlet Controls",
    },
    summary: {
      id: "Mengatur profil outlet, menyalakan atau mematikan pesanan online, serta kebijakan operasional yang membaca sistem POS.",
      en: "Manage the outlet profile, turn online ordering on or off, and set the operational policies the POS reads.",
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
      id: "Menyusun menu, mengunggah foto produk, dan mengelola stok agar katalog publik dan POS selalu sinkron.",
      en: "Build the menu, upload product photos, and manage stock so the public catalog and POS stay in sync.",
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
      id: "Mengundang anggota tim dan memahami matriks akses: siapa yang boleh melihat dan melakukan apa di setiap peran.",
      en: "Invite team members and understand the access matrix: who may view and do what in each role.",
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
      id: "Membaca rekap shift dan laporan harian: penjualan, pembayaran, pembatalan, dan selisih kas dari perspektif owner.",
      en: "Read shift summaries and daily reports: sales, payments, cancellations, and cash differences from the owner's view.",
    },
    keywords: {
      id: ["laporan", "rekap shift", "penjualan", "kas"],
      en: ["reports", "shift summaries", "sales", "cash"],
    },
    readingTimeMinutes: 6,
  },

  // ── Track: cashier-kitchen (public, audience: cashier-kitchen) ──────────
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
      id: "Tiga jalur pemasangan POS — web, APK Android, dan aplikasi desktop — serta langkah masuk pertama yang benar.",
      en: "The three POS install paths — web, Android APK, and desktop app — and the correct first sign-in steps.",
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
      id: "Membuka shift dengan saldo awal kas, lalu menjalankan transaksi kasir sehari-hari di mode POS.",
      en: "Open a shift with the starting cash float, then run everyday cashier transactions in POS mode.",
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
      id: "Memahami status pesanan dari masuk hingga selesai dan cara layar dapur memandu antrian kerja tim.",
      en: "Understand order statuses from incoming to completed and how the kitchen screen guides the team's work queue.",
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
      id: "Menanggapi pesanan online yang masuk — kapan menerima, kapan menolak, dan dampaknya ke pelanggan dan stok.",
      en: "Respond to incoming online orders — when to accept, when to reject, and the impact on customers and stock.",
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
      id: "Mencetak tagihan, menerima pembayaran tunai dan non-tunai, serta menangani pembatalan dengan aman.",
      en: "Print bills, take cash and cashless payments, and handle cancellations safely.",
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
      id: "Menutup shift, menghitung kas fisik, dan merekonsiliasi selisih sebelum menyerahkan laporan ke owner.",
      en: "Close the shift, count physical cash, and reconcile any difference before handing the report to the owner.",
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
      id: "Pohon keputusan untuk masalah operasional harian: tidak bisa masuk, pesanan macet, printer, dan jaringan.",
      en: "A decision tree for daily operational problems: sign-in issues, stuck orders, printers, and network.",
    },
    keywords: {
      id: ["troubleshooting", "masalah", "operasional harian", "printer", "jaringan"],
      en: ["troubleshooting", "daily operations", "printer", "network"],
    },
    readingTimeMinutes: 8,
  },

  // ── Track: internal (isInternal: true) ──────────────────────────────────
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
      id: "Peta domain internal tim Tampiloka: batas modul, kepemilikan kode, dan bagaimana tenant diisolasi di tingkat data.",
      en: "The Tampiloka team's internal domain map: module boundaries, code ownership, and how tenants are isolated at the data layer.",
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
      id: "Pipeline onboarding klien baru dari hari pertama: pembuatan tenant, akun owner, outlet perdana, hingga serah terima akses.",
      en: "The new-client onboarding pipeline from day one: tenant creation, owner account, first outlet, and access handover.",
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
      id: "Referensi perintah CLI tampiloka untuk operator internal: sintaks, flag, contoh aman, dan perintah yang dilarang.",
      en: "Reference for the internal tampiloka CLI: syntax, flags, safe examples, and prohibited commands.",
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
      id: "Struktur folder Infisical, rotasi secret, dan sinkronisasi ke GitHub Actions — tanpa pernah menaruh nilai secret di repo.",
      en: "Infisical folder structure, secret rotation, and sync to GitHub Actions — without ever putting secret values in the repo.",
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
      id: "Prosedur provision:admin untuk membuat akun operator internal dengan aman, termasuk verifikasi dan audit trail.",
      en: "The provision:admin procedure for safely creating internal operator accounts, including verification and audit trail.",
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
      id: "Alur rilis aplikasi native direct-distribution: build, penandatanganan, distribusi langsung, dan verifikasi update.",
      en: "The native direct-distribution release flow: build, signing, direct distribution, and update verification.",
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
      id: "Runbook operasional tim: pemeriksaan harian, backup Turso, dan pohon keputusan saat insiden terjadi.",
      en: "The team's operations runbook: daily checks, Turso backups, and the decision tree when an incident occurs.",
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
      id: "Lampiran: matriks lengkap peran terhadap perintah dan kemampuan, sebagai referensi otorisasi internal.",
      en: "Appendix: the complete matrix of roles against commands and capabilities, as an internal authorization reference.",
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
 * a programming error (e.g. unchecked runtime input) — this throws rather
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

/** Every public page — strictly excludes `isInternal === true` pages. */
export function getPublicPages(): DocsPageMeta[] {
  return DOCS_PAGES.filter((p) => !p.isInternal);
}

/**
 * Previous/next page within a track, in manifest order.
 *
 * Leak guard: when `includeInternal` is `false`, internal pages are removed
 * from the candidate pool *before* neighbours are computed — so a public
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
