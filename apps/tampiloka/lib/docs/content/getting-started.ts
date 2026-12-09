import type { DocsLocale, DocsPageContent } from "../types";

/**
 * Track 1: Getting Started (3 pages, `id` canonical + `en` mirror).
 * Slugs, titles, summaries, and reading times track `../manifest.ts` exactly.
 */
export const GETTING_STARTED_PAGES: Record<DocsLocale, Record<string, DocsPageContent>> = {
  id: {
    "product-overview": {
      slug: "product-overview",
      track: "getting-started",
      locale: "id",
      title: "Gambaran Produk Tampiloka",
      summary:
        "Menu QR pelanggan, kasir, layar dapur, dan pengelolaan outlet dalam satu tempat.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-08",
      leadVisual: "system-architecture",
      sections: [
        {
          id: "overview",
          heading: "Apa yang Bisa Dilakukan Tampiloka",
          blocks: [
            {
              type: "paragraph",
              text: "Tampiloka membantu Pemilik, Manajer, Kasir, dan tim Dapur menjalankan operasional usaha harian dari satu akun—mulai dari pelanggan memindai QR menu di meja, pesanan masuk dengan notifikasi, sampai laporan penjualan di akhir shift.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "Gambaran alur kerja Tampiloka sehari-hari",
              caption:
                "Pelanggan melihat menu lewat QR di meja, pesanan langsung masuk ke Portal tim Anda, lalu Pemilik dan Manajer memantau laporan harian.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "QR Menu untuk Pelanggan",
                  description:
                    "Pelanggan cukup memindai kode QR di meja atau membuka tautan menu outlet Anda untuk melihat daftar menu, foto makanan, dan langsung memesan.",
                  icon: "store",
                },
                {
                  title: "Portal Kasir & Dapur",
                  description:
                    "Ruang kerja tim Anda di app.tampiloka.site untuk melayani transaksi kasir, menerima pesanan masuk, memantau antrean dapur, mengatur menu, meja, tagihan, dan staf.",
                  icon: "monitor-smartphone",
                },
                {
                  title: "Satu Akun di Semua Perangkat",
                  description:
                    "Buka Portal lewat browser web, aplikasi HP Android, atau komputer Windows dengan satu akun yang sama—bisa masuk pakai email atau login Google bila sudah terhubung.",
                  icon: "shield-check",
                },
              ],
            },
          ],
        },
        {
          id: "where-to-open",
          heading: "Di Mana Pelanggan & Tim Membuka Tampiloka",
          blocks: [
            {
              type: "paragraph",
              text: "Dalam kegiatan sehari-hari, Anda hanya perlu mengingat dua tempat utama: tautan QR menu untuk pelanggan dan Portal app.tampiloka.site untuk tim Anda.",
            },
            {
              type: "table",
              caption: "Tempat membuka Tampiloka sesuai kebutuhan",
              headers: ["Tempat", "Dipakai untuk", "Siapa yang membuka"],
              rows: [
                [
                  "app.tampiloka.site (Web, aplikasi HP Android, komputer Windows)",
                  "Kasir, pesanan masuk, layar dapur, stok menu, meja, tagihan, dan presensi staf",
                  "Pemilik, Admin, Manajer, Kasir, Dapur, Staf",
                ],
                [
                  "Tautan & QR menu outlet Anda",
                  "Menampilkan daftar menu, foto produk, dan menerima pesanan langsung dari pelanggan",
                  "Pelanggan outlet Anda",
                ],
                [
                  "tampiloka.site",
                  "Informasi Tampiloka dan pusat panduan penggunaan",
                  "Pengunjung dan tim yang ingin membaca panduan",
                ],
              ],
            },
            {
              type: "callout",
              tone: "demo",
              title: "Ingin mencoba dulu? Ada halaman latihan di cafe.tampiloka.site",
              body: "Tampiloka menyediakan halaman demo publik di cafe.tampiloka.site dengan data contoh agar Anda atau staf baru bisa berlatih tanpa khawatir mengganggu data outlet asli. Beberapa tombol latihan di sana mungkin berbeda atau belum tersedia di Portal outlet Anda.",
            },
          ],
        },
        {
          id: "portal-tabs",
          heading: "Mengenal Tab di Portal Tampiloka",
          blocks: [
            {
              type: "paragraph",
              text: "Baik dibuka di browser web, aplikasi HP Android, maupun komputer Windows, tampilan Portal tetap sama. Urutan tabnya mengikuti alur kerja satu shift agar mudah diingat.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-owner",
              title: "Tampilan tab di Portal Tampiloka",
              caption:
                "Tab Kasir, Pesanan, Dapur, Menu, Meja, Tagihan, dan Staf. Setiap peran melihat tampilan yang sama rapi, dengan tombol aksi sesuai tugas masing-masing.",
            },
            {
              type: "table",
              caption: "Fungsi setiap tab di Portal",
              headers: ["Tab", "Kegunaan utama", "Paling sering dipakai oleh"],
              rows: [
                ["Kasir", "Mencatat transaksi langsung di meja kasir", "Kasir"],
                ["Pesanan", "Menerima atau menolak pesanan masuk dari QR menu dan layanan meja", "Kasir & Manajer"],
                ["Dapur", "Melihat antrean makanan/minuman yang harus disiapkan hingga selesai", "Dapur"],
                ["Menu", "Menandai menu habis atau membuka kembali penjualan saat stok siap", "Pemilik, Admin, Manajer"],
                ["Meja", "Memantau kondisi meja dan melayani tamu", "Kasir"],
                ["Tagihan", "Melihat tagihan yang belum lunas dan menerima pembayaran", "Kasir & Manajer"],
                ["Staf", "Presensi staf dan panggilan bantuan dari meja pelanggan", "Semua tim"],
              ],
            },
          ],
        },
        {
          id: "daily-shift-flow",
          heading: "Alur Satu Shift dari QR Menu sampai Laporan",
          blocks: [
            {
              type: "steps",
              title: "Dari pelanggan pesan sampai tutup shift",
              steps: [
                {
                  title: "Pelanggan memindai QR menu",
                  description:
                    "Pelanggan melihat daftar menu dan foto makanan di ponsel mereka, lalu mengirim pesanan langsung dari meja.",
                },
                {
                  title: "Pesanan masuk ke Portal dengan notifikasi",
                  description:
                    "Kasir menerima notifikasi pesanan di tab Pesanan, mengecek detailnya, lalu menerima pesanan agar langsung masuk ke antrean tab Dapur.",
                },
                {
                  title: "Dapur menyiapkan pesanan",
                  description:
                    "Tim Dapur menandai pesanan yang sedang dibuat hingga siap disajikan. Kasir bisa memantau statusnya setiap saat.",
                },
                {
                  title: "Kasir menerima pembayaran dan menutup shift",
                  description:
                    "Pelanggan membayar tunai atau QRIS/non-tunai di tab Tagihan. Setelah shift ditutup, Pemilik dan Manajer bisa langsung membaca Rekap Shift dan Ringkasan Harian.",
                },
              ],
            },
            {
              type: "checklist",
              title: "Sebelum lanjut ke panduan berikutnya",
              items: [
                {
                  label: "Sudah menyiapkan QR menu outlet Anda",
                  detail: "Pastikan kode QR di meja atau kasir mengarah ke tautan menu outlet Anda.",
                },
                {
                  label: "Sudah tahu tempat tim bekerja",
                  detail: "Tim masuk melalui app.tampiloka.site di browser, aplikasi HP Android, atau komputer Windows.",
                },
                {
                  label: "Sudah memilih panduan sesuai peran",
                  detail: "Lanjutkan ke panduan Pemilik & Manajer atau Kasir & Dapur sesuai tugas Anda.",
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
      title: "Cara Kerja Portal & Keamanan Data Outlet",
      summary:
        "Di mana tim membuka Portal, mengapa data dan foto tiap outlet tetap terpisah aman, serta pilihan alur pembayaran.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "multi-tenant-isolation",
      sections: [
        {
          id: "portal-and-links",
          heading: "Di Mana Membuka Portal & Menu Pelanggan",
          blocks: [
            {
              type: "paragraph",
              text: "Tampiloka memisahkan halaman untuk pelanggan dan ruang kerja untuk tim agar lebih rapi dan aman. Pelanggan hanya melihat menu outlet Anda, sedangkan urusan kasir, dapur, dan laporan hanya bisa dibuka oleh tim yang punya akun.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "Hubungan antara menu pelanggan dan Portal tim",
              caption:
                "Menu QR digunakan pelanggan untuk memesan, Portal app.tampiloka.site digunakan tim outlet sehari-hari, dan tampiloka.site menyediakan panduan lengkap.",
            },
            {
              type: "table",
              caption: "Ringkasan alamat yang perlu Anda ketahui",
              headers: ["Alamat / Aplikasi", "Kegunaan", "Tips sehari-hari"],
              rows: [
                [
                  "app.tampiloka.site",
                  "Portal kerja harian lewat browser web, aplikasi HP Android, atau komputer Windows",
                  "Simpan di bookmark browser atau pasang aplikasinya di perangkat kasir dan dapur",
                ],
                [
                  "QR menu outlet Anda",
                  "Halaman menu dan pemesanan untuk pelanggan",
                  "Cetak kode QR untuk setiap meja atau letakkan di dekat kasir",
                ],
                [
                  "tampiloka.site",
                  "Situs resmi dan pusat panduan penggunaan Tampiloka",
                  "Buka kapan saja saat melatih staf baru atau mencari solusi kendala harian",
                ],
              ],
            },
          ],
        },
        {
          id: "outlet-data-separation",
          heading: "Data & Foto Setiap Outlet Terpisah Aman",
          blocks: [
            {
              type: "paragraph",
              text: "Meskipun banyak kafe, restoran, dan cabang menggunakan Tampiloka, data setiap outlet disimpan secara terpisah. Daftar menu, foto makanan, catatan pesanan, tagihan, dan laporan penjualan usaha Anda tidak akan pernah tercampur atau terlihat oleh outlet lain.",
            },
            {
              type: "visual",
              visualId: "multi-tenant-isolation",
              title: "Setiap outlet memiliki ruang data sendiri",
              caption:
                "Menu, foto produk, pesanan, dan laporan tiap outlet berdiri sendiri sehingga aman dari tercampur dengan cabang atau bisnis lain.",
            },
            {
              type: "callout",
              tone: "security",
              title: "Foto menu hanya tampil untuk outlet Anda",
              body: "Setiap foto makanan dan minuman yang Anda unggah tersimpan khusus untuk outlet Anda. Foto tersebut hanya muncul di QR menu dan Portal outlet Anda, dan tautan foto di dalam aplikasi tidak dimaksudkan untuk disalin atau dibagikan bebas ke luar.",
              items: [
                "Foto dan data menu tiap outlet tersimpan terpisah, bukan di folder bersama.",
                "QR menu pelanggan hanya menampilkan menu milik outlet tersebut.",
                "Pesanan dan laporan penjualan hanya dapat dibuka oleh tim yang terdaftar di outlet Anda.",
              ],
            },
            {
              type: "comparison",
              leftTitle: "Di dalam outlet Anda",
              rightTitle: "Outlet atau bisnis lain",
              rows: [
                {
                  topic: "Menu & foto produk",
                  left: "Tampil di QR menu pelanggan dan tab Menu di Portal Anda",
                  right: "Tidak pernah muncul di katalog outlet lain",
                },
                {
                  topic: "Pesanan & tagihan",
                  left: "Hanya muncul di Portal tim outlet Anda",
                  right: "Tidak bisa dilihat atau dibuka oleh akun outlet lain",
                },
                {
                  topic: "Akun & peran tim",
                  left: "Bekerja sesuai peran yang ditetapkan untuk outlet Anda",
                  right: "Staf outlet lain tidak bisa masuk ke outlet Anda tanpa izin",
                },
              ],
            },
          ],
        },
        {
          id: "one-account-all-devices",
          heading: "Satu Akun untuk Web, Android & Windows",
          blocks: [
            {
              type: "paragraph",
              text: "Setiap anggota tim cukup menggunakan satu akun Tampiloka untuk masuk di browser web app.tampiloka.site, aplikasi HP Android, maupun komputer Windows. Anda tidak perlu membuat kata sandi baru untuk setiap perangkat, dan juga bisa memakai login Google bila akun Anda terhubung.",
            },
            {
              type: "steps",
              title: "Langkah masuk pertama kali setelah diundang",
              steps: [
                {
                  title: "Buka email undangan",
                  description:
                    "Saat outlet Anda disiapkan, tim onboarding Tampiloka mengirimkan email undangan ke alamat email Anda.",
                },
                {
                  title: "Aktifkan akun dari tautan di email",
                  description:
                    "Klik tautan verifikasi di dalam email undangan untuk mengaktifkan akun dan mengatur kata sandi Anda.",
                },
                {
                  title: "Masuk ke Portal di perangkat pilihan Anda",
                  description:
                    "Buka app.tampiloka.site atau aplikasi di HP Android/komputer Windows, lalu masuk dan pilih bisnis serta outlet yang sudah disiapkan untuk Anda.",
                },
                {
                  title: "Lupa kata sandi?",
                  description:
                    "Klik tombol Lupa kata sandi langsung di halaman masuk untuk mengirim tautan pengaturan ulang ke email Anda.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Aman dipakai bergantian di perangkat kasir",
              body: "Saat Anda masuk lewat halaman masuk resmi Tampiloka, kata sandi Anda tidak disimpan mentah di perangkat. Setelah shift selesai, kasir cukup keluar (logout) agar kasir shift berikutnya bisa masuk dengan akunnya sendiri.",
            },
          ],
        },
        {
          id: "payment-and-demo",
          heading: "Bayar di Awal vs Bayar di Akhir & Halaman Latihan",
          blocks: [
            {
              type: "paragraph",
              text: "Setiap usaha punya kebiasaan melayani pelanggan yang berbeda. Tampiloka mendukung dua cara pembayaran utama yang bisa disesuaikan dengan gaya operasional outlet Anda: bayar di awal saat memesan, atau bayar di akhir setelah pelanggan selesai makan dan minum.",
            },
            {
              type: "comparison",
              leftTitle: "Bayar di Awal (Saat Memesan)",
              rightTitle: "Bayar di Akhir (Setelah Selesai)",
              leftBadge: "Cepat di konter",
              rightBadge: "Layanan meja",
              rows: [
                {
                  topic: "Cocok untuk",
                  left: "Kedai kopi, gerai minuman, makanan cepat saji, dan pesan-ambil",
                  right: "Kafe santai, restoran keluarga, dan tempat nongkrong dengan layanan meja",
                },
                {
                  topic: "Alur di kasir",
                  left: "Pelanggan langsung membayar tunai atau QRIS/non-tunai saat pesanan dikonfirmasi",
                  right: "Pesanan langsung diproses dapur, lalu tagihan dicatat terbuka sampai pelanggan selesai",
                },
                {
                  topic: "Tambah pesanan",
                  left: "Pesanan tambahan dibuat sebagai transaksi baru dan langsung dibayar",
                  right: "Pelanggan bisa menambah pesanan berkali-kali, lalu melunasi semuanya sekaligus di akhir",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Berlatih dulu tanpa mengganggu data outlet",
              body: "Jika ingin melatih kasir baru atau mencoba-coba fitur sebelum jam buka, gunakan halaman latihan publik di cafe.tampiloka.site. Halaman tersebut memakai data contoh—beberapa pengaturan latihan di sana mungkin tidak tampil di Portal outlet Anda, jadi jangan khawatir bila menunya sedikit berbeda.",
            },
          ],
        },
      ],
    },
    "choose-your-role": {
      slug: "choose-your-role",
      track: "getting-started",
      locale: "id",
      title: "Pilih Panduan Sesuai Peran Anda",
      summary:
        "Urutan baca praktis untuk pemilik, manajer, kasir, dan tim dapur.",
      readingTimeMinutes: 4,
      lastUpdated: "2026-12-08",
      leadVisual: "role-picker-cards",
      sections: [
        {
          id: "pick-your-role",
          heading: "Pilih Peran Anda",
          blocks: [
            {
              type: "paragraph",
              text: "Mulai dari panduan yang paling sesuai dengan pekerjaan Anda sehari-hari. Anda tetap bisa membuka panduan peran lain kapan saja dibutuhkan.",
            },
            {
              type: "visual",
              visualId: "role-picker-cards",
              title: "Empat peran utama di outlet",
              caption:
                "Pemilik, Manajer, Kasir, dan Dapur memiliki jalur bacaan masing-masing, dilengkapi peran Staf dan Pembaca sebagai pendukung.",
            },
            {
              type: "cards",
              columns: 2,
              items: [
                {
                  title: "Pemilik",
                  description:
                    "Mengaktifkan akun, mengatur kendali outlet, memantau laporan shift harian, dan memastikan setiap anggota tim mendapat peran yang tepat.",
                  icon: "crown",
                },
                {
                  title: "Admin & Manajer",
                  description:
                    "Mengawasi operasional harian: membuka dan menutup pesanan online, menandai menu habis, dan memeriksa rekap penjualan shift.",
                  icon: "building-2",
                },
                {
                  title: "Kasir",
                  description:
                    "Membuka shift dengan modal awal, menerima pesanan, memproses pembayaran tunai atau QRIS/non-tunai, dan menutup shift dengan hitung kas.",
                  icon: "calculator",
                },
                {
                  title: "Dapur",
                  description:
                    "Memantau antrean pesanan masuk, menyiapkan makanan dan minuman, lalu menandai pesanan yang sudah siap disajikan.",
                  icon: "chef-hat",
                },
              ],
            },
          ],
        },
        {
          id: "reading-order",
          heading: "Urutan Baca yang Disarankan",
          blocks: [
            {
              type: "steps",
              title: "Jika Anda Pemilik atau Manajer",
              steps: [
                {
                  title: "Pahami Gambaran Produk & Cara Kerja Portal",
                  description:
                    "Kenali dulu alur QR menu, tab di Portal, serta cara data tiap outlet dipisahkan agar istilah di panduan berikutnya langsung mudah dipahami.",
                },
                {
                  title: "Aktivasi Akun & Undangan Tim",
                  description:
                    "Ikuti langkah mengaktifkan akun Anda dari email undangan dan pastikan semua anggota tim sudah bisa masuk.",
                },
                {
                  title: "Atur Outlet, Menu, Tim, lalu Laporan Shift",
                  description:
                    "Lanjutkan berurutan ke halaman Kendali Outlet, Menu & Stok, Tim & Peran, dan terakhir Laporan Shift—sama persis dengan urutan persiapan hari pertama.",
                },
                {
                  title: "Lihat sekilas panduan Kasir & Dapur",
                  description:
                    "Sangat membantu saat Anda ingin melatih kasir baru atau mengecek alur kerja dapur saat jam ramai.",
                },
              ],
            },
            {
              type: "steps",
              title: "Jika Anda Kasir atau Tim Dapur",
              steps: [
                {
                  title: "Langsung buka panduan Kasir & Dapur",
                  description:
                    "Mulai dari cara membuka atau memasang aplikasi (browser web, HP Android, atau komputer Windows) dan masuk dengan akun Anda.",
                },
                {
                  title: "Ikuti alur satu shift penuh",
                  description:
                    "Pelajari berurutan mulai dari Buka Shift, Pesanan Masuk, Alur Dapur, Tagihan & Pembayaran, sampai Tutup Shift.",
                },
                {
                  title: "Simpan halaman Solusi Kendala Harian",
                  description:
                    "Buka halaman tersebut kapan saja bila kasir terkunci, notifikasi pesanan tidak berbunyi, atau ada kendala saat jam sibuk.",
                },
              ],
            },
          ],
        },
        {
          id: "supporting-roles",
          heading: "Peran Staf dan Pembaca",
          blocks: [
            {
              type: "paragraph",
              text: "Selain empat peran utama di atas, ada juga peran Staf dan Pembaca. Keduanya masuk ke Portal yang sama di app.tampiloka.site, hanya saja tombol dan menu yang bisa diakses disesuaikan dengan kebutuhan tugasnya.",
            },
            {
              type: "table",
              caption: "Daftar peran di Portal dan panduan yang disarankan",
              headers: ["Peran", "Fokus Utama", "Mulai dari"],
              rows: [
                ["Pemilik", "Kendali penuh outlet, tim, dan laporan usaha", "Panduan Pemilik & Manajer"],
                ["Admin", "Pengelolaan outlet, menu, tim, dan laporan", "Panduan Pemilik & Manajer"],
                ["Manajer", "Operasional harian, stok menu, dan rekap shift", "Panduan Pemilik & Manajer"],
                ["Kasir", "Buka/tutup shift, pesanan, dan pembayaran", "Panduan Kasir & Dapur"],
                ["Dapur", "Antrean masak dan status pesanan siap saji", "Panduan Kasir & Dapur"],
                ["Staf", "Presensi kerja dan membantu panggilan meja", "Panduan Kasir & Dapur"],
                ["Pembaca", "Memantau data dan laporan tanpa mengubah transaksi", "Baca sesuai kebutuhan"],
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Peran disiapkan saat akun diundang",
              body: "Peran setiap anggota tim sudah diatur ketika akun dibuat dan dikirim melalui email undangan, sehingga Anda tinggal masuk ke Portal dan memilih outlet yang tersedia. Jika ingin menambah anggota tim baru atau mengubah peran, lihat langkahnya di halaman Aktivasi Akun atau hubungi tim onboarding Tampiloka.",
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
      title: "Tampiloka Product Overview",
      summary:
        "Customer QR menu, cashier, kitchen screen, and outlet management in one place.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-08",
      leadVisual: "system-architecture",
      sections: [
        {
          id: "overview",
          heading: "What Tampiloka Does for Your Business",
          blocks: [
            {
              type: "paragraph",
              text: "Tampiloka helps Owners, Managers, Cashiers, and Kitchen teams run daily operations from one account—from customers scanning the table QR menu and orders arriving with alerts, to reading your sales summary at the end of a shift.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "How Tampiloka fits into your daily shift",
              caption:
                "Customers browse your QR menu at the table, orders arrive straight in your team Portal, and Owners or Managers review daily summaries.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Customer QR Menu",
                  description:
                    "Customers scan the table QR code or open your outlet menu link to browse dishes, view photos, and place orders directly.",
                  icon: "store",
                },
                {
                  title: "Cashier & Kitchen Portal",
                  description:
                    "Your team's workspace at app.tampiloka.site for register sales, incoming orders, the kitchen queue, menus, tables, bills, and staff.",
                  icon: "monitor-smartphone",
                },
                {
                  title: "One Account Across Devices",
                  description:
                    "Open the Portal on a web browser, Android phone/tablet app, or Windows computer with the same account—including Google sign-in when linked.",
                  icon: "shield-check",
                },
              ],
            },
          ],
        },
        {
          id: "where-to-open",
          heading: "Where Customers & Your Team Open Tampiloka",
          blocks: [
            {
              type: "paragraph",
              text: "Day to day, you only need to remember two places: your outlet's QR menu link for customers, and the Portal at app.tampiloka.site for your team.",
            },
            {
              type: "table",
              caption: "Where to open Tampiloka for each task",
              headers: ["Place", "Used for", "Who opens it"],
              rows: [
                [
                  "app.tampiloka.site (Web, Android app, Windows computer)",
                  "Cashier register, incoming orders, kitchen screen, menu stock, tables, bills, and staff attendance",
                  "Owner, Admin, Manager, Cashier, Kitchen, Staff",
                ],
                [
                  "Your outlet's QR menu link",
                  "Showing menu items, food photos, and taking customer orders",
                  "Your outlet customers",
                ],
                [
                  "tampiloka.site",
                  "Product information and this help guide",
                  "Visitors and team members looking up how-to guides",
                ],
              ],
            },
            {
              type: "callout",
              tone: "demo",
              title: "Want to practice first? Try cafe.tampiloka.site",
              body: "Tampiloka offers a public practice site at cafe.tampiloka.site with sample data so you or new staff can test things out without touching your real outlet data. Some practice buttons there may look slightly different or may not appear in your live Portal.",
            },
          ],
        },
        {
          id: "portal-tabs",
          heading: "Getting to Know the Portal Tabs",
          blocks: [
            {
              type: "paragraph",
              text: "Whether you use a web browser, the Android app, or a Windows computer, the Portal looks the same. Its tabs follow the natural flow of a shift so anyone can pick it up quickly.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-owner",
              title: "Layout of the Portal tabs",
              caption:
                "Kasir, Pesanan, Dapur, Menu, Meja, Tagihan, and Staf tabs. Everyone sees the same clean layout, with actions tailored to their role.",
            },
            {
              type: "table",
              caption: "What each Portal tab does",
              headers: ["Tab", "Main purpose", "Used most by"],
              rows: [
                ["Kasir", "Record walk-in sales at the register", "Cashier"],
                ["Pesanan", "Accept or reject incoming QR menu orders and table requests", "Cashier & Manager"],
                ["Dapur", "Track the food and drink queue from cooking to ready", "Kitchen"],
                ["Menu", "Mark items sold out or reopen sales when stock is back", "Owner, Admin, Manager"],
                ["Meja", "Check table status and serve guests", "Cashier"],
                ["Tagihan", "Review open bills and take payments", "Cashier & Manager"],
                ["Staf", "Staff attendance and customer table-help calls", "Whole team"],
              ],
            },
          ],
        },
        {
          id: "daily-shift-flow",
          heading: "One Shift from QR Menu to Daily Summary",
          blocks: [
            {
              type: "steps",
              title: "From customer order to closing the shift",
              steps: [
                {
                  title: "Customer scans the QR menu",
                  description:
                    "Guests browse your menu and food photos on their phone, then send their order straight from the table.",
                },
                {
                  title: "Order arrives in the Portal with an alert",
                  description:
                    "The cashier gets an order notification in the Pesanan tab, reviews it, and accepts it so items go straight to the Dapur queue.",
                },
                {
                  title: "Kitchen prepares the items",
                  description:
                    "Kitchen staff update items as they are prepared and ready to serve. The cashier can check progress anytime.",
                },
                {
                  title: "Cashier takes payment and closes the shift",
                  description:
                    "Guests pay by cash or QRIS/cashless in the Tagihan tab. Once the shift closes, Owners and Managers can read the Shift Summary and Daily Report.",
                },
              ],
            },
            {
              type: "checklist",
              title: "Ready to continue?",
              items: [
                {
                  label: "Your outlet QR menu is ready",
                  detail: "Make sure table or counter QR codes point to your outlet's menu link.",
                },
                {
                  label: "You know where your team signs in",
                  detail: "Your team opens app.tampiloka.site on a web browser, Android app, or Windows computer.",
                },
                {
                  label: "You picked the guide for your role",
                  detail: "Continue to the Owners & Managers or Cashiers & Kitchen guide next.",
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
      title: "How the Portal & Outlet Data Separation Work",
      summary:
        "Where your team opens the Portal, how each outlet's data and photos stay separate, and how payment flows work.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "multi-tenant-isolation",
      sections: [
        {
          id: "portal-and-links",
          heading: "Where to Open the Portal & Customer Menu",
          blocks: [
            {
              type: "paragraph",
              text: "Tampiloka keeps the customer menu and your team's workspace separate so daily work stays clean and secure. Guests only see your outlet's menu, while register, kitchen, and report screens are only accessible to signed-in staff.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "How the customer menu and team Portal connect",
              caption:
                "Customers order from your QR menu, your team works in the Portal at app.tampiloka.site, and tampiloka.site hosts these guides.",
            },
            {
              type: "table",
              caption: "Quick summary of the addresses you use",
              headers: ["Address / App", "Purpose", "Daily tip"],
              rows: [
                [
                  "app.tampiloka.site",
                  "Daily team Portal via web browser, Android app, or Windows computer",
                  "Bookmark it or install the app on your register and kitchen devices",
                ],
                [
                  "Your outlet's QR menu",
                  "Menu and ordering page for your customers",
                  "Print QR codes for tables or place a standee by the counter",
                ],
                [
                  "tampiloka.site",
                  "Official website and help center",
                  "Open anytime when training new staff or checking daily troubleshooting steps",
                ],
              ],
            },
          ],
        },
        {
          id: "outlet-data-separation",
          heading: "Each Outlet's Data & Photos Stay Separate",
          blocks: [
            {
              type: "paragraph",
              text: "Even though many cafes, restaurants, and branches use Tampiloka, every outlet's data is kept completely separate. Your menu, food photos, daily orders, bills, and sales reports never mix with or appear in another outlet.",
            },
            {
              type: "visual",
              visualId: "multi-tenant-isolation",
              title: "Every outlet has its own separate space",
              caption:
                "Each outlet's menus, product photos, orders, and reports stay isolated so data never crosses between branches or businesses.",
            },
            {
              type: "callout",
              tone: "security",
              title: "Your menu photos stay private to your outlet",
              body: "Every food and drink photo you upload belongs only to your outlet. Photos appear on your QR menu and inside your Portal, and in-app image links are not meant to be copied or shared publicly elsewhere.",
              items: [
                "Each outlet's menu data and photos are stored separately, never in a shared folder.",
                "Your QR menu only displays items belonging to your outlet.",
                "Orders and sales reports can only be opened by team members assigned to your outlet.",
              ],
            },
            {
              type: "comparison",
              leftTitle: "Inside your outlet",
              rightTitle: "Other outlets or businesses",
              rows: [
                {
                  topic: "Menu & product photos",
                  left: "Shown on your customer QR menu and in your Portal Menu tab",
                  right: "Never appear in another outlet's menu",
                },
                {
                  topic: "Orders & bills",
                  left: "Only visible in your outlet team's Portal",
                  right: "Cannot be viewed or opened by another outlet's account",
                },
                {
                  topic: "Team accounts & roles",
                  left: "Work with the role assigned for your outlet",
                  right: "Staff from another outlet cannot enter without permission",
                },
              ],
            },
          ],
        },
        {
          id: "one-account-all-devices",
          heading: "One Account Across Web, Android & Windows",
          blocks: [
            {
              type: "paragraph",
              text: "Each team member uses one Tampiloka account to sign in on a web browser at app.tampiloka.site, the Android app, or a Windows computer. You never need a separate password for each device, and you can also use Google sign-in if your account is linked.",
            },
            {
              type: "steps",
              title: "Signing in for the first time",
              steps: [
                {
                  title: "Open your invitation email",
                  description:
                    "When your outlet is set up, Tampiloka onboarding support sends an invitation email to your address.",
                },
                {
                  title: "Activate your account from the email link",
                  description:
                    "Click the verification link in the invitation email to activate your account and set your password.",
                },
                {
                  title: "Sign in to the Portal on your device",
                  description:
                    "Open app.tampiloka.site or the Android/Windows app, sign in, and pick the business and outlet prepared for you.",
                },
                {
                  title: "Forgot your password?",
                  description:
                    "Use the Forgot password link right on the sign-in screen to send a reset link to your email.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Safe for shared cashier devices",
              body: "When you sign in through Tampiloka's sign-in screen, your password is never saved in plain form on the device. At the end of a shift, simply sign out so the next cashier can sign in with their own account.",
            },
          ],
        },
        {
          id: "payment-and-demo",
          heading: "Pay Upfront vs Pay at the End & Practice Mode",
          blocks: [
            {
              type: "paragraph",
              text: "Every business serves guests differently. Tampiloka supports two main payment flows to match how your outlet runs: pay upfront when ordering, or pay at the end after guests finish dining.",
            },
            {
              type: "comparison",
              leftTitle: "Pay Upfront (When Ordering)",
              rightTitle: "Pay at the End (After Dining)",
              leftBadge: "Fast counter service",
              rightBadge: "Table service",
              rows: [
                {
                  topic: "Best for",
                  left: "Coffee shops, drink stalls, quick-service spots, and takeaway counters",
                  right: "Sit-down cafes, family restaurants, and dine-in venues with table service",
                },
                {
                  topic: "Cashier flow",
                  left: "Guests pay by cash or QRIS/cashless right when the order is confirmed",
                  right: "Orders go straight to the kitchen while the bill stays open until guests are ready to leave",
                },
                {
                  topic: "Additional orders",
                  left: "Extra items are recorded as a new transaction and paid right away",
                  right: "Guests can order multiple rounds and settle everything on one bill at the end",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Practice safely without affecting your live outlet",
              body: "If you want to train a new cashier or explore features before opening hours, use the public practice site at cafe.tampiloka.site. It runs on sample data—some practice settings there may not appear in your live Portal, so don't worry if a few buttons differ.",
            },
          ],
        },
      ],
    },
    "choose-your-role": {
      slug: "choose-your-role",
      track: "getting-started",
      locale: "en",
      title: "Choose the Guide for Your Role",
      summary:
        "Practical reading order for owners, managers, cashiers, and kitchen teams.",
      readingTimeMinutes: 4,
      lastUpdated: "2026-12-08",
      leadVisual: "role-picker-cards",
      sections: [
        {
          id: "pick-your-role",
          heading: "Pick Your Role",
          blocks: [
            {
              type: "paragraph",
              text: "Start with the guide that matches your daily job. You can always read the other guides whenever you need to.",
            },
            {
              type: "visual",
              visualId: "role-picker-cards",
              title: "The four main roles at an outlet",
              caption:
                "Owner, Manager, Cashier, and Kitchen each have their own reading path, with Staff and Viewer as supporting roles.",
            },
            {
              type: "cards",
              columns: 2,
              items: [
                {
                  title: "Owner",
                  description:
                    "Activates accounts, manages outlet controls, reviews daily shift reports, and ensures everyone on the team has the right role.",
                  icon: "crown",
                },
                {
                  title: "Admin & Manager",
                  description:
                    "Runs daily outlet operations: turning online ordering on or off, marking items sold out, and checking shift summaries.",
                  icon: "building-2",
                },
                {
                  title: "Cashier",
                  description:
                    "Opens the shift with starting cash, accepts orders, takes cash or QRIS/cashless payments, and closes the shift with a cash count.",
                  icon: "calculator",
                },
                {
                  title: "Kitchen",
                  description:
                    "Follows the incoming order queue, prepares food and drinks, and marks items ready to serve.",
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
              title: "If you are an Owner or Manager",
              steps: [
                {
                  title: "Read Product Overview & How the Portal Works",
                  description:
                    "Get comfortable with the QR menu flow, Portal tabs, and how each outlet's data stays separate.",
                },
                {
                  title: "Account Activation & Team Invitations",
                  description:
                    "Follow the steps to activate your account from the invitation email and make sure your team can sign in.",
                },
                {
                  title: "Set up Outlet, Menu, Team, then Shift Reports",
                  description:
                    "Read Outlet Controls, Menu & Stock, Team & Roles, and Shift Reports in order—this matches your day-one setup.",
                },
                {
                  title: "Skim the Cashiers & Kitchen guide",
                  description:
                    "Helpful when training a new cashier or checking how the kitchen queue moves during peak hours.",
                },
              ],
            },
            {
              type: "steps",
              title: "If you are a Cashier or Kitchen Team Member",
              steps: [
                {
                  title: "Jump straight to the Cashiers & Kitchen guide",
                  description:
                    "Start with opening or installing the app (web browser, Android app, or Windows computer) and signing in.",
                },
                {
                  title: "Follow one full shift in order",
                  description:
                    "Read Open Shift, Incoming Orders, Kitchen Workflow, Bills & Payments, and Close Shift in sequence.",
                },
                {
                  title: "Bookmark Daily Operations Troubleshooting",
                  description:
                    "Keep it handy if the register is locked, order notifications go quiet, or something needs a quick fix during rush hour.",
                },
              ],
            },
          ],
        },
        {
          id: "supporting-roles",
          heading: "Staff and Viewer Roles",
          blocks: [
            {
              type: "paragraph",
              text: "Alongside the four main roles, Tampiloka also includes Staff and Viewer roles. Everyone signs in to the same Portal at app.tampiloka.site, with buttons and menus matched to what each role needs.",
            },
            {
              type: "table",
              caption: "Portal roles and where to start reading",
              headers: ["Role", "Main Focus", "Start from"],
              rows: [
                ["Owner", "Full outlet control, team setup, and business reports", "Owners & Managers guide"],
                ["Admin", "Outlet management, menus, team, and reports", "Owners & Managers guide"],
                ["Manager", "Daily operations, menu stock, and shift summaries", "Owners & Managers guide"],
                ["Cashier", "Open/close shifts, orders, and payments", "Cashiers & Kitchen guide"],
                ["Kitchen", "Cooking queue and ready-to-serve status", "Cashiers & Kitchen guide"],
                ["Staff", "Attendance and responding to table-help calls", "Cashiers & Kitchen guide"],
                ["Viewer", "Reviewing data and reports without editing transactions", "Read as needed"],
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Roles are set when accounts are invited",
              body: "Each team member's role is assigned when their account is created and sent via email invitation, so you simply sign in to the Portal and select your outlet. To add new staff or update a role, check the Account Activation guide or contact Tampiloka onboarding support.",
            },
          ],
        },
      ],
    },
  },
};
