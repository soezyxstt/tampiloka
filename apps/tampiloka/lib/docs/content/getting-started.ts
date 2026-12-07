import type { DocsLocale, DocsPageContent } from "../types";

/**
 * Track 1 — Getting Started (3 pages, `id` canonical + `en` mirror).
 * Slugs, titles, summaries, and reading times track `../manifest.ts` exactly.
 */
export const GETTING_STARTED_PAGES: Record<DocsLocale, Record<string, DocsPageContent>> = {
  id: {
    "product-overview": {
      slug: "product-overview",
      track: "getting-started",
      locale: "id",
      title: "Gambaran Produk & Ekosistem",
      summary:
        "Mengenal ekosistem Tampiloka — katalog publik, POS kasir dan dapur, serta aplikasi Android dan desktop yang terhubung ke satu platform.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-07",
      leadVisual: "system-architecture",
      sections: [
        {
          id: "ekosistem-satu-pandangan",
          heading: "Ekosistem dalam Satu Pandangan",
          eyebrow: "Mulai di sini",
          blocks: [
            {
              type: "paragraph",
              text: "Tampiloka adalah satu platform untuk menjalankan outlet Anda: pelanggan melihat katalog dan memesan, tim bekerja di POS, dan Anda mengawasi semuanya dari satu akun. Pembaca halaman ini cukup memahami peta besarnya — detail alur kerja ada di track sesuai peran Anda.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "Empat domain, satu platform",
              caption:
                "Situs pemasaran, Identity untuk masuk, Portal workspace untuk tim, dan subdomain pelanggan per outlet — semuanya terhubung, masing-masing dengan satu tugas jelas.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Katalog Pelanggan",
                  description:
                    "Landing per outlet di subdomain pelanggan Anda. Pelanggan membuka QR menu, melihat menu dan foto, lalu mengirim pesanan.",
                  badge: "Untuk pelanggan",
                  icon: "store",
                },
                {
                  title: "Portal Workspace",
                  description:
                    "Ruang kerja tim di app.tampiloka.site untuk kasir, pesanan, dapur, menu, meja, tagihan, dan staf.",
                  badge: "Untuk tim",
                  icon: "monitor-smartphone",
                },
                {
                  title: "Identity",
                  description:
                    "Satu pintu masuk aman di auth.tampiloka.site untuk verifikasi email, lupa kata sandi, dan reset kata sandi.",
                  badge: "Untuk semua pengguna",
                  icon: "shield-check",
                },
              ],
            },
          ],
        },
        {
          id: "empat-domain-produksi",
          heading: "Empat Domain Produksi",
          blocks: [
            {
              type: "paragraph",
              text: "Setiap domain menangani satu tanggung jawab agar aman dan mudah dirawat. Anda cukup mengingat dua yang paling sering dipakai: subdomain outlet Anda untuk pelanggan, dan app.tampiloka.site untuk tim.",
            },
            {
              type: "table",
              caption: "Domain produksi dan tugasnya",
              headers: ["Domain", "Dipakai untuk", "Siapa yang membuka"],
              rows: [
                [
                  "tampiloka.site",
                  "Situs pemasaran, halaman masuk, dokumentasi, kebijakan privasi, dan syarat layanan",
                  "Pengunjung & calon pelanggan",
                ],
                [
                  "auth.tampiloka.site",
                  "Masuk aman (OAuth PKCE S256), verifikasi email, lupa & reset kata sandi",
                  "Owner, manager, kasir, dapur, staf",
                ],
                [
                  "app.tampiloka.site",
                  "Universal Workspace Portal — Web, APK Android, dan Desktop Windows (Tauri)",
                  "Tim outlet Anda",
                ],
                [
                  "<client>.clients.tampiloka.site",
                  "Landing & QR menu per pelanggan, dengan database dan penyimpanan privat per outlet",
                  "Pelanggan outlet Anda",
                ],
              ],
            },
            {
              type: "callout",
              tone: "demo",
              title: "cafe.tampiloka.site adalah demo, bukan produksi",
              body: "cafe.tampiloka.site adalah demo publik interaktif yang selalu diberi label Demo/Starter. Fitur yang Anda temui di sana — misalnya pembuatan katalog dan pengaturan kebijakan — belum tentu tersedia di Portal produksi. Tandai setiap box abu-abu berlabel demo sebagai bahan latihan, bukan panduan operasional outlet Anda.",
            },
          ],
        },
        {
          id: "portal-produksi",
          heading: "Portal Produksi: Satu Layar untuk Tim",
          blocks: [
            {
              type: "paragraph",
              text: "Portal produksi memakai workspace kasir yang sama di web, Android, dan desktop. Tabnya dirancang mengikuti alur shift: terima pesanan, sajikan di dapur, kelola menu, lalu tagih pembayaran.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-owner",
              title: "Anatomi Portal produksi",
              caption:
                "Tab Kasir, Pesanan, Dapur, Menu, Meja, Tagihan, dan Staf — permukaan yang sama untuk owner, manager, kasir, dan dapur, dengan aksi berbeda per peran.",
            },
            {
              type: "table",
              caption: "Tab Portal produksi dan fungsinya",
              headers: ["Tab", "Isi utama", "Dipakai terutama oleh"],
              rows: [
                ["Kasir", "Transaksi penjualan di meja kasir", "Kasir"],
                ["Pesanan", "Pesanan masuk dari pelanggan dan operasional meja", "Kasir & manager"],
                ["Dapur", "Antrian unit dapur yang sedang dikerjakan", "Dapur"],
                ["Menu", "Tandai habis / Buka penjualan untuk owner, admin, manager", "Owner, admin, manager"],
                ["Meja", "Kondisi meja dan layanan pelanggan", "Kasir"],
                ["Tagihan", "Tagihan terbuka hingga lunas", "Kasir & manager"],
                ["Staf", "Presensi staf & Permintaan bantuan meja", "Semua tim"],
              ],
            },
          ],
        },
        {
          id: "cara-terhubung",
          heading: "Cara Semuanya Terhubung dalam Satu Shift",
          blocks: [
            {
              type: "steps",
              title: "Dari QR menu sampai laporan",
              steps: [
                {
                  title: "Pelanggan membuka QR menu",
                  description:
                    "Pelanggan membuka landing outlet Anda di subdomain pelanggan, melihat menu, dan mengirim pesanan dari meja.",
                },
                {
                  title: "Pesanan muncul di Portal",
                  description:
                    "Tim melihat pesanan di tab Pesanan, menerimanya, lalu unit dapur masuk ke antrian tab Dapur.",
                  badge: "Tab Pesanan & Dapur",
                },
                {
                  title: "Dapur menyelesaikan unit",
                  description:
                    "Dapur menandai unit selesai secara bertahap. Kasir memantau progresnya sebelum menagih pelanggan.",
                  badge: "Tab Dapur",
                },
                {
                  title: "Kasir menagih dan menutup shift",
                  description:
                    "Tagihan dibayar tunai atau non-tunai di tab Tagihan. Di akhir shift, owner membaca Rekap Shift / Ringkasan Harian.",
                  badge: "Tab Tagihan",
                },
              ],
            },
            {
              type: "checklist",
              title: "Sebelum lanjut membaca",
              items: [
                {
                  label: "Sudah tahu subdomain pelanggan Anda",
                  detail: "Alamat <client>.clients.tampiloka.site yang dibagikan ke pelanggan lewat QR menu.",
                },
                {
                  label: "Sudah tahu pintu masuk tim",
                  detail: "Tim masuk lewat app.tampiloka.site; urusan kata sandi ditangani auth.tampiloka.site.",
                },
                {
                  label: "Sudah memilih track peran Anda",
                  detail: "Owner & Manager, atau Kasir & Dapur — lanjutkan di track berikutnya.",
                },
              ],
            },
          ],
        },
      ],
    },
    "architecture-domains": {
      slug: "architecture-domains",
      track: "getting-started",
      locale: "id",
      title: "Arsitektur Multi-Tenant & 4 Domain",
      summary:
        "Bagaimana satu platform melayani banyak outlet secara terisolasi, dan empat domain utama yang membagi tanggung jawab sistem.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-07",
      leadVisual: "multi-tenant-isolation",
      sections: [
        {
          id: "empat-domain",
          heading: "Empat Domain, Empat Tanggung Jawab",
          eyebrow: "Arsitektur",
          blocks: [
            {
              type: "paragraph",
              text: "Tampiloka memisahkan empat tanggung jawab ke empat domain agar setiap bagian mudah diamankan dan dipelihara. Pemisahan ini juga yang membuat pengalaman pelanggan, tim, dan keamanan akun tetap rapi.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "Peta empat domain produksi",
              caption:
                "tampiloka.site untuk publik, auth.tampiloka.site untuk identitas, app.tampiloka.site untuk tim, dan subdomain pelanggan per outlet.",
            },
            {
              type: "table",
              caption: "Rincian empat domain produksi",
              headers: ["Domain", "Tugas", "Catatan penting"],
              rows: [
                [
                  "tampiloka.site",
                  "Marketing, /auth/sign-in, /docs, /privacy, /terms",
                  "Pintu masuk publik; halaman masuk mengarah ke Identity",
                ],
                [
                  "auth.tampiloka.site",
                  "Identity OAuth PKCE S256, verifikasi email, /forgot-password, /reset-password",
                  "Satu-satunya tempat urusan kata sandi",
                ],
                [
                  "app.tampiloka.site",
                  "Universal Workspace Portal (Web + APK Android + Tauri Desktop)",
                  "Ruang kerja harian tim outlet",
                ],
                [
                  "<client>.clients.tampiloka.site",
                  "Landing pelanggan & QR menu per client",
                  "Turso DB + bucket R2 privat milik outlet itu sendiri",
                ],
              ],
            },
          ],
        },
        {
          id: "isolasi-tenant",
          heading: "Isolasi per Outlet",
          blocks: [
            {
              type: "paragraph",
              text: "Setiap outlet adalah tenant yang terisolasi: data outlet Anda tidak bercampur dengan outlet lain. Menu, pesanan, tagihan, dan foto produk outlet lain tidak dapat dijangkau dari akun atau subdomain Anda.",
            },
            {
              type: "visual",
              visualId: "multi-tenant-isolation",
              title: "Satu platform, banyak outlet terisolasi",
              caption:
                "Setiap pelanggan/client memiliki database Turso dan bucket R2 privat sendiri — kebocoran antar-outlet secara desain tidak mungkin dari permukaan publik.",
            },
            {
              type: "callout",
              tone: "security",
              title: "Foto produk bersifat privat per outlet",
              body: "Foto menu disimpan di bucket R2 privat milik outlet dan hanya disajikan lewat URL bertanda tangan (signed URL). Gantilah link foto di luar aplikasi dengan asumsi link publik — foto outlet sengaja tidak terbuka untuk umum.",
              items: [
                "Satu bucket privat per outlet, bukan folder bersama.",
                "Akses foto lewat signed URL dengan secret CAFE_MEDIA_SECRET.",
                "Subdomain pelanggan hanya menampilkan katalog outletnya sendiri.",
              ],
            },
            {
              type: "comparison",
              leftTitle: "Di dalam outlet Anda",
              rightTitle: "Di luar outlet Anda",
              rows: [
                {
                  topic: "Menu & foto",
                  left: "Terlihat di QR menu pelanggan dan tab Menu Portal",
                  right: "Tidak tampil di katalog outlet lain",
                },
                {
                  topic: "Pesanan & tagihan",
                  left: "Hanya muncul di Portal tim outlet Anda",
                  right: "Tidak dapat dibuka akun outlet lain",
                },
                {
                  topic: "Akun tim",
                  left: "Masuk dengan peran yang ditetapkan untuk outlet ini",
                  right: "Peran outlet lain tidak berlaku di sini",
                },
              ],
            },
          ],
        },
        {
          id: "identitas-aman",
          heading: "Identity: Satu Pintu Masuk yang Aman",
          blocks: [
            {
              type: "paragraph",
              text: "Semua aplikasi — web, Android, dan desktop — masuk lewat Identity yang sama di auth.tampiloka.site. Anda tidak membuat kata sandi terpisah untuk setiap aplikasi.",
            },
            {
              type: "steps",
              title: "Masuk pertama kali setelah undangan",
              steps: [
                {
                  title: "Buka undangan dari dukungan onboarding",
                  description:
                    "Undangan dan penetapan peran dibuat lewat Identity / dukungan onboarding Tampiloka, lalu dikirim ke email Anda.",
                },
                {
                  title: "Verifikasi email Anda",
                  description:
                    "Klik tautan verifikasi pada email undangan. Langkah ini mengaktifkan akun sebelum Anda masuk pertama kali.",
                  badge: "auth.tampiloka.site",
                },
                {
                  title: "Masuk lewat Portal",
                  description:
                    "Buka app.tampiloka.site dan masuk. Portal menampilkan pemilih workspace Bisnis / Layanan / Outlet.",
                },
                {
                  title: "Lupa kata sandi? Kembali ke Identity",
                  description:
                    "Gunakan /forgot-password lalu /reset-password di auth.tampiloka.site. Jangan mencari menu reset di dalam Portal.",
                  badge: "PKCE S256",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "OAuth PKCE S256, tanpa kata sandi tersimpan di aplikasi",
              body: "Alur masuk memakai OAuth dengan PKCE S256: aplikasi membuka browser aman Identity, menerima token, lalu kembali ke Portal. Inilah sebabnya sesi web, APK, dan desktop bisa memakai akun yang sama dengan aman.",
            },
          ],
        },
        {
          id: "demo-vs-produksi",
          heading: "Membedakan Demo dan Produksi",
          blocks: [
            {
              type: "paragraph",
              text: "Demo publik cafe.tampiloka.site memakai data contoh agar siapa pun bisa berlatih tanpa akun produksi. Karena itu tampilannya mirip Portal, tetapi permukaannya lebih luas — termasuk pembuatan katalog.",
            },
            {
              type: "comparison",
              leftTitle: "Portal produksi — app.tampiloka.site",
              rightTitle: "Demo / Starter — cafe.tampiloka.site",
              leftBadge: "Produksi",
              rightBadge: "Demo",
              rows: [
                {
                  topic: "Katalog & menu",
                  left: "Operasional harian: Tandai habis / Buka penjualan (owner/admin/manager)",
                  right: "Pembuatan Menu baru, import CSV, unggah foto",
                },
                {
                  topic: "Pengaturan",
                  left: "Kontrol pesanan outlet dan profil yang dipakai operasional",
                  right: "PREPAY vs PAY_LATER, preset pajak PB1 10%, PPN 11%, Layanan 5%",
                },
                {
                  topic: "Data",
                  left: "Data outlet Anda yang sesungguhnya dan terisolasi",
                  right: "Data contoh untuk latihan, jelas berlabel Demo/Starter",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Baca label demo sebelum mengikuti langkahnya",
              body: "Di seluruh dokumentasi ini, fitur yang hanya ada di Demo/Starter selalu diberi callout berlabel demo. Jika langkahnya tidak ada di Portal produksi Anda, itu bukan kesalahan Anda — memang belum tersedia di produksi.",
            },
          ],
        },
      ],
    },
    "choose-your-role": {
      slug: "choose-your-role",
      track: "getting-started",
      locale: "id",
      title: "Pilih Peran & Panduan Anda",
      summary:
        "Pemilik, manager, kasir, atau dapur — temukan panduan yang sesuai peran Anda dan urutan bacaan yang disarankan.",
      readingTimeMinutes: 4,
      lastUpdated: "2026-12-07",
      leadVisual: "role-picker-cards",
      sections: [
        {
          id: "pilih-peran",
          heading: "Pilih Peran Anda",
          eyebrow: "Mulai di sini",
          blocks: [
            {
              type: "paragraph",
              text: "Peran Anda menentukan panduan mana yang paling berguna hari ini. Anda tetap bisa membaca track lain nanti — mulai dari yang paling dekat dengan pekerjaan harian Anda.",
            },
            {
              type: "visual",
              visualId: "role-picker-cards",
              title: "Empat peran utama di outlet",
              caption:
                "Pemilik, Manajer, Kasir, dan Dapur masing-masing mendapatkan track bacaannya sendiri, dengan Staf dan Pembaca sebagai peran pendukung.",
            },
            {
              type: "cards",
              columns: 2,
              items: [
                {
                  title: "Pemilik (owner)",
                  description:
                    "Mengaktifkan akun, mengendalikan outlet, meninjau laporan shift, dan memastikan tim bekerja dengan peran yang benar.",
                  badge: "Track Owner & Manager",
                  icon: "crown",
                },
                {
                  title: "Admin & Manajer",
                  description:
                    "Mengoperasikan outlet sehari-hari: membuka dan menutup pesanan, menandai menu habis, dan membaca rekap shift.",
                  badge: "Track Owner & Manager",
                  icon: "building-2",
                },
                {
                  title: "Kasir",
                  description:
                    "Membuka shift, menerima pesanan, menagih pembayaran, dan menutup shift dengan rekonsiliasi kas.",
                  badge: "Track Kasir & Dapur",
                  icon: "calculator",
                },
                {
                  title: "Dapur",
                  description:
                    "Mengelola antrian unit dapur dari pesanan masuk hingga selesai, dan memberi tanda unit yang siap.",
                  badge: "Track Kasir & Dapur",
                  icon: "chef-hat",
                },
              ],
            },
          ],
        },
        {
          id: "urutan-baca",
          heading: "Urutan Baca yang Disarankan",
          blocks: [
            {
              type: "steps",
              title: "Jika Anda owner atau manager",
              steps: [
                {
                  title: "Baca halaman ini dan arsitektur domain",
                  description:
                    "Pahami dulu peta empat domain dan isolasi per outlet agar istilah di halaman berikutnya terasa familier.",
                },
                {
                  title: "Aktivasi akun & undangan",
                  description:
                    "Pelajari cara akun Anda dan tim diaktifkan, termasuk verifikasi email pertama kali.",
                  badge: "Owner & Manager",
                },
                {
                  title: "Kendali outlet, menu, lalu tim",
                  description:
                    "Lanjut ke toggle pesanan, menu dan stok, tim dan peran, terakhir laporan shift — urutan yang sama dengan hari pertama operasional.",
                },
                {
                  title: "Baru kemudian intip track Kasir & Dapur",
                  description:
                    "Tidak wajib di hari pertama, tetapi berguna saat Anda melatih kasir baru atau memeriksa antrean dapur.",
                },
              ],
            },
            {
              type: "steps",
              title: "Jika Anda kasir atau dapur",
              steps: [
                {
                  title: "Loncat ke track Kasir & Dapur",
                  description:
                    "Mulai dari pemasangan aplikasi (web, APK, desktop) dan langkah masuk yang benar dengan akun Anda.",
                },
                {
                  title: "Ikuti alur satu shift utuh",
                  description:
                    "Buka shift, terima dan proses pesanan, tagih pembayaran, lalu tutup shift — sesuai urutan halaman di track itu.",
                },
                {
                  title: "Kembali ke sini bila bingung istilah",
                  description:
                    "Gambaran produk dan arsitektur domain adalah referensi cepat kapan pun Anda perlu konteks.",
                },
              ],
            },
          ],
        },
        {
          id: "peran-pendukung",
          heading: "Peran Pendukung: Staf dan Pembaca",
          blocks: [
            {
              type: "paragraph",
              text: "Di bawah empat peran utama terdapat Staf dan Pembaca. Keduanya tetap masuk lewat Identity yang sama dan memakai Portal yang sama — bedanya adalah cakupan aksi yang diizinkan sistem untuk mereka.",
            },
            {
              type: "table",
              caption: "Sekilas peran dan track bacaannya",
              headers: ["Peran", "Label di Portal", "Mulai dari"],
              rows: [
                ["owner", "Pemilik", "Track Owner & Manager"],
                ["admin", "Admin", "Track Owner & Manager"],
                ["manager", "Manajer", "Track Owner & Manager"],
                ["cashier", "Kasir", "Track Kasir & Dapur"],
                ["kitchen", "Dapur", "Track Kasir & Dapur"],
                ["staff", "Staf", "Track Kasir & Dapur (presensi & bantuan meja)"],
                ["viewer", "Pembaca", "Baca sesuai kebutuhan; akses lihat-saja"],
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Peran ditentukan saat undangan dibuat",
              body: "Sampai saat ini Portal adalah pemilih workspace baca-saja (Bisnis / Layanan / Outlet) dan belum menyediakan formulir buat staf sendiri. Undangan dan penetapan peran dibuat lewat Identity / dukungan onboarding Tampiloka — rincinya ada di halaman Aktivasi Akun.",
            },
          ],
        },
      ],
    },
  },
  en: {
    "product-overview": {
      slug: "product-overview",
      track: "getting-started",
      locale: "en",
      title: "Product Overview & Ecosystem",
      summary:
        "Meet the Tampiloka ecosystem — the public catalog, cashier and kitchen POS, and the Android and desktop apps connected to one platform.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-07",
      leadVisual: "system-architecture",
      sections: [
        {
          id: "ecosystem-at-a-glance",
          heading: "The Ecosystem at a Glance",
          eyebrow: "Start here",
          blocks: [
            {
              type: "paragraph",
              text: "Tampiloka is one platform for running your outlet: customers browse the catalog and order, your team works in the POS, and you oversee everything from a single account. This page is about the big map — detailed workflows live in the track for your role.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "Four domains, one platform",
              caption:
                "The marketing site, Identity for sign-in, the Workspace Portal for your team, and a per-outlet customer subdomain — connected, each with one clear job.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Customer Catalog",
                  description:
                    "Your outlet landing page on your customer subdomain. Customers open the QR menu, browse the menu and photos, then place an order.",
                  badge: "For customers",
                  icon: "store",
                },
                {
                  title: "Workspace Portal",
                  description:
                    "Your team's workspace at app.tampiloka.site for cashier, orders, kitchen, menu, tables, bills, and staff.",
                  badge: "For your team",
                  icon: "monitor-smartphone",
                },
                {
                  title: "Identity",
                  description:
                    "One secure front door at auth.tampiloka.site for email verification, forgot password, and password reset.",
                  badge: "For every user",
                  icon: "shield-check",
                },
              ],
            },
          ],
        },
        {
          id: "four-production-domains",
          heading: "The Four Production Domains",
          blocks: [
            {
              type: "paragraph",
              text: "Each domain owns one responsibility, which keeps the platform secure and easy to maintain. You only need to remember the two you use most: your outlet subdomain for customers, and app.tampiloka.site for your team.",
            },
            {
              type: "table",
              caption: "Production domains and their jobs",
              headers: ["Domain", "Used for", "Who opens it"],
              rows: [
                [
                  "tampiloka.site",
                  "Marketing site, sign-in page, docs, privacy policy, and terms",
                  "Visitors & prospective customers",
                ],
                [
                  "auth.tampiloka.site",
                  "Secure sign-in (OAuth PKCE S256), email verification, forgot & reset password",
                  "Owner, manager, cashier, kitchen, staff",
                ],
                [
                  "app.tampiloka.site",
                  "Universal Workspace Portal — Web, Android APK, and Windows desktop (Tauri)",
                  "Your outlet team",
                ],
                [
                  "<client>.clients.tampiloka.site",
                  "Per-client customer landing & QR menu, with an isolated Turso DB + private R2 bucket",
                  "Your outlet customers",
                ],
              ],
            },
            {
              type: "callout",
              tone: "demo",
              title: "cafe.tampiloka.site is a demo, not production",
              body: "cafe.tampiloka.site is a public interactive demo, clearly labeled Demo/Starter. Features you meet there — such as catalog creation and policy settings — may not exist in the production Portal. Treat every grey demo-labeled box as practice material, not operating instructions for your outlet.",
            },
          ],
        },
        {
          id: "production-portal",
          heading: "The Production Portal: One Screen for the Team",
          blocks: [
            {
              type: "paragraph",
              text: "The production Portal runs the same workspace on web, Android, and desktop. Its tabs follow the shape of a shift: accept orders, serve them from the kitchen, manage the menu, then take payment.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-owner",
              title: "Anatomy of the production Portal",
              caption:
                "Kasir, Pesanan, Dapur, Menu, Meja, Tagihan, and Staf tabs — the same surface for owner, manager, cashier, and kitchen, with role-based actions.",
            },
            {
              type: "table",
              caption: "Production Portal tabs and their jobs",
              headers: ["Tab", "Main contents", "Used mainly by"],
              rows: [
                ["Kasir", "Sales transactions at the register", "Cashier"],
                ["Pesanan", "Incoming customer orders and table operations", "Cashier & manager"],
                ["Dapur", "Kitchen work queue in progress", "Kitchen"],
                ["Menu", "Mark sold out / reopen sales for owner, admin, manager", "Owner, admin, manager"],
                ["Meja", "Table status and customer service", "Cashier"],
                ["Tagihan", "Open bills through to paid", "Cashier & manager"],
                ["Staf", "Staff attendance & table help requests", "Everyone on the team"],
              ],
            },
          ],
        },
        {
          id: "how-it-connects",
          heading: "How It All Connects in One Shift",
          blocks: [
            {
              type: "steps",
              title: "From QR menu to report",
              steps: [
                {
                  title: "Customer opens the QR menu",
                  description:
                    "The customer opens your outlet landing on the customer subdomain, browses the menu, and orders from their table.",
                },
                {
                  title: "The order appears in the Portal",
                  description:
                    "Your team sees the order in the Pesanan tab, accepts it, and kitchen units enter the Dapur queue.",
                  badge: "Pesanan & Dapur tabs",
                },
                {
                  title: "The kitchen completes units",
                  description:
                    "The kitchen marks units done step by step. The cashier watches progress before billing the customer.",
                  badge: "Dapur tab",
                },
                {
                  title: "Cashier bills and closes the shift",
                  description:
                    "Bills are paid cash or cashless in the Tagihan tab. At shift end, the owner reads Rekap Shift / Ringkasan Harian.",
                  badge: "Tagihan tab",
                },
              ],
            },
            {
              type: "checklist",
              title: "Before you keep reading",
              items: [
                {
                  label: "You know your customer subdomain",
                  detail: "Your <client>.clients.tampiloka.site address, shared with customers via the QR menu.",
                },
                {
                  label: "You know your team's front door",
                  detail: "The team signs in via app.tampiloka.site; password matters live at auth.tampiloka.site.",
                },
                {
                  label: "You picked your role's track",
                  detail: "Owner & Manager, or Cashier & Kitchen — continue in the next track.",
                },
              ],
            },
          ],
        },
      ],
    },
    "architecture-domains": {
      slug: "architecture-domains",
      track: "getting-started",
      locale: "en",
      title: "Multi-Tenant Architecture & 4 Domains",
      summary:
        "How one platform serves many outlets in isolation, and the four core domains that divide the system's responsibilities.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-07",
      leadVisual: "multi-tenant-isolation",
      sections: [
        {
          id: "four-domains",
          heading: "Four Domains, Four Responsibilities",
          eyebrow: "Architecture",
          blocks: [
            {
              type: "paragraph",
              text: "Tampiloka splits four responsibilities across four domains so every piece is easy to secure and maintain. The split is also what keeps the customer experience, the team's workspace, and account security tidy.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "Map of the four production domains",
              caption:
                "tampiloka.site for the public, auth.tampiloka.site for identity, app.tampiloka.site for the team, and a customer subdomain per outlet.",
            },
            {
              type: "table",
              caption: "The four production domains in detail",
              headers: ["Domain", "Job", "Key note"],
              rows: [
                [
                  "tampiloka.site",
                  "Marketing, /auth/sign-in, /docs, /privacy, /terms",
                  "Public front door; the sign-in page routes to Identity",
                ],
                [
                  "auth.tampiloka.site",
                  "Identity OAuth PKCE S256, email verification, /forgot-password, /reset-password",
                  "The only place password matters happen",
                ],
                [
                  "app.tampiloka.site",
                  "Universal Workspace Portal (Web + Android APK + Tauri Desktop)",
                  "Your outlet team's daily workspace",
                ],
                [
                  "<client>.clients.tampiloka.site",
                  "Per-client customer landing & QR menu",
                  "Its own Turso DB + private R2 bucket for that outlet",
                ],
              ],
            },
          ],
        },
        {
          id: "tenant-isolation",
          heading: "Isolation per Outlet",
          blocks: [
            {
              type: "paragraph",
              text: "Every outlet is an isolated tenant: your outlet's data never mixes with another outlet's. Another outlet's menu, orders, bills, and product photos cannot be reached from your account or subdomain.",
            },
            {
              type: "visual",
              visualId: "multi-tenant-isolation",
              title: "One platform, many isolated outlets",
              caption:
                "Each client has its own Turso database and private R2 bucket — cross-outlet leakage is impossible by design from any public surface.",
            },
            {
              type: "callout",
              tone: "security",
              title: "Product photos are private per outlet",
              body: "Menu photos live in the outlet's private R2 bucket and are served only through signed URLs. Never treat an in-app photo link as a public link — outlet photos are deliberately not open to the public.",
              items: [
                "One private bucket per outlet, not a shared folder.",
                "Photo access via signed URLs using the CAFE_MEDIA_SECRET.",
                "A customer subdomain only shows its own outlet's catalog.",
              ],
            },
            {
              type: "comparison",
              leftTitle: "Inside your outlet",
              rightTitle: "Outside your outlet",
              rows: [
                {
                  topic: "Menu & photos",
                  left: "Shown on the customer QR menu and the Portal Menu tab",
                  right: "Never appears in another outlet's catalog",
                },
                {
                  topic: "Orders & bills",
                  left: "Only visible in your outlet team's Portal",
                  right: "Cannot be opened by another outlet's account",
                },
                {
                  topic: "Team accounts",
                  left: "Sign in with the role assigned for this outlet",
                  right: "Another outlet's role does not apply here",
                },
              ],
            },
          ],
        },
        {
          id: "secure-identity",
          heading: "Identity: One Secure Front Door",
          blocks: [
            {
              type: "paragraph",
              text: "Every app — web, Android, and desktop — signs in through the same Identity at auth.tampiloka.site. You do not create a separate password for each app.",
            },
            {
              type: "steps",
              title: "First sign-in after an invitation",
              steps: [
                {
                  title: "Open the invitation from onboarding support",
                  description:
                    "Invitations and role assignments are created via Identity / Tampiloka onboarding support, then sent to your email.",
                },
                {
                  title: "Verify your email",
                  description:
                    "Click the verification link in the invitation email. This activates your account before your first sign-in.",
                  badge: "auth.tampiloka.site",
                },
                {
                  title: "Sign in through the Portal",
                  description:
                    "Open app.tampiloka.site and sign in. The Portal shows the read-only Bisnis / Layanan / Outlet workspace selector.",
                },
                {
                  title: "Forgot your password? Return to Identity",
                  description:
                    "Use /forgot-password then /reset-password at auth.tampiloka.site. Do not look for a reset menu inside the Portal.",
                  badge: "PKCE S256",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "OAuth PKCE S256, no passwords stored in apps",
              body: "Sign-in uses OAuth with PKCE S256: the app opens Identity's secure browser, receives a token, then returns to the Portal. That is why web, APK, and desktop sessions can safely share one account.",
            },
          ],
        },
        {
          id: "demo-vs-production",
          heading: "Telling Demo and Production Apart",
          blocks: [
            {
              type: "paragraph",
              text: "The public demo at cafe.tampiloka.site uses sample data so anyone can practice without a production account. It looks like the Portal, but its surface is broader — including catalog creation.",
            },
            {
              type: "comparison",
              leftTitle: "Production Portal — app.tampiloka.site",
              rightTitle: "Demo / Starter — cafe.tampiloka.site",
              leftBadge: "Production",
              rightBadge: "Demo",
              rows: [
                {
                  topic: "Catalog & menu",
                  left: "Daily operations: Mark sold out / Reopen sales (owner/admin/manager)",
                  right: "Create new menus, CSV import, photo upload",
                },
                {
                  topic: "Settings",
                  left: "Outlet ordering control and the ops profile",
                  right: "PREPAY vs PAY_LATER, tax presets PB1 10%, PPN 11%, Service 5%",
                },
                {
                  topic: "Data",
                  left: "Your outlet's real, isolated data",
                  right: "Sample practice data, clearly labeled Demo/Starter",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Read the demo label before following steps",
              body: "Throughout these docs, features that exist only in Demo/Starter always carry a demo-labeled callout. If a step is missing from your production Portal, that is not your mistake — it simply is not in production yet.",
            },
          ],
        },
      ],
    },
    "choose-your-role": {
      slug: "choose-your-role",
      track: "getting-started",
      locale: "en",
      title: "Choose Your Role & Guide",
      summary:
        "Owner, manager, cashier, or kitchen — find the guide that matches your role and the recommended reading order.",
      readingTimeMinutes: 4,
      lastUpdated: "2026-12-07",
      leadVisual: "role-picker-cards",
      sections: [
        {
          id: "pick-your-role",
          heading: "Pick Your Role",
          eyebrow: "Start here",
          blocks: [
            {
              type: "paragraph",
              text: "Your role decides which guide is most useful today. You can read the other track later anytime — start with the one closest to your daily work.",
            },
            {
              type: "visual",
              visualId: "role-picker-cards",
              title: "The four main roles at an outlet",
              caption:
                "Owner, Manager, Cashier, and Kitchen each get their own reading track, with Staff and Viewer as supporting roles.",
            },
            {
              type: "cards",
              columns: 2,
              items: [
                {
                  title: "Owner (Pemilik)",
                  description:
                    "Activates the account, controls the outlet, reviews shift reports, and makes sure the team works with the right roles.",
                  badge: "Owner & Manager track",
                  icon: "crown",
                },
                {
                  title: "Admin & Manager (Manajer)",
                  description:
                    "Runs the outlet day to day: opening and closing ordering, marking menus sold out, and reading shift summaries.",
                  badge: "Owner & Manager track",
                  icon: "building-2",
                },
                {
                  title: "Cashier (Kasir)",
                  description:
                    "Opens the shift, accepts orders, takes payments, and closes the shift with cash reconciliation.",
                  badge: "Cashier & Kitchen track",
                  icon: "calculator",
                },
                {
                  title: "Kitchen (Dapur)",
                  description:
                    "Works the kitchen unit queue from incoming order to done, and flags units that are ready.",
                  badge: "Cashier & Kitchen track",
                  icon: "chef-hat",
                },
              ],
            },
          ],
        },
        {
          id: "reading-order",
          heading: "Recommended Reading Order",
          blocks: [
            {
              type: "steps",
              title: "If you are an owner or manager",
              steps: [
                {
                  title: "Read this page and the domains page",
                  description:
                    "Understand the four-domain map and per-outlet isolation first, so the next pages' terms feel familiar.",
                },
                {
                  title: "Account activation & invitations",
                  description:
                    "Learn how your account and your team's accounts are activated, including first-time email verification.",
                  badge: "Owner & Manager",
                },
                {
                  title: "Outlet controls, then menu, then team",
                  description:
                    "Continue with the ordering toggle, menu and stock, team and roles, and finally shift reports — the same order as day one of operations.",
                },
                {
                  title: "Then peek at the Cashier & Kitchen track",
                  description:
                    "Not required on day one, but handy when training a new cashier or checking the kitchen queue.",
                },
              ],
            },
            {
              type: "steps",
              title: "If you are a cashier or kitchen crew",
              steps: [
                {
                  title: "Jump to the Cashier & Kitchen track",
                  description:
                    "Start with installing the apps (web, APK, desktop) and the correct sign-in steps for your account.",
                },
                {
                  title: "Follow one full shift",
                  description:
                    "Open the shift, accept and process orders, take payment, then close the shift — in that track's page order.",
                },
                {
                  title: "Come back here when terms confuse you",
                  description:
                    "The product overview and domains pages are a quick reference whenever you need context.",
                },
              ],
            },
          ],
        },
        {
          id: "supporting-roles",
          heading: "Supporting Roles: Staff and Viewer",
          blocks: [
            {
              type: "paragraph",
              text: "Below the four main roles sit Staff and Viewer. Both still sign in through the same Identity and use the same Portal — the difference is which actions the system allows them.",
            },
            {
              type: "table",
              caption: "Roles at a glance and their reading track",
              headers: ["Role", "Portal label", "Start from"],
              rows: [
                ["owner", "Pemilik (Owner)", "Owner & Manager track"],
                ["admin", "Admin", "Owner & Manager track"],
                ["manager", "Manajer (Manager)", "Owner & Manager track"],
                ["cashier", "Kasir (Cashier)", "Cashier & Kitchen track"],
                ["kitchen", "Dapur (Kitchen)", "Cashier & Kitchen track"],
                ["staff", "Staf (Staff)", "Cashier & Kitchen track (attendance & table help)"],
                ["viewer", "Pembaca (Viewer)", "Read as needed; view-only access"],
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Roles are set when the invitation is created",
              body: "For now the Portal is a read-only workspace selector (Bisnis / Layanan / Outlet) with no self-serve create-staff form. Invitations and role assignments are created via Identity / Tampiloka onboarding support — details are on the Account Activation page.",
            },
          ],
        },
      ],
    },
  },
};
