import type { DocsLocale, DocsPageContent } from "../types";

/**
 * Track 3: Cashier & Kitchen Daily POS Operations (7 pages, `id` + `en`).
 *
 * Practical, staff-friendly daily operations guides for cashiers, baristas,
 * and kitchen teams. Indonesian UI labels are quoted verbatim in both locales
 * because that is what staff see on screen.
 */
export const CASHIER_KITCHEN_PAGES: Record<
  DocsLocale,
  Record<string, DocsPageContent>
> = {
  id: {
    "install-and-sign-in": {
      slug: "install-and-sign-in",
      track: "cashier-kitchen",
      locale: "id",
      title: "Pasang & Masuk (Web, Android, Desktop)",
      summary:
        "Membuka POS lewat web browser, aplikasi Android, atau aplikasi desktop Windows.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "install-channels",
      sections: [
        {
          id: "tiga-jalur-pemasangan",
          heading: "Tiga cara membuka POS Tampiloka",
          blocks: [
            {
              type: "paragraph",
              text: "POS Tampiloka bisa dibuka lewat Web (Browser), Aplikasi Android, atau Aplikasi Desktop Windows menggunakan akun, Bisnis, Layanan, dan Outlet yang sama. Pilih satu cara yang paling nyaman untuk perangkat di meja kasir atau dapur Anda.",
            },
            {
              type: "visual",
              visualId: "install-channels",
              title: "Tiga cara membuka POS",
              caption:
                "Web langsung dibuka di browser. Aplikasi Android dan Aplikasi Desktop Windows dipasang dari tautan resmi yang dibagikan tim Tampiloka atau Pemilik outlet.",
            },
            {
              type: "table",
              caption: "Perbandingan tiga cara membuka POS",
              headers: ["Pilihan", "Cara memasang / membuka", "Cara masuk", "Pembaruan"],
              rows: [
                [
                  "Web (Browser)",
                  "Buka https://app.tampiloka.site langsung di browser",
                  "Klik Masuk, lalu masuk dengan email dan kata sandi atau akun Google",
                  "Otomatis selalu versi terbaru setiap kali halaman dibuka",
                ],
                [
                  "Aplikasi Android",
                  "Unduh dan pasang aplikasi dari tautan resmi yang dibagikan tim Tampiloka atau Pemilik outlet",
                  "Ketuk Masuk di aplikasi, lalu masuk dengan email dan kata sandi atau akun Google",
                  "Unduh dan pasang versi terbaru dari tautan resmi bila ada pemberitahuan pembaruan",
                ],
                [
                  "Aplikasi Desktop Windows",
                  "Unduh dan pasang file pemasangan resmi yang dibagikan tim Tampiloka atau Pemilik outlet",
                  "Masuk dengan email dan kata sandi atau akun Google, lalu pilih outlet",
                  "Pembaruan muncul di dalam aplikasi dan tinggal dipasang",
                ],
              ],
            },
          ],
        },
        {
          id: "masuk-lewat-web",
          heading: "Masuk lewat Web (Browser)",
          blocks: [
            {
              type: "paragraph",
              text: "Jalur web paling praktis untuk komputer kasir yang dipakai bergantian antar-shift. Anda tidak perlu memasang aplikasi apa pun, dan halaman selalu menampilkan versi terbaru.",
            },
            {
              type: "steps",
              title: "Langkah masuk di web",
              steps: [
                {
                  title: "Buka halaman POS Tampiloka",
                  description:
                    "Buka https://app.tampiloka.site di browser komputer atau tablet Anda.",
                },
                {
                  title: "Klik tombol Masuk",
                  description:
                    "Tekan tombol Masuk untuk membuka halaman masuk akun Tampiloka.",
                },
                {
                  title: "Masuk dengan email atau Google",
                  description:
                    "Masukkan email dan kata sandi akun Tampiloka Anda, atau pilih lanjutkan dengan Google bila akun Anda terhubung ke Google.",
                },
                {
                  title: "Pilih outlet yang sedang dijaga",
                  description:
                    "Jika Anda bekerja di lebih dari satu outlet, layar akan meminta Anda memilih Bisnis, Layanan, dan Outlet. Pastikan outlet yang dipilih sudah benar sebelum membuka shift.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Pakai web untuk komputer kasir bersama",
              body: "Pada komputer yang dipakai bergantian oleh beberapa kasir, gunakan browser agar pergantian shift lebih cepat. Setelah selesai bekerja, cukup keluar dari akun agar kasir berikutnya bisa masuk dengan akunnya sendiri.",
            },
          ],
        },
        {
          id: "masuk-lewat-android-apk",
          heading: "Aplikasi Android: pasang, kunci sidik jari/wajah, dan notifikasi",
          blocks: [
            {
              type: "paragraph",
              text: "Aplikasi Android cocok untuk HP atau tablet yang dipakai menerima pesanan atau memantau dapur. Pastikan Anda hanya mengunduh aplikasi dari tautan resmi yang dibagikan tim Tampiloka atau Pemilik outlet.",
            },
            {
              type: "steps",
              title: "Pasang dan masuk di Android",
              steps: [
                {
                  title: "Unduh dan pasang dari tautan resmi",
                  description:
                    "Buka tautan resmi yang dibagikan tim Tampiloka atau Pemilik outlet, unduh aplikasinya, lalu ikuti petunjuk pemasangan di HP Anda.",
                },
                {
                  title: "Masuk dengan email atau Google",
                  description:
                    "Buka aplikasi, ketuk Masuk, lalu selesaikan masuk dengan email dan kata sandi atau akun Google Anda. Setelah berhasil, Anda akan kembali ke aplikasi secara otomatis.",
                },
                {
                  title: "Aktifkan kunci sidik jari atau wajah (opsional)",
                  description:
                    "Bila ingin membuka aplikasi lebih cepat tanpa mengetik ulang kata sandi, nyalakan Buka dengan biometrik. Gunakan Kunci sesi saat meninggalkan HP sebentar, dan gunakan Akhiri sesi di perangkat ini bila HP akan dipakai orang lain atau hilang.",
                },
                {
                  title: "Nyalakan izin notifikasi pesanan",
                  description:
                    "Buka panel Perangkat dan pembaruan, lalu nyalakan Aktifkan notifikasi pesanan dan izinkan notifikasi di HP agar bunyi peringatan langsung terdengar saat pesanan baru masuk. Nyalakan hanya untuk outlet yang sedang Anda pantau.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Cara memperbarui aplikasi Android",
              body: "Saat tim Tampiloka atau Pemilik outlet mengabarkan ada versi baru, unduh dan pasang aplikasi terbaru dari tautan resmi yang dibagikan. Pemasangan versi baru tidak menghapus data outlet Anda.",
              items: [
                "Selalu unduh dari tautan resmi yang diberikan tim Tampiloka atau Pemilik outlet.",
                "Jangan memasang file aplikasi dari sumber yang tidak dikenal.",
                "Beri tahu Pemilik atau Manajer bila aplikasi di HP outlet terasa tertinggal versinya.",
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Kunci sidik jari/wajah hanya untuk keamanan perangkat",
              body: "Fitur kunci sidik jari atau wajah berguna agar orang lain tidak sembarangan membuka layar POS di HP Anda. Fitur ini tidak otomatis membuka shift kasir dan tidak mengubah hak akses peran. Kasir tetap perlu membuka shift di awal kerja dan menutup shift saat selesai.",
            },
          ],
        },
        {
          id: "masuk-lewat-desktop-windows",
          heading: "Aplikasi Desktop Windows: pasang dan pembaruan mudah",
          blocks: [
            {
              type: "paragraph",
              text: "Aplikasi Desktop Windows cocok untuk komputer meja kasir yang menyala sepanjang jam operasional. Setelah dipasang sekali, Anda cukup membuka ikon Tampiloka di layar komputer setiap hari.",
            },
            {
              type: "steps",
              title: "Pasang, masuk, dan perbarui di komputer Windows",
              steps: [
                {
                  title: "Pasang dari file resmi",
                  description:
                    "Jalankan file pemasangan resmi yang dibagikan tim Tampiloka atau Pemilik outlet. Setelah terpasang, buka aplikasi, masuk dengan akun Tampiloka Anda, dan pilih outlet yang benar.",
                },
                {
                  title: "Perbarui aplikasi langsung dari dalam aplikasi",
                  description:
                    "Buka menu pembaruan lalu klik Periksa pembaruan. Jika ada versi baru, pemberitahuan akan muncul dan Anda tinggal mengklik tombol pasang untuk memperbarui aplikasi.",
                },
                {
                  title: "Nyalakan notifikasi di komputer pemantau",
                  description:
                    "Pada komputer yang dipakai memantau pesanan masuk, nyalakan Aktifkan notifikasi saat aplikasi terbuka dan pastikan volume komputer menyala.",
                },
              ],
            },
            {
              type: "comparison",
              leftTitle: "Aplikasi Android",
              rightTitle: "Aplikasi Desktop Windows",
              leftBadge: "HP & Tablet",
              rightBadge: "Komputer Kasir",
              rows: [
                {
                  topic: "Bunyi notifikasi pesanan",
                  left: "Tetap bisa berbunyi meski layar mati atau aplikasi ditutup, selama izin notifikasi dan volume HP menyala",
                  right: "Berbunyi selama aplikasi tetap terbuka dan volume komputer menyala",
                },
                {
                  topic: "Pembaruan aplikasi",
                  left: "Unduh dan pasang versi baru dari tautan resmi bila tersedia",
                  right: "Muncul otomatis di dalam aplikasi atau lewat Periksa pembaruan, lalu tinggal pasang",
                },
                {
                  topic: "Kunci layar cepat",
                  left: "Bisa pakai kunci sidik jari atau wajah (Buka dengan biometrik) dan Kunci sesi",
                  right: "Kunci layar komputer lewat Windows bila meninggalkan meja kasir",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Biarkan aplikasi Windows tetap terbuka saat bertugas",
              body: "Notifikasi di komputer Windows hanya berbunyi selama aplikasi POS terbuka. Jika komputer dimatikan atau aplikasi ditutup, gunakan HP Android dengan notifikasi aktif atau biarkan halaman POS tetap terbuka di browser.",
            },
          ],
        },
        {
          id: "checklist-sebelum-buka-shift",
          heading: "Checklist sebelum membuka shift pertama",
          blocks: [
            {
              type: "checklist",
              title: "Sebelum menerima pesanan pertama",
              items: [
                {
                  label: "Sudah masuk ke outlet yang benar",
                  detail: "Jika Anda punya akses ke lebih dari satu outlet, pastikan nama outlet di layar sudah sesuai dengan tempat Anda bertugas hari ini.",
                },
                {
                  label: "Notifikasi dan volume perangkat menyala",
                  detail: "Android: nyalakan Aktifkan notifikasi pesanan dan cek volume HP. Desktop Windows: nyalakan Aktifkan notifikasi saat aplikasi terbuka dan biarkan aplikasi tetap terbuka.",
                },
                {
                  label: "Kunci sidik jari/wajah aktif di HP pribadi",
                  detail: "Nyalakan Buka dengan biometrik bila ingin masuk lebih cepat, dan ingat tombol Akhiri sesi di perangkat ini sebelum menyerahkan HP ke orang lain.",
                },
                {
                  label: "Aplikasi sudah memakai versi terbaru",
                  detail: "Web selalu otomatis terbaru. Untuk Android dan Desktop Windows, pastikan tidak ada pembaruan yang terlewat.",
                },
                {
                  label: "Siap membuka shift kasir",
                  detail: "Lanjut ke panduan Buka Shift & Transaksi Kasir. Pembayaran tunai baru bisa diterima setelah shift dibuka.",
                },
              ],
            },
          ],
        },
      ],
    },
    "open-shift-cashier": {
      slug: "open-shift-cashier",
      track: "cashier-kitchen",
      locale: "id",
      title: "Buka Shift & Transaksi Kasir",
      summary:
        "Buka shift dengan modal awal laci kas dan catat pesanan pelanggan di kasir.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-cashier",
      sections: [
        {
          id: "aturan-shift-dulu",
          heading: "Buka shift dulu sebelum menerima uang tunai",
          blocks: [
            {
              type: "paragraph",
              text: "Pembayaran tunai belum bisa diterima sebelum shift kasir dibuka. Saat membuka shift, Anda mencatat Modal kas awal yang ada di laci sebagai patokan. Dengan begitu, saat tutup shift nanti, aplikasi bisa langsung menghitung berapa uang yang seharusnya ada di laci.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-cashier",
              title: "Bagian layar kasir",
              caption:
                "Tab Kasir memuat kolom pencarian menu, Keranjang Kasir, pilihan Takeaway atau meja, dan tombol Buat pesanan. Lencana shift di bagian atas layar menunjukkan apakah shift sudah terbuka.",
            },
            {
              type: "callout",
              tone: "warning",
              title: "Shift Belum Dibuka: pembayaran tunai tidak dapat diterima sebelum shift kasir dibuka.",
              body: "Jika pemberitahuan ini muncul di layar, jangan terima uang tunai dulu. Buka shift kasir lebih dulu mengikuti langkah di bawah.",
            },
          ],
        },
        {
          id: "membuka-shift",
          heading: "Langkah membuka shift kasir",
          blocks: [
            {
              type: "steps",
              title: "Cara membuka shift",
              steps: [
                {
                  title: "Hitung uang di laci kas",
                  description:
                    "Hitung seluruh uang modal di laci yang akan dipakai untuk kembalian, termasuk uang receh dan pecahan kecil dari shift sebelumnya.",
                },
                {
                  title: "Isi Modal kas awal",
                  description:
                    "Masukkan jumlah uang yang baru saja Anda hitung. Angka ini akan otomatis dijumlahkan dengan penerimaan tunai sepanjang shift saat tutup shift nanti.",
                },
                {
                  title: "Klik Buka Shift Kasir",
                  description:
                    "Tombol Buka Shift Kasir dapat digunakan oleh Pemilik, Admin, Manajer, atau Kasir. Staf Dapur tidak perlu membuka shift kasir.",
                },
                {
                  title: "Pastikan status berubah menjadi Shift: Terbuka",
                  description:
                    "Tunggu hingga lencana di bagian atas layar berubah menjadi Shift: Terbuka. Setelah itu, Anda sudah bisa menerima pembayaran tunai dan mencatat transaksi kasir.",
                },
              ],
            },
            {
              type: "paragraph",
              text: "Jika outlet Anda juga mencatat modal awal di buku kas, pastikan angkanya sama persis dengan yang dimasukkan ke aplikasi. Bila hitungan di laci terasa ragu, hitung ulang sekarang agar tidak menimbulkan Selisih saat tutup shift.",
            },
          ],
        },
        {
          id: "transaksi-tab-kasir",
          heading: "Mencatat pesanan di tab Kasir",
          blocks: [
            {
              type: "steps",
              title: "Langkah membuat pesanan kasir",
              steps: [
                {
                  title: "Cari dan pilih menu",
                  description:
                    "Gunakan kolom Cari menu... untuk menemukan menu dengan cepat, lalu ketuk menu untuk memasukkannya ke Keranjang Kasir. Pastikan jumlah porsi dan catatan khusus (misalnya kurang gula atau tidak pedas) sudah sesuai.",
                },
                {
                  title: "Pilih Takeaway atau nomor meja",
                  description:
                    "Pilih Takeaway / Bawa Pulang atau pilih nomor meja yang tampil sebagai Meja {kode} ({area}). Jika perangkat memiliki kamera, Anda juga bisa menekan Pindai QR meja agar tidak salah pilih meja.",
                },
                {
                  title: "Isi Nama pelanggan (opsional)",
                  description:
                    "Anda boleh mengosongkannya jika pelanggan tidak menyebutkan nama; sistem akan menampilkannya sebagai Tamu Kasir. Bila diisi, gunakan nama sepanjang 2 sampai 60 karakter agar tampil rapi di tagihan sebagai {pelanggan} · {meja/Takeaway}.",
                },
                {
                  title: "Klik Buat pesanan satu kali",
                  description:
                    "Tekan Buat pesanan satu kali saja. Pesanan akan langsung dibuat, tagihannya tercatat, masuk ke antrean dapur, dan Struk {outlet} akan tercetak. Tunggu proses selesai sebelum menekan tombol lagi agar pesanan tidak tercatat ganda.",
                },
              ],
            },
            {
              type: "table",
              caption: "Bagian tab Kasir dan kegunaannya",
              headers: ["Bagian layar", "Dipakai untuk", "Tips untuk Kasir"],
              rows: [
                [
                  "Cari menu...",
                  "Mencari nama menu dengan cepat saat antrean ramai",
                  "Pastikan menu masih tersedia sebelum ditawarkan ke pelanggan",
                ],
                [
                  "Keranjang Kasir",
                  "Melihat daftar pesanan, jumlah porsi, dan total harga",
                  "Ucapkan ulang total harga ke pelanggan sebelum membuat pesanan",
                ],
                [
                  "Takeaway / Bawa Pulang atau Meja {kode} ({area})",
                  "Menentukan pesanan dibawa pulang atau diantar ke meja",
                  "Periksa ulang nomor meja agar makanan tidak salah antar; gunakan Pindai QR meja bila ragu",
                ],
                [
                  "Nama pelanggan (opsional)",
                  "Menandai nama pelanggan di tagihan dan struk (bawaan: Tamu Kasir, panjang 2–60 karakter)",
                  "Isi nama panggilan pelanggan agar mudah dipanggil saat pesanan siap",
                ],
                [
                  "Buat pesanan",
                  "Menyimpan pesanan, meneruskannya ke dapur, dan mencetak Struk {outlet}",
                  "Klik satu kali lalu tunggu struk tercetak agar tidak terjadi pesanan ganda",
                ],
              ],
            },
          ],
        },
        {
          id: "peran-dan-batasan-tab-kasir",
          heading: "Pembagian tugas di tab Kasir",
          blocks: [
            {
              type: "comparison",
              leftTitle: "Boleh buka shift & terima pembayaran",
              rightTitle: "Fokus di layar dapur",
              leftBadge: "Pemilik · Admin · Manajer · Kasir",
              rightBadge: "Dapur",
              rows: [
                {
                  topic: "Buka Shift Kasir",
                  left: "Pemilik, Admin, Manajer, dan Kasir dapat memasukkan Modal kas awal dan membuka shift",
                  right: "Staf Dapur tidak membuka shift kasir; pembayaran tunai tetap terkunci sampai shift dibuka",
                },
                {
                  topic: "Buat pesanan",
                  left: "Kasir menyusun Keranjang Kasir, menekan Buat pesanan, dan melayani pembayaran",
                  right: "Staf Dapur menerima pesanan tersebut di tab Dapur dan memprosesnya hingga siap disajikan",
                },
                {
                  topic: "Pembatalan item",
                  left: "Hanya Pemilik, Admin, dan Manajer (lihat panduan Tagihan, Pembayaran & Pembatalan)",
                  right: "Kasir dan Dapur tidak dapat membatalkan item atau memproses pengembalian dana",
                },
              ],
            },
            {
              type: "checklist",
              title: "Checklist Kasir sebelum menekan Buat pesanan",
              items: [
                {
                  label: "Status di atas layar sudah Shift: Terbuka",
                  detail: "Jika pemberitahuan Shift Belum Dibuka masih muncul, buka shift dulu sebelum menerima uang tunai.",
                },
                {
                  label: "Tujuan pesanan sudah tepat (Takeaway atau Meja)",
                  detail: "Gunakan Pindai QR meja bila ragu dengan nomor atau area meja.",
                },
                {
                  label: "Nama pelanggan sudah sesuai",
                  detail: "Kosongkan untuk Tamu Kasir, atau isi nama pelanggan 2–60 karakter.",
                },
                {
                  label: "Total belanja sudah disebutkan ke pelanggan",
                  detail: "Pastikan item dan total sudah cocok sebelum menekan Buat pesanan.",
                },
              ],
            },
          ],
        },
      ],
    },
    "kitchen-workflow": {
      slug: "kitchen-workflow",
      track: "cashier-kitchen",
      locale: "id",
      title: "Alur Dapur & Status Pesanan",
      summary:
        "Panduan memproses pesanan dari masuk antrean hingga siap disajikan di layar dapur.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "cashier-kitchen-state-machine",
      sections: [
        {
          id: "tab-dapur-antrean-kerja",
          heading: "Cara kerja tab Dapur",
          blocks: [
            {
              type: "paragraph",
              text: "Tab Dapur adalah papan kerja bersama untuk tim Dapur, Barista, dan Kasir. Semua peran (Pemilik, Admin, Manajer, Kasir, dan Dapur) bisa melihat tab ini. Setiap kartu menampilkan daftar menu yang harus dibuat, nomor meja atau Takeaway, serta tombol langkah berikutnya.",
            },
            {
              type: "visual",
              visualId: "cashier-kitchen-state-machine",
              title: "Urutan status pesanan di kasir dan dapur",
              caption:
                "Untuk outlet dengan aturan Bayar di awal, pesanan sempat berstatus Menunggu pembayaran. Setelah itu urutannya adalah Dalam antrean → Sedang disiapkan → Siap disajikan / diambil → Selesai. Pesanan yang dibatalkan berstatus Dibatalkan.",
            },
            {
              type: "callout",
              tone: "info",
              title: "Layar dapur diperbarui otomatis secara berkala",
              body: "Daftar pesanan di tab Dapur akan memperbarui dirinya sendiri selama tab terbuka. Jika layar terasa belum berubah saat jam sibuk, cukup tekan tombol Muat Ulang sebelum menekan tombol status apa pun.",
            },
          ],
        },
        {
          id: "state-machine-pesanan",
          heading: "Mengenal arti setiap status pesanan",
          blocks: [
            {
              type: "table",
              caption: "Daftar status pesanan dan tindakan di dapur",
              headers: ["Status pesanan", "Artinya", "Tombol yang ditekan"],
              rows: [
                [
                  "Menunggu pembayaran",
                  "Pesanan dengan aturan Bayar di awal yang belum dibayar oleh pelanggan",
                  "Tunggu sampai pembayaran selesai; jangan dimasak dulu",
                ],
                [
                  "Dalam antrean",
                  "Pesanan sudah diterima dan siap mulai dibuat",
                  "Siapkan",
                ],
                [
                  "Sedang disiapkan",
                  "Pesanan sedang dimasak atau diracik oleh tim dapur/barista",
                  "Siap Saji",
                ],
                [
                  "Siap disajikan / diambil",
                  "Semua menu pada kartu sudah matang dan siap diserahkan",
                  "Diambil (untuk takeaway) atau Diantar (untuk makan di tempat)",
                ],
                [
                  "Selesai",
                  "Pesanan sudah diantar ke meja atau sudah diambil pelanggan",
                  "Tidak perlu tindakan lagi",
                ],
                [
                  "Dibatalkan",
                  "Pesanan dibatalkan dan tidak perlu dikerjakan lagi",
                  "Tidak ada",
                ],
              ],
            },
            {
              type: "paragraph",
              text: "Saat pesanan sudah Siap disajikan / diambil, pastikan Anda menekan tombol akhir yang tepat: tekan Diambil untuk pesanan bawa pulang, atau tekan Diantar untuk pesanan makan di meja. Memilih tombol yang sesuai membantu tim memantau pesanan mana yang benar-benar sudah sampai ke tangan pelanggan.",
            },
          ],
        },
        {
          id: "langkah-dapur",
          heading: "Langkah memproses satu kartu pesanan",
          blocks: [
            {
              type: "steps",
              title: "Dari Dalam antrean sampai Selesai",
              steps: [
                {
                  title: "Tekan Siapkan saat mulai memasak",
                  description:
                    "Pada kartu berstatus Dalam antrean, tekan Siapkan saat dapur atau barista benar-benar mulai mengerjakannya. Status akan berubah menjadi Sedang disiapkan sehingga Kasir tahu pesanan sedang diproses.",
                },
                {
                  title: "Tekan Siap Saji setelah semua item selesai",
                  description:
                    "Setelah seluruh makanan dan minuman di kartu itu selesai dibuat, tekan Siap Saji. Status berubah menjadi Siap disajikan / diambil sebagai tanda pesanan siap diserahkan.",
                },
                {
                  title: "Serahkan pesanan: tekan Diambil atau Diantar",
                  description:
                    "Untuk pesanan Takeaway, tekan Diambil saat pelanggan sudah menerimanya. Untuk pesanan meja, tekan Diantar saat pesanan diantarkan ke meja. Setelah itu status pesanan menjadi Selesai.",
                },
                {
                  title: "Tekan Muat Ulang bila tampilan terasa tertinggal",
                  description:
                    "Jika kartu belum berubah padahal rekan kerja sudah menekan tombol, klik Muat Ulang terlebih dahulu lalu cek status terbarunya sebelum menekan tombol lain.",
                },
              ],
            },
            {
              type: "comparison",
              leftTitle: "Takeaway / Bawa Pulang",
              rightTitle: "Makan di tempat (Meja)",
              rows: [
                {
                  topic: "Tombol penyerahan",
                  left: "Tekan Diambil → status menjadi Selesai",
                  right: "Tekan Diantar → status menjadi Selesai",
                },
                {
                  topic: "Cara penyerahan",
                  left: "Pelanggan mengambil pesanan di meja kasir atau konter ambil",
                  right: "Staf mengantarkan pesanan ke Meja {kode} ({area})",
                },
                {
                  topic: "Kenapa tidak boleh tertukar",
                  left: "Menekan Diantar bisa membuat tim mengira pesanan sudah diantar ke meja",
                  right: "Menekan Diambil bisa membuat tim mengira pesanan sudah diambil sendiri padahal belum sampai ke meja",
                },
              ],
            },
          ],
        },
        {
          id: "checklist-dapur",
          heading: "Checklist kerja tim dapur & barista",
          blocks: [
            {
              type: "checklist",
              title: "Kebiasaan baik di setiap kartu pesanan",
              items: [
                {
                  label: "Cek tujuan pesanan sebelum menekan tombol akhir",
                  detail: "Pastikan apakah kartu itu Takeaway (tekan Diambil) atau Meja (tekan Diantar).",
                },
                {
                  label: "Tekan Siapkan saat benar-benar mulai mengerjakan",
                  detail: "Membantu Kasir menjawab pelanggan dengan akurat jika ditanya status pesanannya.",
                },
                {
                  label: "Tekan Siap Saji hanya jika semua item di kartu sudah siap",
                  detail: "Jangan menekan Siap Saji jika masih ada menu di kartu yang belum selesai.",
                },
                {
                  label: "Jangan memasak kartu Menunggu pembayaran",
                  detail: "Untuk aturan Bayar di awal, tunggu sampai pembayaran selesai dan status berubah menjadi Dalam antrean.",
                },
                {
                  label: "Ragu apakah layar sudah terbaru? Tekan Muat Ulang",
                  detail: "Langkah paling aman saat jam ramai agar tidak salah menekan tombol.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Pesanan berstatus Dibatalkan tidak bisa dilanjutkan di dapur",
              body: "Kartu yang sudah Dibatalkan tidak bisa dimasak atau diubah lagi dari tab Dapur. Jika pelanggan berubah pikiran dan tetap ingin memesan, minta Kasir membuat pesanan baru di tab Kasir.",
            },
          ],
        },
      ],
    },
    "incoming-orders": {
      slug: "incoming-orders",
      track: "cashier-kitchen",
      locale: "id",
      title: "Pesanan Masuk: Terima & Tolak",
      summary:
        "Menerima atau menolak pesanan baru dari pelanggan serta menangani permintaan bantuan meja.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-orders",
      sections: [
        {
          id: "tab-pesanan-requested",
          heading: "Menjawab pesanan baru di tab Pesanan ({n})",
          blocks: [
            {
              type: "paragraph",
              text: "Pesanan yang dikirim pelanggan dari menu online akan masuk dengan status Pesanan baru di tab Pesanan ({n}). Angka di dalam kurung menunjukkan jumlah pesanan baru yang masih menunggu jawaban Anda. Selama belum diterima, dapur belum mulai memasak pesanan tersebut.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-orders",
              title: "Bagian tab Pesanan",
              caption:
                "Tab Pesanan menampilkan Pesanan baru yang perlu diterima atau ditolak. Di sebelahnya ada tab Staf untuk melihat Permintaan bantuan meja dari pelanggan yang sedang duduk.",
            },
            {
              type: "callout",
              tone: "tip",
              title: "Cek stok dan isi pesanan sebelum menekan Terima",
              body: "Baca daftar menu, jumlah porsi, dan tujuan meja atau takeaway sebelum menekan Terima pesanan. Jika bahan habis atau dapur sedang penuh, lebih baik tekan Tolak pesanan sejak awal agar pelanggan segera tahu.",
            },
          ],
        },
        {
          id: "terima-atau-tolak",
          heading: "Terima Pesanan atau Tolak Pesanan",
          blocks: [
            {
              type: "steps",
              title: "Langkah menanggapi satu pesanan masuk",
              steps: [
                {
                  title: "Buka tab Pesanan ({n}) dan periksa kartunya",
                  description:
                    "Baca item yang dipesan, catatan pelanggan, serta pilihan meja atau Takeaway agar tidak ada yang terlewat.",
                },
                {
                  title: "Jika bisa dikerjakan, tekan Terima pesanan",
                  description:
                    "Tekan Terima pesanan bila stok tersedia dan dapur siap memasak. Pesanan akan langsung masuk ke alur dapur (atau ke status Menunggu pembayaran bila outlet memakai aturan Bayar di awal).",
                },
                {
                  title: "Jika tidak bisa dikerjakan, tekan Tolak pesanan",
                  description:
                    "Tekan Tolak pesanan, lalu tuliskan Alasan penolakan (opsional) yang singkat dan sopan (misalnya “Menu habis” atau “Dapur sedang penuh”). Tekan Ya, tolak pesanan untuk mengonfirmasi, atau tekan Batal jika tidak jadi menolak.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Tuliskan alasan singkat saat menolak pesanan",
              body: "Walaupun kolom Alasan penolakan (opsional) boleh dikosongkan, menulis alasan singkat sangat membantu pelanggan mengerti mengapa pesanannya ditolak dan mencegah kebingungan di meja.",
              items: [
                "Contoh alasan yang jelas: “Stok ayam habis”, “Es kopi sedang kosong”, atau “Pesanan tutup sementara”.",
                "Tekan Ya, tolak pesanan hanya jika Anda sudah yakin menolak.",
                "Tekan Batal untuk menutup jendela konfirmasi tanpa mengubah pesanan.",
              ],
            },
            {
              type: "table",
              caption: "Dampak tombol Terima pesanan dan Tolak pesanan",
              headers: ["Tindakan", "Yang terjadi pada pelanggan", "Yang terjadi di dapur & stok"],
              rows: [
                [
                  "Terima pesanan",
                  "Pelanggan mendapat kepastian bahwa pesanan diterima",
                  "Pesanan masuk ke antrean dapur dan siap dikerjakan",
                ],
                [
                  "Ya, tolak pesanan",
                  "Pelanggan diberi tahu bahwa pesanan tidak dapat dipenuhi",
                  "Pesanan tidak masuk ke dapur dan bahan tidak terpakai",
                ],
                [
                  "Batal pada dialog penolakan",
                  "Belum ada jawaban terkirim; status tetap Pesanan baru",
                  "Pesanan masih menunggu keputusan Anda di tab Pesanan",
                ],
              ],
            },
          ],
        },
        {
          id: "permintaan-bantuan-meja",
          heading: "Tab Staf: Permintaan Bantuan Meja",
          blocks: [
            {
              type: "paragraph",
              text: "Selain mengirim pesanan, pelanggan yang duduk di meja juga bisa mengirim Permintaan bantuan meja. Semua panggilan ini muncul di tab Staf agar tim bisa segera menghampiri meja yang membutuhkan bantuan.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Panggil staf",
                  description: "Pelanggan meminta staf datang ke meja. Segera hampiri meja dan tanyakan keperluannya.",
                },
                {
                  title: "Minta tagihan",
                  description: "Pelanggan siap membayar. Siapkan tagihan meja tersebut dan lanjutkan pembayaran di tab Tagihan.",
                },
                {
                  title: "Minta alat makan",
                  description: "Antarkan sendok, garpu, sumpit, atau tisu tambahan ke meja pelanggan.",
                },
                {
                  title: "Bungkus sisa makanan",
                  description: "Siapkan wadah atau kantong bawa pulang untuk sisa makanan pelanggan di meja.",
                },
                {
                  title: "Kendala pesanan",
                  description: "Ada keluhan atau masalah pada pesanan meja. Dengarkan dengan baik, bantu selesaikan, atau panggil Manajer bila perlu.",
                },
                {
                  title: "Tangani lalu Tandai selesai",
                  description: "Tekan Tangani agar rekan lain tahu Anda yang berangkat ke meja, lalu tekan Tandai selesai setelah kebutuhan pelanggan beres.",
                },
              ],
            },
            {
              type: "steps",
              title: "Cara menangani permintaan bantuan meja",
              steps: [
                {
                  title: "Cek jenis permintaan di tab Staf",
                  description:
                    "Lihat nomor meja dan jenis kebutuhannya (Panggil staf, Minta tagihan, Minta alat makan, Bungkus sisa makanan, atau Kendala pesanan).",
                },
                {
                  title: "Tekan Tangani sebelum menuju meja",
                  description:
                    "Menekan Tangani memberi tahu rekan satu tim bahwa permintaan itu sudah ada yang mengurus sehingga tidak ada dua staf datang bersamaan.",
                },
                {
                  title: "Selesaikan bantuan, lalu tekan Tandai selesai",
                  description:
                    "Tekan Tandai selesai hanya setelah Anda benar-benar selesai membantu pelanggan di meja.",
                },
              ],
            },
          ],
        },
        {
          id: "checklist-pesanan-masuk",
          heading: "Checklist menjawab pesanan masuk",
          blocks: [
            {
              type: "checklist",
              title: "Kebiasaan baik sebelum jam ramai",
              items: [
                {
                  label: "Pantau angka di tab Pesanan ({n})",
                  detail: "Jawab setiap Pesanan baru dengan Terima pesanan atau Tolak pesanan agar pelanggan tidak menunggu lama.",
                },
                {
                  label: "Tulis alasan yang jelas bila menolak pesanan",
                  detail: "Isi Alasan penolakan (opsional) dengan singkat agar pelanggan paham alasannya.",
                },
                {
                  label: "Pastikan pilihan saat konfirmasi penolakan",
                  detail: "Ya, tolak pesanan akan menolak pesanan; Batal akan membatalkan dialog saja.",
                },
                {
                  label: "Jaga tab Staf tetap bersih",
                  detail: "Tekan Tangani, bantu pelanggan di meja, lalu tekan Tandai selesai.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Jangan biarkan Pesanan baru menggantung",
              body: "Pesanan baru yang terlalu lama tidak dijawab membuat pelanggan menunggu tanpa kepastian. Jika tiba-tiba tidak ada pesanan masuk sama sekali padahal outlet sedang ramai, cek apakah outlet sedang mengaktifkan Pesanan sementara dijeda (lihat panduan Troubleshooting Operasional Harian).",
            },
          ],
        },
      ],
    },
    "bills-payments-cancellations": {
      slug: "bills-payments-cancellations",
      track: "cashier-kitchen",
      locale: "id",
      title: "Tagihan, Pembayaran & Pembatalan",
      summary:
        "Mengecek tagihan terbuka, menerima pembayaran, dan prosedur pembatalan item.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-shift-close",
      sections: [
        {
          id: "tab-tagihan",
          heading: "Cara membaca tab Tagihan",
          blocks: [
            {
              type: "paragraph",
              text: "Tab Tagihan menampilkan semua tagihan pelanggan yang belum lunas (terutama pada outlet yang memakai aturan Bayar di akhir). Tab ini dapat dibuka oleh Pemilik, Admin, Manajer, dan Kasir. Setiap baris menampilkan {pelanggan} · {meja/Takeaway} beserta angka Sisa: Rp… yang harus dibayar. Selalu baca angka di layar dan jangan menagih dari ingatan.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-shift-close",
              title: "Tagihan terbuka dan hubungannya dengan tutup shift",
              caption:
                "Tagihan yang belum lunas saat pergantian shift perlu diserahkan dengan jelas ke shift berikutnya. Semua pembayaran tunai dari tagihan yang lunas otomatis tercatat di panel Shift Kasir.",
            },
            {
              type: "table",
              caption: "Bagian pada satu baris tagihan",
              headers: ["Bagian baris", "Contoh tampilan", "Artinya bagi Kasir"],
              rows: [
                [
                  "{pelanggan}",
                  "Nama pelanggan, atau Tamu Kasir bila tanpa nama",
                  "Nama yang tertera pada tagihan dan struk",
                ],
                [
                  "{meja/Takeaway}",
                  "Nomor meja atau Takeaway / Bawa Pulang",
                  "Asal pesanan agar tagihan antar-meja tidak tertukar",
                ],
                [
                  "Sisa: Rp…",
                  "Jumlah tagihan yang masih harus dibayar",
                  "Nominal pasti yang perlu disebutkan ke pelanggan sebelum menerima pembayaran",
                ],
                [
                  "Terima Tunai & Cetak Struk",
                  "Tombol pembayaran tunai pada baris tagihan",
                  "Mencatat pembayaran tunai lunas dan langsung mencetak struk",
                ],
              ],
            },
          ],
        },
        {
          id: "terima-pembayaran-tunai",
          heading: "Terima Tunai & Cetak Struk",
          blocks: [
            {
              type: "steps",
              title: "Langkah menerima pembayaran tunai",
              steps: [
                {
                  title: "Pastikan shift kasir sudah terbuka",
                  description:
                    "Pembayaran tunai hanya bisa diproses bila shift sudah terbuka. Jika pemberitahuan Shift Belum Dibuka masih tampil, buka shift dulu dengan memasukkan Modal kas awal.",
                },
                {
                  title: "Buka tagihan dan sebutkan angka Sisa: Rp…",
                  description:
                    "Pastikan {pelanggan} · {meja/Takeaway} sesuai dengan pelanggan di depan Anda, lalu bacakan nominal Sisa: Rp… sebelum menerima uang.",
                },
                {
                  title: "Tekan Terima Tunai & Cetak Struk",
                  description:
                    "Setelah uang diterima, tekan Terima Tunai & Cetak Struk untuk mencatat pelunasan dan mencetak struk. Serahkan struk beserta kembalian yang sudah dihitung dengan teliti.",
                },
                {
                  title: "Cek sisa tagihan lainnya",
                  description:
                    "Tagihan yang sudah lunas akan keluar dari daftar tagihan aktif. Tagihan yang masih memiliki Sisa: Rp… tetap berada di daftar Tagihan terbuka hingga dibayar.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Jangan menerima uang tunai sebelum shift dibuka",
              body: "Uang tunai yang diterima sebelum menekan Buka Shift Kasir tidak akan masuk ke perhitungan Kas diharapkan, sehingga dapat menyebabkan selisih saat tutup shift.",
            },
          ],
        },
        {
          id: "pembatalan-item-refund",
          heading: "Batalkan Item: Khusus Pemilik, Admin, dan Manajer",
          blocks: [
            {
              type: "paragraph",
              text: "Pembatalan item dan pengembalian dana mengubah total tagihan serta catatan kas outlet. Oleh karena itu, tombol Batalkan item hanya bisa digunakan oleh Pemilik, Admin, dan Manajer. Kasir dan Dapur tidak dapat membatalkan item sendiri. Jika pelanggan meminta pembatalan, panggil Manajer terlebih dahulu dan jangan menjanjikan pengembalian dana dari meja kasir.",
            },
            {
              type: "steps",
              title: "Prosedur pembatalan item",
              steps: [
                {
                  title: "Panggil Pemilik, Admin, atau Manajer",
                  description:
                    "Hanya ketiga peran ini yang memiliki akses untuk membuka tombol Batalkan item. Kasir dan Dapur cukup menjelaskan situasinya kepada Manajer.",
                },
                {
                  title: "Pilih item yang akan dibatalkan",
                  description:
                    "Tekan Batalkan item pada menu yang benar-benar batal. Pastikan menu tersebut belum disajikan atau sudah diperiksa oleh Manajer.",
                },
                {
                  title: "Isi Alasan pembatalan (wajib), lalu konfirmasi",
                  description:
                    "Tuliskan alasan yang jelas di kolom Alasan pembatalan (wajib), lalu tekan Ya, batalkan item. Pembatalan tidak dapat dilanjutkan jika alasan masih kosong.",
                },
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Nilai item otomatis mengurangi tagihan",
              body: "Setelah pembatalan dikonfirmasi, harga item tersebut otomatis dikurangi dari tagihan pelanggan sehingga nominal Sisa: Rp… langsung menyesuaikan.",
              items: [
                "Pemilik, Admin, dan Manajer: dapat membatalkan item dengan mengisi alasan wajib.",
                "Kasir dan Dapur: tidak dapat membatalkan item atau memproses pengembalian dana.",
                "Setelah dibatalkan, bacakan ulang angka Sisa: Rp… terbaru kepada pelanggan sebelum menerima pembayaran.",
              ],
            },
          ],
        },
        {
          id: "checklist-tagihan",
          heading: "Checklist sebelum menerima pembayaran",
          blocks: [
            {
              type: "comparison",
              leftTitle: "Bisa dilakukan Kasir",
              rightTitle: "Perlu persetujuan Manajer",
              rows: [
                {
                  topic: "Melihat tagihan & menerima bayar",
                  left: "Pemilik, Admin, Manajer, dan Kasir dapat membuka tab Tagihan dan menekan Terima Tunai & Cetak Struk saat shift terbuka",
                  right: "Tidak perlu eskalasi",
                },
                {
                  topic: "Batalkan item & pengembalian dana",
                  left: "Tidak tersedia untuk Kasir dan Dapur",
                  right: "Khusus Pemilik, Admin, dan Manajer dengan Alasan pembatalan (wajib)",
                },
                {
                  topic: "Perubahan pada tagihan",
                  left: "Pembayaran mengurangi Sisa: Rp… sampai tagihan lunas",
                  right: "Pembatalan item mengurangi nominal Sisa: Rp… sesuai harga item yang dibatalkan",
                },
              ],
            },
            {
              type: "checklist",
              title: "Sebelum menyelesaikan transaksi di meja kasir",
              items: [
                {
                  label: "Status Shift: Terbuka tampil di bagian atas layar",
                  detail: "Tanpa shift terbuka, pembayaran tunai belum boleh diterima.",
                },
                {
                  label: "Nama pelanggan, meja, dan Sisa: Rp… sudah cocok",
                  detail: "Selalu sebutkan nominal dari layar, bukan dari ingatan.",
                },
                {
                  label: "Pembatalan item hanya dilakukan Pemilik, Admin, atau Manajer",
                  detail: "Pastikan Alasan pembatalan (wajib) sudah diisi sebelum menekan Ya, batalkan item.",
                },
                {
                  label: "Struk dan kembalian diserahkan dengan benar",
                  detail: "Hitung ulang kembalian dari uang tunai yang benar-benar diterima.",
                },
              ],
            },
          ],
        },
      ],
    },
    "close-shift-reconciliation": {
      slug: "close-shift-reconciliation",
      track: "cashier-kitchen",
      locale: "id",
      title: "Tutup Shift & Rekonsiliasi Kas",
      summary:
        "Hitung uang fisik di laci, periksa selisih, dan tutup shift kasir dengan rapi.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-rekap",
      sections: [
        {
          id: "tutup-shift-kasir",
          heading: "Menutup shift di panel Shift Kasir",
          blocks: [
            {
              type: "paragraph",
              text: "Menu Tutup Shift Kasir ada di dalam panel Shift Kasir. Aplikasi akan membandingkan Kas diharapkan dengan Uang tunai terhitung (Rp) yang Anda hitung langsung dari laci kas. Angka Kas diharapkan dihitung otomatis dari Modal kas awal ditambah Penerimaan tunai shift ini.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-shift-close",
              title: "Bagian layar tutup shift",
              caption:
                "Kas diharapkan berasal dari Modal kas awal ditambah Penerimaan tunai shift ini. Uang tunai terhitung adalah uang fisik di laci, dan perbedaan keduanya disebut Selisih.",
            },
            {
              type: "steps",
              title: "Langkah menutup shift kasir",
              steps: [
                {
                  title: "Cek daftar Tagihan terbuka",
                  description:
                    "Periksa apakah masih ada Tagihan terbuka. Selesaikan tagihan yang sudah siap dibayar, atau catat dengan jelas tagihan meja mana yang diserahkan ke shift berikutnya.",
                },
                {
                  title: "Hitung uang fisik di laci kas",
                  description:
                    "Pisahkan uang menurut pecahannya lalu jumlahkan semuanya. Angka hasil hitungan fisik inilah yang dimasukkan ke kolom Uang tunai terhitung (Rp). Jangan memakai angka kira-kira.",
                },
                {
                  title: "Buka Tutup Shift Kasir dan masukkan hasil hitungan",
                  description:
                    "Ketik jumlah uang fisik Anda di kolom Uang tunai terhitung (Rp). Layar akan langsung membandingkannya dengan Kas diharapkan.",
                },
                {
                  title: "Periksa angka Selisih sebelum menekan tombol tutup",
                  description:
                    "Jika Selisih bernilai nol, artinya kas cocok dan shift bisa langsung ditutup. Jika Selisih tidak nol, Anda wajib mengisi alasan penjelasannya sebelum menutup shift.",
                },
              ],
            },
          ],
        },
        {
          id: "selisih-wajib-alasan",
          heading: "Bila ada Selisih, wajib tulis catatan",
          blocks: [
            {
              type: "callout",
              tone: "warning",
              title: "Alasan selisih / catatan tutup shift wajib diisi bila Selisih ≠ 0",
              body: "Jika Kas diharapkan berbeda dengan Uang tunai terhitung (Rp), penyebabnya biasanya adalah salah hitung, keliru memberi kembalian, pembayaran yang lupa dicatat, atau uang laci terpakai untuk kebutuhan darurat outlet. Tuliskan Alasan selisih / catatan tutup shift secara jelas agar Pemilik dan Manajer mudah menelusurinya.",
              items: [
                "Hitung ulang uang di laci sekali lagi sebelum menulis alasan.",
                "Periksa Tagihan terbuka dan riwayat pembayaran tunai jika ada transaksi yang belum tercatat.",
                "Tulis keterangan yang jelas (misalnya “Beli es batu Rp15.000, nota di laci”), jangan hanya menulis “selisih kas”.",
              ],
            },
            {
              type: "table",
              caption: "Arti angka-angka saat tutup shift",
              headers: ["Istilah di layar", "Asalnya", "Cara membacanya"],
              rows: [
                [
                  "Modal kas awal",
                  "Uang modal yang dicatat saat Buka Shift Kasir",
                  "Saldo awal di laci kas sebelum menerima transaksi",
                ],
                [
                  "Penerimaan tunai shift ini",
                  "Total pembayaran tunai yang masuk selama shift",
                  "Penjualan tunai yang menambah isi laci",
                ],
                [
                  "Kas diharapkan",
                  "Modal kas awal + Penerimaan tunai shift ini",
                  "Total uang yang seharusnya ada di dalam laci",
                ],
                [
                  "Uang tunai terhitung (Rp)",
                  "Hasil hitungan fisik uang di laci saat akhir shift",
                  "Jumlah uang nyata yang ada di tangan Anda",
                ],
                [
                  "Selisih",
                  "Perbandingan Kas diharapkan dengan Uang tunai terhitung (Rp)",
                  "Nol berarti cocok; jika tidak nol, wajib mengisi catatan alasan",
                ],
              ],
            },
          ],
        },
        {
          id: "rekap-dan-serah-terima",
          heading: "Rekap Shift, Ringkasan Harian, dan Serah Terima",
          blocks: [
            {
              type: "visual",
              visualId: "pos-anatomy-rekap",
              title: "Bagian Rekap Shift dan Ringkasan Harian",
              caption:
                "Setelah menekan Tutup Shift Kasir, cek Rekap Shift dan Ringkasan Harian untuk memastikan penjualan, penerimaan tunai, tagihan terbuka, dan catatan selisih sudah tercatat rapi.",
            },
            {
              type: "paragraph",
              text: "Setelah shift ditutup, buka Rekap Shift dan Ringkasan Harian. Gunakan angka pada layar rekap tersebut sebagai bahan serah terima kepada Kasir shift berikutnya, Manajer, atau Pemilik.",
            },
            {
              type: "checklist",
              title: "Checklist serah terima tutup shift",
              items: [
                {
                  label: "Tagihan terbuka sudah beres atau dicatat serah terimanya",
                  detail: "Sebutkan {pelanggan} · {meja/Takeaway} dan nominal Sisa: Rp… untuk setiap tagihan yang diteruskan ke shift berikutnya.",
                },
                {
                  label: "Uang tunai terhitung (Rp) diisi sesuai hitungan asli",
                  detail: "Masukkan hasil hitung laci yang sebenarnya, bukan menyalin angka Kas diharapkan.",
                },
                {
                  label: "Catatan alasan terisi jelas jika Selisih ≠ 0",
                  detail: "Tuliskan alasan spesifik di Alasan selisih / catatan tutup shift agar mudah diperiksa Pemilik atau Manajer.",
                },
                {
                  label: "Rekap Shift dan Ringkasan Harian sudah dicek",
                  detail: "Pastikan total penjualan dan penerimaan tunai sudah sesuai.",
                },
                {
                  label: "Laci kas diserahkan dengan jumlah modal yang jelas",
                  detail: "Kasir shift berikutnya dapat langsung membuka shift dengan Modal kas awal yang akurat.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Jangan menyalin angka Kas diharapkan agar terlihat cocok",
              body: "Menulis angka yang jujur beserta alasan yang jelas jauh lebih membantu Pemilik dan Manajer daripada menyalin angka Kas diharapkan. Jika selisih disembunyikan, uang laci pada shift berikutnya akan tetap kurang atau lebih dan menjadi makin sulit dilacak.",
            },
          ],
        },
      ],
    },
    "daily-troubleshooting": {
      slug: "daily-troubleshooting",
      track: "cashier-kitchen",
      locale: "id",
      title: "Troubleshooting Operasional Harian",
      summary:
        "Solusi cepat saat pembayaran tunai terkunci, pesanan berhenti masuk, notifikasi tidak berbunyi, atau gagal masuk.",
      readingTimeMinutes: 8,
      lastUpdated: "2026-12-08",
      leadVisual: "troubleshooting-decision-tree",
      sections: [
        {
          id: "pohon-keputusan",
          heading: "Kenali kendala dari gejala di layar",
          blocks: [
            {
              type: "paragraph",
              text: "Kendala harian di meja kasir dan dapur hampir selalu berasal dari lima hal: shift kasir belum dibuka, outlet sedang mengaktifkan Pesanan sementara dijeda, notifikasi mati, sesi akun habis atau terkunci, atau layar belum diperbarui. Cek gejalanya dulu agar penanganannya cepat dan tepat.",
            },
            {
              type: "visual",
              visualId: "troubleshooting-decision-tree",
              title: "Panduan cepat memilih solusi",
              caption:
                "Pembayaran tunai terkunci, pesanan berhenti masuk, notifikasi tidak berbunyi, gagal masuk akun, dan layar belum berubah. Setiap gejala memiliki langkah perbaikan masing-masing.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Pembayaran tunai terkunci",
                  description: "Muncul pemberitahuan Shift Belum Dibuka: buka shift kasir dulu sebelum menerima uang tunai.",
                },
                {
                  title: "Pesanan online berhenti masuk",
                  description: "Outlet kemungkinan sedang mengaktifkan Pesanan sementara dijeda sehingga pelanggan tidak bisa mengirim pesanan baru.",
                },
                {
                  title: "Notifikasi tidak berbunyi",
                  description: "Izin notifikasi atau volume HP/komputer mati, atau aplikasi Desktop Windows sedang tertutup.",
                },
                {
                  title: "Gagal masuk atau terkunci",
                  description: "Sesi akun sudah habis atau kunci sidik jari/wajah gagal; ulangi masuk dari tombol Masuk.",
                },
                {
                  title: "Pesanan baru belum muncul",
                  description: "Layar belum diperbarui atau internet terputus; cek koneksi lalu tekan Muat Ulang.",
                },
                {
                  title: "Masih terkendala?",
                  description: "Catat gejala yang terlihat, jam kejadian, nama outlet, dan langkah yang sudah dicoba, lalu laporkan ke Pemilik atau Manajer.",
                },
              ],
            },
          ],
        },
        {
          id: "lima-insiden-harian",
          heading: "Lima kendala harian dan cara mengatasinya",
          blocks: [
            {
              type: "steps",
              title: "Langkah perbaikan cepat untuk lima kendala utama",
              steps: [
                {
                  title: "Pembayaran tunai tidak bisa ditekan",
                  description:
                    "Gejala: muncul pemberitahuan Shift Belum Dibuka. Solusi: hitung uang di laci, masukkan Modal kas awal, lalu klik Buka Shift Kasir (oleh Pemilik, Admin, Manajer, atau Kasir). Tunggu hingga status berubah menjadi Shift: Terbuka sebelum menerima uang tunai.",
                },
                {
                  title: "Pesanan online berhenti masuk atau tombol pesanan tidak bisa ditekan",
                  description:
                    "Gejala: outlet sedang ramai tetapi tab Pesanan ({n}) tidak bertambah, atau pelanggan melapor tidak bisa memesan. Solusi: cek apakah outlet sedang dalam kondisi Pesanan sementara dijeda. Minta Pemilik atau Manajer mengecek pengaturan penerimaan pesanan outlet dan menyalakannya kembali bila outlet siap menerima pesanan.",
                },
                {
                  title: "Notifikasi pesanan tidak berbunyi",
                  description:
                    "Cek sesuai perangkat Anda. Di HP Android: pastikan izin notifikasi aplikasi aktif, volume HP tidak dalam mode senyap, dan tombol Aktifkan notifikasi pesanan di panel Perangkat dan pembaruan menyala untuk outlet ini. Di komputer Windows: pastikan volume komputer menyala, tombol Aktifkan notifikasi saat aplikasi terbuka menyala, dan aplikasi POS tetap terbuka (tidak ditutup).",
                },
                {
                  title: "Gagal masuk atau kunci sidik jari/wajah ditolak",
                  description:
                    "Gejala: aplikasi meminta masuk ulang atau sidik jari/wajah tidak terbaca. Solusi: tekan tombol Masuk dan ulangi proses masuk dengan email dan kata sandi atau akun Google Anda. Jika HP akan dipinjam rekan lain atau hilang, gunakan Akhiri sesi di perangkat ini.",
                },
                {
                  title: "Pesanan baru belum muncul atau layar belum berubah",
                  description:
                    "Gejala: kartu pesanan di tab Dapur atau Pesanan terasa tidak bergerak saat jam sibuk. Solusi: cek koneksi Wi-Fi atau internet perangkat, lalu klik Muat Ulang. Tunggu tampilan terbaru muncul sebelum menekan Siapkan, Terima pesanan, atau tombol pembayaran.",
                },
              ],
            },
          ],
        },
        {
          id: "bandingkan-gejala",
          heading: "Membedakan gejala yang mirip",
          blocks: [
            {
              type: "comparison",
              leftTitle: "Jika gejalanya seperti ini…",
              rightTitle: "Jangan tertukar dengan hal ini",
              rows: [
                {
                  topic: "Tunai tidak bisa diterima",
                  left: "Pemberitahuan Shift Belum Dibuka tampil dan status belum Shift: Terbuka",
                  right: "Layar Dapur belum berubah? Itu cukup diatasi dengan klik Muat Ulang",
                },
                {
                  topic: "Pesanan online tiba-tiba sepi",
                  left: "Tab Pesanan ({n}) tidak bertambah karena outlet mengaktifkan Pesanan sementara dijeda",
                  right: "Layar tab Pesanan hanya belum diperbarui? Cek internet lalu klik Muat Ulang dulu",
                },
                {
                  topic: "Tidak ada bunyi saat pesanan masuk",
                  left: "Izin notifikasi mati, HP/komputer mode senyap, atau aplikasi Windows tertutup",
                  right: "Pesanan sebenarnya masuk tetapi tidak terlihat? Buka tab Pesanan lalu tekan Muat Ulang",
                },
                {
                  topic: "Tidak bisa masuk ke POS",
                  left: "Sesi habis atau sidik jari/wajah ditolak; ulangi dari tombol Masuk",
                  right: "Selesaikan proses masuk akun terlebih dahulu sebelum membuka shift",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Cek gejalanya dulu sebelum menekan tombol berulang kali",
              body: "Kondisi Pesanan sementara dijeda, layar yang belum dimuat ulang, dan notifikasi yang mati bisa terasa sama karena tidak ada pesanan baru yang terdengar. Menekan tombol berkali-kali pada kartu lama berisiko menimbulkan kesalahan. Ikuti langkah pengecekan di atas satu per satu.",
            },
          ],
        },
        {
          id: "checklist-eskalasi",
          heading: "Checklist sebelum melapor ke Pemilik atau Manajer",
          blocks: [
            {
              type: "checklist",
              title: "Pengecekan cepat sebelum jam sibuk",
              items: [
                {
                  label: "Status Shift: Terbuka sudah tampil di atas layar",
                  detail: "Jika pembayaran tunai terkunci, pastikan shift sudah dibuka dengan Modal kas awal.",
                },
                {
                  label: "Outlet tidak sedang dalam status Pesanan sementara dijeda",
                  detail: "Minta Pemilik atau Manajer mengecek pengaturan penerimaan pesanan jika pesanan online berhenti masuk.",
                },
                {
                  label: "Notifikasi dan volume perangkat sudah dicek",
                  detail: "Android: izin notifikasi & Aktifkan notifikasi pesanan menyala. Windows: aplikasi tetap terbuka dan volume aktif.",
                },
                {
                  label: "Akun bisa masuk kembali dengan normal",
                  detail: "Jika gagal masuk atau sesi habis, ulangi masuk lewat tombol Masuk dengan email atau Google.",
                },
                {
                  label: "Koneksi internet lancar dan Muat Ulang sudah ditekan",
                  detail: "Coba Muat Ulang di tab Dapur dan tab Pesanan sebelum melaporkan layar macet.",
                },
                {
                  label: "Catatan kendala siap disampaikan",
                  detail: "Sertakan gejala yang muncul, jam kejadian, nama outlet, dan langkah yang sudah dicoba.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Ringkasan cepat satu gejala, satu cek pertama",
              body: "Tunai terkunci: cek shift kasir. Pesanan berhenti masuk: cek apakah Pesanan sementara dijeda aktif. Tidak ada bunyi: cek izin notifikasi, volume, dan pastikan aplikasi Windows terbuka. Gagal masuk: ulangi dari tombol Masuk. Layar belum berubah: cek internet lalu tekan Muat Ulang.",
            },
          ],
        },
      ],
    },
  },
  en: {
    "install-and-sign-in": {
      slug: "install-and-sign-in",
      track: "cashier-kitchen",
      locale: "en",
      title: "Install & Sign In (Web, Android, Desktop)",
      summary:
        "Open the POS via web browser, Android app, or Windows desktop app.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "install-channels",
      sections: [
        {
          id: "three-install-paths",
          heading: "Three ways to open the Tampiloka POS",
          blocks: [
            {
              type: "paragraph",
              text: "Tampiloka POS works on Web (Browser), the Android App, and the Windows Desktop App using the same account, Bisnis, Layanan, and Outlet. Pick the option that best fits your cashier counter or kitchen device.",
            },
            {
              type: "visual",
              visualId: "install-channels",
              title: "Three ways to open the POS",
              caption:
                "Open the web version directly in a browser, or install the Android or Windows Desktop app from the official link shared by the Tampiloka team or outlet Owner.",
            },
            {
              type: "table",
              caption: "Compare the three ways to open the POS",
              headers: ["Option", "How to install / open", "How to sign in", "Updates"],
              rows: [
                [
                  "Web (Browser)",
                  "Open https://app.tampiloka.site directly in your browser",
                  "Click Masuk, then sign in with email and password or Google",
                  "Always up to date automatically every time you open the page",
                ],
                [
                  "Android App",
                  "Download and install from the official link shared by the Tampiloka team or outlet Owner",
                  "Tap Masuk in the app, then sign in with email and password or Google",
                  "Download and install the latest version from the official link when an update is announced",
                ],
                [
                  "Windows Desktop App",
                  "Download and run the official installer shared by the Tampiloka team or outlet Owner",
                  "Sign in with email and password or Google, then select your outlet",
                  "Updates appear inside the app and can be installed with a click",
                ],
              ],
            },
          ],
        },
        {
          id: "sign-in-on-web",
          heading: "Signing In on the Web (Browser)",
          blocks: [
            {
              type: "paragraph",
              text: "The web option is the fastest choice for shared cashier computers. Nothing needs to be installed, and the browser always loads the newest version automatically.",
            },
            {
              type: "steps",
              title: "Web sign-in steps",
              steps: [
                {
                  title: "Open the Tampiloka POS page",
                  description:
                    "Go to https://app.tampiloka.site in your computer or tablet browser.",
                },
                {
                  title: "Click Masuk",
                  description:
                    "Select \"Masuk\" to open the Tampiloka sign-in page.",
                },
                {
                  title: "Sign in with email or Google",
                  description:
                    "Enter your Tampiloka email and password, or continue with Google if your account is linked to Google.",
                },
                {
                  title: "Choose your outlet",
                  description:
                    "If you work at more than one outlet, the screen will ask you to pick Bisnis, Layanan, and Outlet. Double-check the outlet before opening your shift.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Use the web on shared cashier computers",
              body: "When several cashiers share one computer across shifts, using the browser keeps handovers quick. Sign out when your shift ends so the next cashier can sign in with their own account.",
            },
          ],
        },
        {
          id: "sign-in-on-android-apk",
          heading: "Android App: install, fingerprint/face lock, and notifications",
          blocks: [
            {
              type: "paragraph",
              text: "The Android app is ideal for phones or tablets used to accept orders or watch the kitchen queue. Always download the app from the official link shared by the Tampiloka team or your outlet Owner.",
            },
            {
              type: "steps",
              title: "Install and sign in on Android",
              steps: [
                {
                  title: "Download and install from the official link",
                  description:
                    "Open the official link shared by the Tampiloka team or outlet Owner, download the app file, and follow the on-screen installation prompts on your phone.",
                },
                {
                  title: "Sign in with email or Google",
                  description:
                    "Open the app, tap \"Masuk\", and complete sign-in using your email and password or Google account. Once done, you will return to the app automatically.",
                },
                {
                  title: "Turn on fingerprint or face lock (optional)",
                  description:
                    "If you want faster unlock without retyping your password, turn on \"Buka dengan biometrik\". Use \"Kunci sesi\" when stepping away briefly, and use \"Akhiri sesi di perangkat ini\" before handing the phone to someone else or if the phone is lost.",
                },
                {
                  title: "Allow order notifications",
                  description:
                    "Open the \"Perangkat dan pembaruan\" panel, turn on \"Aktifkan notifikasi pesanan\", and allow notifications on your phone so an alert sounds whenever a new order arrives. Enable it only for the outlet you are monitoring.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Updating the Android app",
              body: "When the Tampiloka team or outlet Owner shares a newer version, download and install it from the official link. Installing an update will not erase your outlet data.",
              items: [
                "Only download from the official link provided by the Tampiloka team or outlet Owner.",
                "Never install app files from unknown sources.",
                "Let the Owner or Manager know if a device is running an older version.",
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Fingerprint/face lock only protects the device screen",
              body: "Fingerprint or face lock keeps others from casually opening the POS on your phone. It does not open a cashier shift or change staff permissions. Cashiers still open their shift at the start of work and close it when finished.",
            },
          ],
        },
        {
          id: "sign-in-on-windows-desktop",
          heading: "Windows Desktop App: install and easy updates",
          blocks: [
            {
              type: "paragraph",
              text: "The Windows Desktop App is built for cashier counter computers that stay on all day. Once installed, simply open the Tampiloka icon on your desktop each shift.",
            },
            {
              type: "steps",
              title: "Install, sign in, and update on Windows",
              steps: [
                {
                  title: "Install from the official installer",
                  description:
                    "Run the official installer shared by the Tampiloka team or outlet Owner. Open the app, sign in with your Tampiloka account, and choose your outlet.",
                },
                {
                  title: "Update directly inside the app",
                  description:
                    "Open the update menu and click \"Periksa pembaruan\". When a new version is available, a prompt appears and you can install it right away.",
                },
                {
                  title: "Turn on order notifications at the counter",
                  description:
                    "On computers used to watch incoming orders, turn on \"Aktifkan notifikasi saat aplikasi terbuka\" and make sure the computer volume is turned up.",
                },
              ],
            },
            {
              type: "comparison",
              leftTitle: "Android App",
              rightTitle: "Windows Desktop App",
              leftBadge: "Phones & Tablets",
              rightBadge: "Cashier PC",
              rows: [
                {
                  topic: "Order alert sounds",
                  left: "Can still ring even when the screen is off or the app is closed, as long as notification permission and phone volume are on",
                  right: "Rings while the POS app stays open and computer volume is turned on",
                },
                {
                  topic: "App updates",
                  left: "Download and install the newest version from the official link when available",
                  right: "Appears inside the app or via \"Periksa pembaruan\", ready to install",
                },
                {
                  topic: "Quick screen lock",
                  left: "Supports fingerprint or face lock (\"Buka dengan biometrik\") and \"Kunci sesi\"",
                  right: "Lock the computer via Windows when stepping away from the counter",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Keep the Windows app open during service",
              body: "Desktop notifications only sound while the POS app is open. If the computer is turned off or the app is closed, rely on an Android phone with notifications enabled or keep the POS open in a web browser.",
            },
          ],
        },
        {
          id: "checklist-before-first-shift",
          heading: "Checklist Before Your First Shift",
          blocks: [
            {
              type: "checklist",
              title: "Before you take the first order",
              items: [
                {
                  label: "Signed in to the right outlet",
                  detail: "If you have access to more than one outlet, confirm the outlet name on screen matches where you are working today.",
                },
                {
                  label: "Notifications and device volume are on",
                  detail: "Android: enable \"Aktifkan notifikasi pesanan\" and check phone volume. Windows Desktop: enable \"Aktifkan notifikasi saat aplikasi terbuka\" and keep the app open.",
                },
                {
                  label: "Fingerprint/face lock enabled on personal phones",
                  detail: "Turn on \"Buka dengan biometrik\" for quick access, and use \"Akhiri sesi di perangkat ini\" before handing the phone to someone else.",
                },
                {
                  label: "Running the latest app version",
                  detail: "Web is always up to date. On Android and Windows Desktop, make sure no pending updates are missed.",
                },
                {
                  label: "Ready to open the shift",
                  detail: "Continue to Open Shift & Cashier Transactions. Cash payments can only be accepted after the shift is open.",
                },
              ],
            },
          ],
        },
      ],
    },
    "open-shift-cashier": {
      slug: "open-shift-cashier",
      track: "cashier-kitchen",
      locale: "en",
      title: "Open Shift & Cashier Transactions",
      summary:
        "Open a shift with starting drawer cash and record customer orders at the cashier.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-cashier",
      sections: [
        {
          id: "shift-first-rule",
          heading: "Open the shift before taking cash",
          blocks: [
            {
              type: "paragraph",
              text: "Cash payments stay locked until the cashier shift is open. When you open a shift, you record the starting cash in the drawer (\"Modal kas awal\"). That starting figure lets the app automatically calculate how much cash should be in the drawer when you close the shift.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-cashier",
              title: "Parts of the cashier screen",
              caption:
                "The Kasir tab holds menu search, Keranjang Kasir, the Takeaway or table choice, and Buat pesanan. The shift badge at the top shows whether the shift is open.",
            },
            {
              type: "callout",
              tone: "warning",
              title: "Shift Belum Dibuka: pembayaran tunai tidak dapat diterima sebelum shift kasir dibuka.",
              body: "If this banner appears, do not accept cash yet. Open the cashier shift first by following the steps below.",
            },
          ],
        },
        {
          id: "opening-the-shift",
          heading: "Opening the Cashier Shift",
          blocks: [
            {
              type: "steps",
              title: "Steps to open a shift",
              steps: [
                {
                  title: "Count the cash in the drawer",
                  description:
                    "Count all starting cash in the drawer used for change, including coins and small bills from the previous shift.",
                },
                {
                  title: "Enter Modal kas awal",
                  description:
                    "Type the exact amount you counted. At shift close, this amount is added to your cash sales to calculate expected drawer cash.",
                },
                {
                  title: "Click Buka Shift Kasir",
                  description:
                    "\"Buka Shift Kasir\" can be clicked by an Owner, Admin, Manager, or Cashier. Kitchen staff do not need to open a cash shift.",
                },
                {
                  title: "Confirm the badge changes to Shift: Terbuka",
                  description:
                    "Wait until the header badge switches to \"Shift: Terbuka\". You are now ready to accept cash payments and record cashier sales.",
                },
              ],
            },
            {
              type: "paragraph",
              text: "If your outlet also writes the opening float in a shift notebook, make sure both numbers match. If the drawer count feels uncertain, recount now so it does not show up as a variance (\"Selisih\") at close.",
            },
          ],
        },
        {
          id: "cashier-tab-transactions",
          heading: "Taking Orders on the Kasir Tab",
          blocks: [
            {
              type: "steps",
              title: "Steps to create a cashier order",
              steps: [
                {
                  title: "Search and tap menu items",
                  description:
                    "Use \"Cari menu...\" to find items quickly and tap them into \"Keranjang Kasir\". Double-check quantities and special notes (such as less sugar or no spice).",
                },
                {
                  title: "Choose Takeaway or a table",
                  description:
                    "Select \"Takeaway / Bawa Pulang\" or a table listed as \"Meja {kode} ({area})\". On a device with a camera, you can also tap \"Pindai QR meja\" to scan the table QR code.",
                },
                {
                  title: "Enter Nama pelanggan (opsional)",
                  description:
                    "Leave it blank if the customer does not give a name—it will appear as \"Tamu Kasir\". If entered, use 2 to 60 characters so it prints cleanly on the bill as \"{pelanggan} · {meja/Takeaway}\".",
                },
                {
                  title: "Click Buat pesanan once",
                  description:
                    "Press \"Buat pesanan\" once. The order is created, the bill is recorded, it goes straight to the kitchen queue, and \"Struk {outlet}\" prints. Wait for the receipt before clicking again to avoid duplicate orders.",
                },
              ],
            },
            {
              type: "table",
              caption: "Parts of the Kasir tab and what they do",
              headers: ["Screen part", "Used for", "Cashier tip"],
              rows: [
                [
                  "Cari menu...",
                  "Finding menu items quickly when there is a line",
                  "Check that an item is available before offering it to a customer",
                ],
                [
                  "Keranjang Kasir",
                  "Reviewing items, quantities, and the total price",
                  "Read the total back to the customer before submitting",
                ],
                [
                  "Takeaway / Bawa Pulang or Meja {kode} ({area})",
                  "Choosing whether the order is takeaway or served to a table",
                  "Confirm the table number so food is not swapped; use \"Pindai QR meja\" if unsure",
                ],
                [
                  "Nama pelanggan (opsional)",
                  "Customer name on the bill and receipt (default: Tamu Kasir, 2–60 characters)",
                  "Enter the customer's name so it is easy to call out when ready",
                ],
                [
                  "Buat pesanan",
                  "Saving the order, sending it to the kitchen, and printing Struk {outlet}",
                  "Click once and wait for the receipt so you do not create a duplicate",
                ],
              ],
            },
          ],
        },
        {
          id: "roles-and-tab-limits",
          heading: "Who May Do What at the Cashier",
          blocks: [
            {
              type: "comparison",
              leftTitle: "May open shift & take payments",
              rightTitle: "Focused on the kitchen screen",
              leftBadge: "Owner · Admin · Manager · Cashier",
              rightBadge: "Kitchen",
              rows: [
                {
                  topic: "Buka Shift Kasir",
                  left: "Owner, Admin, Manager, and Cashier enter Modal kas awal and open the shift",
                  right: "Kitchen staff do not open a cash shift; cash payment stays locked until opened",
                },
                {
                  topic: "Buat pesanan",
                  left: "The Cashier builds Keranjang Kasir, clicks Buat pesanan, and handles payment",
                  right: "Kitchen staff see the order in the Dapur tab and prepare it until ready",
                },
                {
                  topic: "Item cancellation",
                  left: "Owner, Admin, and Manager only (see Bills, Payments & Cancellations)",
                  right: "Cashier and Kitchen staff cannot cancel items or issue refunds",
                },
              ],
            },
            {
              type: "checklist",
              title: "Cashier checklist before pressing Buat pesanan",
              items: [
                {
                  label: "Header badge shows Shift: Terbuka",
                  detail: "If the \"Shift Belum Dibuka\" banner is still visible, open the shift before accepting cash.",
                },
                {
                  label: "Order destination is right (Takeaway or Table)",
                  detail: "Use \"Pindai QR meja\" if you are unsure of the table number.",
                },
                {
                  label: "Customer name is accurate",
                  detail: "Leave blank for \"Tamu Kasir\", or enter 2–60 characters.",
                },
                {
                  label: "Total has been confirmed with the customer",
                  detail: "Match items and total before pressing \"Buat pesanan\".",
                },
              ],
            },
          ],
        },
      ],
    },
    "kitchen-workflow": {
      slug: "kitchen-workflow",
      track: "cashier-kitchen",
      locale: "en",
      title: "Kitchen Workflow & Order Statuses",
      summary:
        "Guide to moving orders from the queue to ready and completed on the kitchen screen.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "cashier-kitchen-state-machine",
      sections: [
        {
          id: "kitchen-tab-work-queue",
          heading: "How the Dapur tab works",
          blocks: [
            {
              type: "paragraph",
              text: "The Dapur tab is the shared work board for the Kitchen, Barista, and Cashier teams. All roles (Owner, Admin, Manager, Cashier, and Kitchen) can view it. Each card shows the items to make, the table or Takeaway label, and the next action button.",
            },
            {
              type: "visual",
              visualId: "cashier-kitchen-state-machine",
              title: "Cashier and kitchen order statuses",
              caption:
                "For Pay upfront outlets, an order may briefly show Awaiting payment. After that, the flow is Queued → Preparing → Ready → Completed. Cancelled orders show as Cancelled.",
            },
            {
              type: "callout",
              tone: "info",
              title: "The kitchen screen refreshes automatically",
              body: "The order list on the Dapur tab updates on its own while the tab stays open. If the screen looks behind during a rush, tap \"Muat Ulang\" before pressing any status button.",
            },
          ],
        },
        {
          id: "order-state-machine",
          heading: "Understanding each order status",
          blocks: [
            {
              type: "table",
              caption: "Order statuses and what the kitchen should do",
              headers: ["Order status", "Meaning", "Button to press"],
              rows: [
                [
                  "Awaiting payment",
                  "A Pay upfront order that the customer has not paid for yet",
                  "Wait until payment is complete; do not start cooking yet",
                ],
                [
                  "Queued",
                  "Accepted and ready for the kitchen or barista to start",
                  "Siapkan",
                ],
                [
                  "Preparing",
                  "Currently being cooked or prepared by the team",
                  "Siap Saji",
                ],
                [
                  "Ready",
                  "All items on the card are finished and ready to hand over",
                  "Diambil (takeaway) or Diantar (dine-in)",
                ],
                [
                  "Completed",
                  "Delivered to the table or picked up by the customer",
                  "No further action needed",
                ],
                [
                  "Cancelled",
                  "Order was cancelled and should not be prepared",
                  "None",
                ],
              ],
            },
            {
              type: "paragraph",
              text: "When an order is Ready, press the matching handover button: \"Diambil\" for takeaway orders or \"Diantar\" for dine-in tables. Choosing the right button helps the whole team see which orders have actually reached the customer.",
            },
          ],
        },
        {
          id: "kitchen-steps",
          heading: "Step-by-step on each order card",
          blocks: [
            {
              type: "steps",
              title: "From Queued to Completed",
              steps: [
                {
                  title: "Press Siapkan when you start cooking",
                  description:
                    "On a Queued card, press \"Siapkan\" once the kitchen or barista actually starts working on it. The status changes to Preparing so the Cashier knows it is underway.",
                },
                {
                  title: "Press Siap Saji when every item is done",
                  description:
                    "Once all food and drinks on the card are finished, press \"Siap Saji\". The status changes to Ready to signal it is ready for handover.",
                },
                {
                  title: "Hand it over: press Diambil or Diantar",
                  description:
                    "For Takeaway, press \"Diambil\" when the customer collects it. For dine-in, press \"Diantar\" when staff bring it to the table. The order status then becomes Completed.",
                },
                {
                  title: "Press Muat Ulang if the screen looks stale",
                  description:
                    "If a card has not updated after a teammate tapped it, click \"Muat Ulang\" first and check the latest status before tapping anything else.",
                },
              ],
            },
            {
              type: "comparison",
              leftTitle: "Takeaway / Bawa Pulang",
              rightTitle: "Dine-in (at a table)",
              rows: [
                {
                  topic: "Handover button",
                  left: "Press Diambil → status becomes Completed",
                  right: "Press Diantar → status becomes Completed",
                },
                {
                  topic: "How it is handed over",
                  left: "The customer picks it up at the counter",
                  right: "Staff deliver it to Meja {kode} ({area})",
                },
                {
                  topic: "Why not to swap them",
                  left: "Pressing Diantar can make the team think it was delivered to a table",
                  right: "Pressing Diambil can make the team think the customer collected it when it never reached the table",
                },
              ],
            },
          ],
        },
        {
          id: "kitchen-checklist",
          heading: "Kitchen & barista work checklist",
          blocks: [
            {
              type: "checklist",
              title: "Good habits for every order card",
              items: [
                {
                  label: "Check the order type before the final button",
                  detail: "Confirm whether the card is Takeaway (press Diambil) or Dine-in (press Diantar).",
                },
                {
                  label: "Press Siapkan only when cooking really starts",
                  detail: "Helps the Cashier give accurate updates when customers ask.",
                },
                {
                  label: "Press Siap Saji only after every item on the card is done",
                  detail: "Wait until all dishes and drinks on the ticket are finished.",
                },
                {
                  label: "Do not cook Awaiting payment cards",
                  detail: "For Pay upfront outlets, wait until payment is completed and the card moves to Queued.",
                },
                {
                  label: "Unsure if the screen is fresh? Click Muat Ulang",
                  detail: "The safest habit during peak hours so you never tap the wrong button.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Cancelled orders cannot be resumed in the Dapur tab",
              body: "Once a card shows Cancelled, it cannot be cooked or changed back from the Dapur tab. If the customer changes their mind and still wants the items, ask the Cashier to create a new order in the Kasir tab.",
            },
          ],
        },
      ],
    },
    "incoming-orders": {
      slug: "incoming-orders",
      track: "cashier-kitchen",
      locale: "en",
      title: "Incoming Orders: Accept & Reject",
      summary:
        "Accept or reject new online orders and respond to table-help requests.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-orders",
      sections: [
        {
          id: "orders-tab-requested",
          heading: "Answering new orders in the Pesanan ({n}) tab",
          blocks: [
            {
              type: "paragraph",
              text: "Orders placed by customers from the online menu arrive as New order in the Pesanan ({n}) tab. The number in parentheses shows how many new orders are still waiting for your response. Until you accept an order, the kitchen will not start preparing it.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-orders",
              title: "Parts of the Pesanan tab",
              caption:
                "The Pesanan tab lists New order cards to accept or reject. Next to it, the Staf tab shows table-help requests from seated customers.",
            },
            {
              type: "callout",
              tone: "tip",
              title: "Check stock and order details before accepting",
              body: "Review the items, quantities, and table or takeaway destination before pressing \"Terima pesanan\". If an ingredient is out or the kitchen is at capacity, press \"Tolak pesanan\" right away so the customer knows immediately.",
            },
          ],
        },
        {
          id: "accept-or-reject",
          heading: "Accept or Reject an Incoming Order",
          blocks: [
            {
              type: "steps",
              title: "How to respond to an incoming order",
              steps: [
                {
                  title: "Open Pesanan ({n}) and read the card",
                  description:
                    "Check the ordered items, customer notes, and whether it is for a table or Takeaway.",
                },
                {
                  title: "If you can make it, press Terima pesanan",
                  description:
                    "Press \"Terima pesanan\" when stock and kitchen capacity allow. The order moves into the kitchen queue (or to Awaiting payment if your outlet uses Pay upfront).",
                },
                {
                  title: "If you cannot make it, press Tolak pesanan",
                  description:
                    "Press \"Tolak pesanan\", add a short, polite note in \"Alasan penolakan (opsional)\" if helpful (such as \"Sold out\" or \"Kitchen full\"), then confirm with \"Ya, tolak pesanan\"—or press \"Batal\" to go back without rejecting.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Add a short reason when rejecting an order",
              body: "Even though \"Alasan penolakan (opsional)\" can be left blank, writing a quick reason helps customers understand why their order could not be fulfilled.",
              items: [
                "Clear examples: \"Chicken sold out\", \"Iced coffee unavailable\", or \"Kitchen temporarily full\".",
                "Press \"Ya, tolak pesanan\" only when you are sure you want to decline.",
                "Press \"Batal\" to close the dialog without changing the order.",
              ],
            },
            {
              type: "table",
              caption: "What happens when you accept or reject",
              headers: ["Action", "What the customer sees", "Effect on kitchen & stock"],
              rows: [
                [
                  "Terima pesanan",
                  "The customer gets confirmation that their order is accepted",
                  "The order enters the kitchen queue to be prepared",
                ],
                [
                  "Ya, tolak pesanan",
                  "The customer is notified that the order could not be fulfilled",
                  "Nothing is sent to the kitchen and no stock is used",
                ],
                [
                  "Batal in the rejection dialog",
                  "No response is sent; status stays New order",
                  "The card stays in the Pesanan tab waiting for your decision",
                ],
              ],
            },
          ],
        },
        {
          id: "table-help-requests",
          heading: "The Staf Tab: Table-Help Requests",
          blocks: [
            {
              type: "paragraph",
              text: "Seated customers can also send table-help requests (\"Permintaan bantuan meja\"). These appear in the Staf tab so your team can head straight to the table that needs help.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Panggil staf",
                  description: "The customer would like a staff member at the table. Head over and ask how you can help.",
                },
                {
                  title: "Minta tagihan",
                  description: "The customer is ready to pay. Prepare the table's bill and settle it in the Tagihan tab.",
                },
                {
                  title: "Minta alat makan",
                  description: "Bring extra cutlery, chopsticks, or napkins to the table.",
                },
                {
                  title: "Bungkus sisa makanan",
                  description: "Bring takeaway containers or a bag to pack the customer's leftovers.",
                },
                {
                  title: "Kendala pesanan",
                  description: "There is an issue with the table's order. Listen carefully, resolve it, or call a Manager if needed.",
                },
                {
                  title: "Tangani, then Tandai selesai",
                  description: "Tap Tangani so teammates know you are heading over, then tap Tandai selesai once the request is taken care of.",
                },
              ],
            },
            {
              type: "steps",
              title: "Handling a table-help request",
              steps: [
                {
                  title: "Check the request type in the Staf tab",
                  description:
                    "Note the table number and what they asked for (Panggil staf, Minta tagihan, Minta alat makan, Bungkus sisa makanan, or Kendala pesanan).",
                },
                {
                  title: "Press Tangani before heading to the table",
                  description:
                    "Pressing \"Tangani\" lets teammates know someone is already handling it so two people do not walk over at once.",
                },
                {
                  title: "Help the customer, then press Tandai selesai",
                  description:
                    "Press \"Tandai selesai\" only after the customer's request has actually been resolved.",
                },
              ],
            },
          ],
        },
        {
          id: "incoming-checklist",
          heading: "Incoming-Orders Answering Checklist",
          blocks: [
            {
              type: "checklist",
              title: "Good habits before the rush",
              items: [
                {
                  label: "Keep an eye on the Pesanan ({n}) count",
                  detail: "Answer every New order with \"Terima pesanan\" or \"Tolak pesanan\" so customers are not left waiting.",
                },
                {
                  label: "Write a clear reason when declining",
                  detail: "Fill in \"Alasan penolakan (opsional)\" briefly so the customer knows why.",
                },
                {
                  label: "Confirm your choice in the rejection dialog",
                  detail: "\"Ya, tolak pesanan\" declines the order; \"Batal\" simply closes the popup.",
                },
                {
                  label: "Keep the Staf tab clear",
                  detail: "Tap \"Tangani\", assist the table, then tap \"Tandai selesai\".",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Do not leave New order cards unanswered",
              body: "Unanswered orders keep customers waiting without confirmation. If new orders suddenly stop arriving even though the outlet is busy, check whether Orders temporarily paused is turned on (see Daily Operations Troubleshooting).",
            },
          ],
        },
      ],
    },
    "bills-payments-cancellations": {
      slug: "bills-payments-cancellations",
      track: "cashier-kitchen",
      locale: "en",
      title: "Bills, Payments & Cancellations",
      summary:
        "Check open bills, accept payments, and follow item cancellation rules.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-shift-close",
      sections: [
        {
          id: "bills-tab",
          heading: "How to read the Tagihan tab",
          blocks: [
            {
              type: "paragraph",
              text: "The Tagihan tab lists all unpaid customer bills (especially in Pay later outlets). Owner, Admin, Manager, and Cashier roles can open this tab. Each row shows \"{pelanggan} · {meja/Takeaway}\" along with \"Sisa: Rp…\", the remaining balance due. Always read the amount from the screen rather than from memory.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-shift-close",
              title: "Open bills and shift close",
              caption:
                "Any bills still unpaid at handover should be noted clearly for the next shift. All settled cash payments are automatically totaled in the Shift Kasir panel.",
            },
            {
              type: "table",
              caption: "Reading a bill row",
              headers: ["Row part", "Example", "What it means for the Cashier"],
              rows: [
                [
                  "{pelanggan}",
                  "Customer name, or Tamu Kasir for an unnamed order",
                  "The name printed on the bill and receipt",
                ],
                [
                  "{meja/Takeaway}",
                  "Table number or Takeaway / Bawa Pulang",
                  "Which table the order belongs to so bills are never mixed up",
                ],
                [
                  "Sisa: Rp…",
                  "Remaining unpaid balance",
                  "The exact amount to read to the customer before taking payment",
                ],
                [
                  "Terima Tunai & Cetak Struk",
                  "Cash payment button on the bill row",
                  "Marks the cash payment as paid and prints the receipt",
                ],
              ],
            },
          ],
        },
        {
          id: "taking-cash-payments",
          heading: "Terima Tunai & Cetak Struk",
          blocks: [
            {
              type: "steps",
              title: "Steps to accept a cash payment",
              steps: [
                {
                  title: "Make sure the cashier shift is open",
                  description:
                    "Cash payments can only be recorded once a shift is open. If the \"Shift Belum Dibuka\" banner appears, open the shift with \"Modal kas awal\" first.",
                },
                {
                  title: "Open the bill and read Sisa: Rp… aloud",
                  description:
                    "Confirm \"{pelanggan} · {meja/Takeaway}\" with the customer and state the \"Sisa: Rp…\" amount before collecting cash.",
                },
                {
                  title: "Press Terima Tunai & Cetak Struk",
                  description:
                    "Once you receive the cash, tap \"Terima Tunai & Cetak Struk\" to record the payment and print the receipt. Hand over the receipt and count the change carefully.",
                },
                {
                  title: "Review remaining open bills",
                  description:
                    "Settled bills clear from the active list. Any bill with a remaining balance stays under \"Tagihan terbuka\" until paid.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Never accept cash before opening the shift",
              body: "Cash collected before pressing \"Buka Shift Kasir\" is not counted in \"Kas diharapkan\", which causes cash variance when closing the shift.",
            },
          ],
        },
        {
          id: "item-cancellation-refund",
          heading: "Batalkan Item: Owner, Admin, and Manager Only",
          blocks: [
            {
              type: "paragraph",
              text: "Cancelling items and issuing refunds changes the bill total and the outlet's cash records. Because of that, \"Batalkan item\" is only available to the Owner, Admin, and Manager. Cashier and Kitchen staff cannot cancel items themselves. If a customer asks to cancel an item, call a Manager first and do not promise a refund at the counter.",
            },
            {
              type: "steps",
              title: "How item cancellation works",
              steps: [
                {
                  title: "Call an Owner, Admin, or Manager",
                  description:
                    "Only these three roles can access \"Batalkan item\". Cashiers and Kitchen staff simply explain the situation to the Manager.",
                },
                {
                  title: "Select the item to cancel",
                  description:
                    "Tap \"Batalkan item\" on the exact menu item being cancelled. Make sure it has not already been served without Manager approval.",
                },
                {
                  title: "Enter Alasan pembatalan (wajib) and confirm",
                  description:
                    "Type a clear reason in \"Alasan pembatalan (wajib)\", then press \"Ya, batalkan item\". Cancellation cannot proceed without a reason.",
                },
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "The cancelled item value is deducted automatically",
              body: "Once confirmed, the cancelled item's price is credited back to the bill so \"Sisa: Rp…\" updates right away.",
              items: [
                "Owner, Admin, and Manager: may cancel items with a mandatory reason.",
                "Cashier and Kitchen: cannot cancel items or issue refunds.",
                "After cancelling, read the updated \"Sisa: Rp…\" back to the customer before taking payment.",
              ],
            },
          ],
        },
        {
          id: "bills-checklist",
          heading: "Checklist before taking payment",
          blocks: [
            {
              type: "comparison",
              leftTitle: "Cashier can handle",
              rightTitle: "Requires Manager approval",
              rows: [
                {
                  topic: "Viewing bills & taking payment",
                  left: "Owner, Admin, Manager, and Cashier can open the Tagihan tab and tap Terima Tunai & Cetak Struk while the shift is open",
                  right: "No escalation needed",
                },
                {
                  topic: "Batalkan item & refunds",
                  left: "Not available for Cashier and Kitchen staff",
                  right: "Owner, Admin, and Manager only, with Alasan pembatalan (wajib)",
                },
                {
                  topic: "Effect on the bill",
                  left: "Payment reduces Sisa: Rp… until the bill is settled",
                  right: "Item cancellation deducts the item's price from Sisa: Rp…",
                },
              ],
            },
            {
              type: "checklist",
              title: "Before finishing a payment at the counter",
              items: [
                {
                  label: "Shift: Terbuka is showing at the top",
                  detail: "Cash cannot be accepted unless the shift is open.",
                },
                {
                  label: "Customer name, table, and Sisa: Rp… match",
                  detail: "Always read the remaining balance from the screen, not memory.",
                },
                {
                  label: "Item cancellations are handled by Owner, Admin, or Manager",
                  detail: "Make sure \"Alasan pembatalan (wajib)\" is filled before tapping \"Ya, batalkan item\".",
                },
                {
                  label: "Receipt and change handed over accurately",
                  detail: "Double-check change from the cash actually received.",
                },
              ],
            },
          ],
        },
      ],
    },
    "close-shift-reconciliation": {
      slug: "close-shift-reconciliation",
      track: "cashier-kitchen",
      locale: "en",
      title: "Close Shift & Cash Reconciliation",
      summary:
        "Count physical cash in the drawer, check any difference, and close the shift cleanly.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-rekap",
      sections: [
        {
          id: "close-shift-panel",
          heading: "Closing a shift in the Shift Kasir panel",
          blocks: [
            {
              type: "paragraph",
              text: "You will find \"Tutup Shift Kasir\" inside the \"Shift Kasir\" panel. The screen compares \"Kas diharapkan\" (expected cash) with \"Uang tunai terhitung (Rp)\" (the physical cash you count in the drawer). Expected cash is calculated automatically from \"Modal kas awal\" plus \"Penerimaan tunai shift ini\".",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-shift-close",
              title: "Parts of the shift-close screen",
              caption:
                "Kas diharapkan equals Modal kas awal plus Penerimaan tunai shift ini. Uang tunai terhitung is your physical drawer count, and any difference between them is shown as Selisih.",
            },
            {
              type: "steps",
              title: "Closing the shift step by step",
              steps: [
                {
                  title: "Review Tagihan terbuka",
                  description:
                    "Check for any unpaid bills. Settle the ones ready to pay, or clearly note which table bills are being handed over to the next shift.",
                },
                {
                  title: "Count the physical cash in the drawer",
                  description:
                    "Sort bills and coins by denomination and add them up. Enter this real count into \"Uang tunai terhitung (Rp)\"—never guess.",
                },
                {
                  title: "Open Tutup Shift Kasir and enter your count",
                  description:
                    "Type your counted total into \"Uang tunai terhitung (Rp)\". The screen compares it directly against \"Kas diharapkan\".",
                },
                {
                  title: "Check Selisih before closing",
                  description:
                    "If \"Selisih\" is zero, your drawer matches and you can close the shift right away. If \"Selisih\" is not zero, you must enter an explanation note before closing.",
                },
              ],
            },
          ],
        },
        {
          id: "variance-reason-mandatory",
          heading: "When Selisih is not zero, a note is required",
          blocks: [
            {
              type: "callout",
              tone: "warning",
              title: "Alasan selisih / catatan tutup shift is required when Selisih ≠ 0",
              body: "When expected cash does not match your physical count, it is usually due to a counting mistake, incorrect change, an unrecorded payment, or petty cash taken for urgent outlet needs. Write a clear note in \"Alasan selisih / catatan tutup shift\" so the Owner and Manager can review it easily.",
              items: [
                "Recount the drawer once before writing your note.",
                "Check \"Tagihan terbuka\" and recent cash payments for any missed entry.",
                "Write a specific note (for example, \"Bought ice Rp15,000, receipt in drawer\"), not just \"cash difference\".",
              ],
            },
            {
              type: "table",
              caption: "What each shift-close figure means",
              headers: ["Screen label", "Where it comes from", "How to read it"],
              rows: [
                [
                  "Modal kas awal",
                  "Opening cash entered at Buka Shift Kasir",
                  "Starting drawer balance before any sales",
                ],
                [
                  "Penerimaan tunai shift ini",
                  "Total cash payments collected during the shift",
                  "Cash sales added to the drawer",
                ],
                [
                  "Kas diharapkan",
                  "Modal kas awal + Penerimaan tunai shift ini",
                  "Total cash that should be in the drawer",
                ],
                [
                  "Uang tunai terhitung (Rp)",
                  "Your physical drawer count at shift end",
                  "Actual cash physically on hand",
                ],
                [
                  "Selisih",
                  "Comparison of Kas diharapkan vs Uang tunai terhitung (Rp)",
                  "Zero means balanced; non-zero requires a clear reason note",
                ],
              ],
            },
          ],
        },
        {
          id: "recap-and-handover",
          heading: "Rekap Shift, Ringkasan Harian, and Handover",
          blocks: [
            {
              type: "visual",
              visualId: "pos-anatomy-rekap",
              title: "Parts of Rekap Shift and Ringkasan Harian",
              caption:
                "After closing the shift, review Rekap Shift and Ringkasan Harian to verify sales, cash collected, open bills handed over, and any variance notes.",
            },
            {
              type: "paragraph",
              text: "Once you press \"Tutup Shift Kasir\", open \"Rekap Shift\" and \"Ringkasan Harian\". Use the figures shown on screen as your handover summary for the next Cashier, Manager, or Owner.",
            },
            {
              type: "checklist",
              title: "Close-shift handover checklist",
              items: [
                {
                  label: "Open bills are settled or clearly handed over",
                  detail: "List \"{pelanggan} · {meja/Takeaway}\" and \"Sisa: Rp…\" for every bill passed to the next shift.",
                },
                {
                  label: "Uang tunai terhitung (Rp) is the real physical count",
                  detail: "Enter what you actually counted, never copy \"Kas diharapkan\".",
                },
                {
                  label: "Clear note written if Selisih ≠ 0",
                  detail: "Fill in \"Alasan selisih / catatan tutup shift\" with specific details for the Owner or Manager.",
                },
                {
                  label: "Rekap Shift and Ringkasan Harian reviewed",
                  detail: "Confirm total sales and cash collected look right.",
                },
                {
                  label: "Drawer handed over with a clear opening float",
                  detail: "The next Cashier can open their shift with an accurate \"Modal kas awal\".",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Never copy Kas diharapkan to hide a difference",
              body: "Recording the honest count with a clear note helps the Owner and Manager resolve issues quickly. Copying the expected number hides the difference and makes the next shift's drawer harder to reconcile.",
            },
          ],
        },
      ],
    },
    "daily-troubleshooting": {
      slug: "daily-troubleshooting",
      track: "cashier-kitchen",
      locale: "en",
      title: "Daily Operations Troubleshooting",
      summary:
        "Quick fixes for locked cash payments, paused orders, silent notifications, and sign-in issues.",
      readingTimeMinutes: 8,
      lastUpdated: "2026-12-08",
      leadVisual: "troubleshooting-decision-tree",
      sections: [
        {
          id: "decision-tree",
          heading: "Identify the issue from what you see",
          blocks: [
            {
              type: "paragraph",
              text: "Most daily cashier and kitchen hiccups come from five common causes: an unopened shift, Orders temporarily paused on the outlet, muted notifications, an expired or locked sign-in, or a screen that needs a refresh. Start with the symptom in front of you.",
            },
            {
              type: "visual",
              visualId: "troubleshooting-decision-tree",
              title: "Quick troubleshooting guide",
              caption:
                "Locked cash payment, stopped online orders, silent notifications, sign-in trouble, and a screen that hasn't refreshed. Each symptom has a quick fix.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Cash payment locked",
                  description: "The \"Shift Belum Dibuka\" banner is showing: open the cashier shift before accepting cash.",
                },
                {
                  title: "Online orders stopped",
                  description: "The outlet may have Orders temporarily paused turned on, preventing customers from placing new orders.",
                },
                {
                  title: "Notifications silent",
                  description: "Notification permission or device volume is off, or the Windows Desktop app is closed.",
                },
                {
                  title: "Unable to sign in",
                  description: "Your session expired or fingerprint/face unlock failed; sign in again from the Masuk button.",
                },
                {
                  title: "New orders not showing",
                  description: "The screen needs a refresh or internet dropped; check your connection and tap Muat Ulang.",
                },
                {
                  title: "Still need help?",
                  description: "Note the symptom, time, outlet name, and steps you already tried, then let the Owner or Manager know.",
                },
              ],
            },
          ],
        },
        {
          id: "five-daily-incidents",
          heading: "Five common issues and quick fixes",
          blocks: [
            {
              type: "steps",
              title: "Step-by-step fixes for the top five daily issues",
              steps: [
                {
                  title: "Cash payment button is locked",
                  description:
                    "Symptom: the \"Shift Belum Dibuka\" banner appears. Fix: count the drawer, enter \"Modal kas awal\", and click \"Buka Shift Kasir\" (Owner, Admin, Manager, or Cashier). Wait for the badge to switch to \"Shift: Terbuka\" before taking cash.",
                },
                {
                  title: "Online orders stopped or order buttons cannot be pressed",
                  description:
                    "Symptom: the outlet is busy but \"Pesanan ({n})\" is not growing, or customers say they cannot place orders. Fix: check whether the outlet currently has Orders temporarily paused enabled. Ask the Owner or Manager to check the outlet ordering switch and turn it back on when ready.",
                },
                {
                  title: "Order notifications are not ringing",
                  description:
                    "Check based on your device. On Android: make sure app notification permission is allowed, phone volume is not muted, and \"Aktifkan notifikasi pesanan\" is turned on in \"Perangkat dan pembaruan\" for this outlet. On Windows Desktop: make sure computer volume is up, \"Aktifkan notifikasi saat aplikasi terbuka\" is turned on, and the POS app stays open.",
                },
                {
                  title: "Cannot sign in or fingerprint/face unlock fails",
                  description:
                    "Symptom: the app asks you to sign in again or biometric unlock does not work. Fix: tap the \"Masuk\" button and sign in again with your email and password or Google account. If a phone is changing hands or lost, tap \"Akhiri sesi di perangkat ini\".",
                },
                {
                  title: "New orders are not appearing or the screen looks stuck",
                  description:
                    "Symptom: order cards on the Dapur or Pesanan tab are not updating during a rush. Fix: check your Wi-Fi or mobile data connection, then click \"Muat Ulang\". Wait for the updated list before pressing \"Siapkan\", \"Terima pesanan\", or any payment button.",
                },
              ],
            },
          ],
        },
        {
          id: "look-alike-symptoms",
          heading: "Telling similar symptoms apart",
          blocks: [
            {
              type: "comparison",
              leftTitle: "If you see this…",
              rightTitle: "Do not confuse it with this",
              rows: [
                {
                  topic: "Cannot accept cash",
                  left: "The \"Shift Belum Dibuka\" banner is showing and the badge is not \"Shift: Terbuka\"",
                  right: "Dapur screen looks outdated? That just needs \"Muat Ulang\"",
                },
                {
                  topic: "Online orders went quiet",
                  left: "\"Pesanan ({n})\" stopped growing because Orders temporarily paused is active",
                  right: "Screen just needs refreshing? Check internet and click \"Muat Ulang\" first",
                },
                {
                  topic: "No alert sound for orders",
                  left: "Notifications are off, device is muted, or the Windows app was closed",
                  right: "Orders arrived silently? Open the Pesanan tab and press \"Muat Ulang\"",
                },
                {
                  topic: "Locked out of the POS",
                  left: "Session expired or biometric failed; sign in again from the \"Masuk\" button",
                  right: "Finish signing in first before trying to open a shift",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Check the symptom before tapping buttons repeatedly",
              body: "Orders temporarily paused, a screen that hasn't refreshed, and muted notifications can all feel the same—no new orders ringing at the counter. Tapping old cards repeatedly can cause mistakes. Run through the quick checks above one by one.",
            },
          ],
        },
        {
          id: "escalation-checklist",
          heading: "Checklist before reporting to the Owner or Manager",
          blocks: [
            {
              type: "checklist",
              title: "Quick check before the next rush",
              items: [
                {
                  label: "Shift: Terbuka is visible at the top",
                  detail: "If cash is locked, make sure the shift was opened with \"Modal kas awal\".",
                },
                {
                  label: "Orders temporarily paused is not left on",
                  detail: "Ask the Owner or Manager to check the outlet ordering setting if online orders stopped.",
                },
                {
                  label: "Notification settings and volume are checked",
                  detail: "Android: notification permission & \"Aktifkan notifikasi pesanan\" are on. Windows: app stays open and volume is up.",
                },
                {
                  label: "Account sign-in works normally",
                  detail: "If signed out or unlock fails, sign in again via the \"Masuk\" button with email or Google.",
                },
                {
                  label: "Internet is connected and Muat Ulang was clicked",
                  detail: "Try \"Muat Ulang\" on both the Dapur and Pesanan tabs before reporting a frozen screen.",
                },
                {
                  label: "Clear notes ready to share",
                  detail: "Write down the symptom, time, outlet name, and what you already tried.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Quick summary: one symptom, one first check",
              body: "Cash locked: open the shift. Orders stopped: check if Orders temporarily paused is on. No sound: check notification permission, volume, and keep the Windows app open. Sign-in failed: retry from the Masuk button. Screen not updating: check internet and tap Muat Ulang.",
            },
          ],
        },
      ],
    },
  },
};
