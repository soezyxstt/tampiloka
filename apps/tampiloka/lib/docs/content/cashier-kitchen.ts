import type { DocsLocale, DocsPageContent } from "../types";

/**
 * Track 3: Cashier & Kitchen Daily POS Operations (7 pages, `id` + `en`).
 *
 * Slugs, titles, summaries, and reading times mirror
 * `apps/tampiloka/lib/docs/manifest.ts` exactly. Indonesian UI labels are
 * quoted verbatim in both locales because that is what staff see on screen.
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
      title: "Pasang & Masuk (Web, APK, Desktop)",
      summary:
        "Tiga cara membuka POS Tampiloka, yaitu web, APK Android, dan aplikasi desktop, serta langkah masuk pertama.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "install-channels",
      sections: [
        {
          id: "tiga-jalur-pemasangan",
          heading: "Tiga cara membuka POS Tampiloka",
          blocks: [
            {
              type: "paragraph",
              text: "POS Tampiloka dapat dibuka di web, di Android, dan di Windows desktop. Ketiga cara tersebut membuka ruang kerja yang sama dan memakai Bisnis, Layanan, dan Outlet yang sama serta akun yang sama. Perbedaannya terletak pada cara aplikasi dipasang di perangkat, cara masuk, dan cara menerima pembaruan dan notifikasi. Pilih satu cara sesuai perangkat di outlet. Jangan memasang ketiganya di satu perangkat.",
            },
            {
              type: "visual",
              visualId: "install-channels",
              title: "Tiga cara membuka POS",
              caption:
                "Web dibuka di browser. Android dipasang dari APK rilis bertanda tangan. Desktop Windows dipasang dari installer NSIS bertanda tangan, dan pembaruan ditawarkan di dalam aplikasi.",
            },
            {
              type: "table",
              caption: "Perbandingan tiga cara membuka POS",
              headers: ["Jalur", "Cara memasang / membuka", "Cara masuk", "Pembaruan"],
              rows: [
                [
                  "Web",
                  "Buka https://app.tampiloka.site di browser",
                  "OAuth PKCE S256 lewat auth.tampiloka.site, dengan email dan kata sandi atau Google",
                  "Tidak perlu memasang aplikasi. Browser membuka versi terbaru dari server.",
                ],
                [
                  "Android (APK langsung)",
                  "Pasang APK rilis bertanda tangan dari site.tampiloka.app, verifikasi SHA256SUMS",
                  "Login membuka browser sistem, lalu kembali lewat tampiloka://auth/callback",
                  "Unduh APK rilis bertanda tangan terbaru secara manual",
                ],
                [
                  "Windows Desktop (Tauri)",
                  "Pasang installer NSIS bertanda tangan",
                  "Sesi desktop setelah masuk; pembaruan ditawarkan di dalam aplikasi",
                  "Periksa pembaruan, lalu pasang pembaruan bertanda tangan (Ed25519)",
                ],
              ],
            },
          ],
        },
        {
          id: "masuk-lewat-web",
          heading: "Masuk lewat web",
          blocks: [
            {
              type: "paragraph",
              text: "Jalur web cocok untuk perangkat bersama dan untuk memulai shift dengan cepat. Anda tidak perlu memasang berkas. Browser selalu membuka versi terbaru dari server, jadi tidak ada versi aplikasi yang tertinggal di perangkat.",
            },
            {
              type: "steps",
              title: "Langkah masuk di web",
              steps: [
                {
                  title: "Buka Ruang kerja Tampiloka",
                  description:
                    "Kunjungi https://app.tampiloka.site atau mulai dari tampiloka.site/auth/sign-in. Kedua alamat tersebut membuka alur masuk yang sama.",
                },
                {
                  title: "Klik Masuk",
                  description:
                    "Pilih Masuk. Anda diarahkan ke auth.tampiloka.site dengan OAuth PKCE S256. Alur masuk tersebut tidak menyimpan kata sandi di halaman POS.",
                },
                {
                  title: "Masuk dengan email dan kata sandi, atau Google",
                  description:
                    "Masuk dengan email dan kata sandi akun Tampiloka Anda, atau lanjutkan dengan Google bila akun Anda terhubung ke Google.",
                },
                {
                  title: "Pilih konteks bila ditawarkan",
                  description:
                    "Pemilih Bisnis, Layanan, dan Outlet hanya muncul bila Anda memiliki lebih dari satu pilihan. Periksa outlet yang dipilih sebelum membuka shift.",
                  badge: "Bisnis · Layanan · Outlet",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Untuk perangkat bersama, gunakan web",
              body: "Pada komputer kasir bersama, gunakan web agar tidak ada berkas instalasi yang tertinggal antar-shift. Masuk, kerjakan shift, lalu akhiri sesi di perangkat. Anda tidak perlu menghapus aplikasi.",
            },
          ],
        },
        {
          id: "masuk-lewat-android-apk",
          heading: "Android: pasang APK, kunci biometrik, dan notifikasi push",
          blocks: [
            {
              type: "paragraph",
              text: "Aplikasi Android tersedia sebagai APK rilis bertanda tangan melalui site.tampiloka.app. Periksa berkas terhadap SHA256SUMS yang diterbitkan bersama rilis sebelum memasang. Bila sidik jari berkas tidak cocok, jangan pasang APK tersebut. Masuk membuka browser sistem dan kembali ke aplikasi lewat tampiloka://auth/callback. Kredensial tidak diketik di dalam aplikasi Android.",
            },
            {
              type: "steps",
              title: "Pasang dan masuk di Android",
              steps: [
                {
                  title: "Unduh dan verifikasi APK",
                  description:
                    "Unduh APK rilis bertanda tangan dari site.tampiloka.app. Cocokkan hash berkas dengan SHA256SUMS pada rilis yang sama sebelum memasang.",
                },
                {
                  title: "Masuk lewat browser sistem",
                  description:
                    "Mulai masuk dari aplikasi. Browser sistem akan terbuka. Setelah masuk selesai, Anda kembali ke aplikasi melalui tampiloka://auth/callback.",
                },
                {
                  title: "Aktifkan Strong Biometric Lock",
                  description:
                    "Aktifkan Buka dengan biometrik untuk mengunci sesi perangkat. Gunakan Kunci sesi untuk mengunci sesi kapan pun. Gunakan Akhiri sesi di perangkat ini untuk mengakhiri sesi pada perangkat tersebut. Bila perangkat hilang, akhiri sesi pada perangkat itu terlebih dahulu.",
                  badge: "Buka dengan biometrik",
                },
                {
                  title: "Aktifkan notifikasi pesanan di perangkat ini",
                  description:
                    "Di panel Perangkat dan pembaruan, nyalakan Aktifkan notifikasi pesanan. Izin berlaku per perangkat dan per outlet lewat FCM. Nyalakan hanya untuk outlet yang dipantau perangkat ini.",
                  badge: "Perangkat dan pembaruan",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Pembaruan APK langsung harus dilakukan manual",
              body: "APK langsung tidak diperbarui sendiri di dalam aplikasi. Unduh APK rilis bertanda tangan terbaru, lalu pasang APK tersebut untuk memperbarui aplikasi. Tautan toko di dalam aplikasi hanya berlaku bila penerbitan Play Store diaktifkan untuk perangkat tersebut.",
              items: [
                "Periksa SHA256SUMS pada setiap rilis baru sebelum memasang.",
                "Jangan pasang APK dari sumber selain site.tampiloka.app.",
                "Beri tahu owner atau manager bila versi pada perangkat jauh tertinggal dari rilis terbaru.",
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Kunci biometrik tidak membuka shift",
              body: "Strong Biometric Lock melindungi sesi pada satu perangkat dan memberi umpan balik sentuh melalui haptics. Kunci biometrik tidak membuka shift, tidak menerima pembayaran, dan tidak menggantikan izin peran. Kasir tetap membuka shift di awal kerja dan menutup shift di akhir kerja.",
            },
          ],
        },
        {
          id: "masuk-lewat-desktop-windows",
          heading: "Windows desktop: installer NSIS dan pembaruan bertanda tangan",
          blocks: [
            {
              type: "paragraph",
              text: "Aplikasi desktop Windows dibangun dengan Tauri. Pasang aplikasi tersebut lewat installer NSIS bertanda tangan. Pembaruan di dalam aplikasi ditandatangani Ed25519, jadi aplikasi hanya dapat memasang pembaruan resmi. Desktop cocok untuk meja kasir yang menyala sepanjang hari.",
            },
            {
              type: "steps",
              title: "Pasang, masuk, dan perbarui di desktop",
              steps: [
                {
                  title: "Pasang installer NSIS bertanda tangan",
                  description:
                    "Jalankan installer resmi, lalu masuk dengan akun Tampiloka Anda dan pilih outlet yang benar bila pemilih konteks muncul.",
                },
                {
                  title: "Periksa pembaruan di dalam aplikasi",
                  description:
                    "Gunakan Periksa pembaruan untuk memeriksa rilis terbaru, lalu gunakan Pasang pembaruan bertanda tangan untuk memasangnya. Aplikasi menolak pembaruan yang tidak bertanda tangan resmi.",
                  badge: "Periksa pembaruan",
                },
                {
                  title: "Nyalakan notifikasi saat aplikasi terbuka",
                  description:
                    "Di meja yang menjadi layar pemantau pesanan, nyalakan Aktifkan notifikasi saat aplikasi terbuka. Aplikasi memindai antrean outlet aktif setiap 15 detik selama aplikasi terbuka.",
                  badge: "Setiap 15 detik",
                },
              ],
            },
            {
              type: "comparison",
              leftTitle: "Android",
              rightTitle: "Windows Desktop",
              leftBadge: "Push FCM",
              rightBadge: "Polling 15 detik",
              rows: [
                {
                  topic: "Notifikasi pesanan",
                  left: "Push per perangkat per outlet lewat FCM; bisa berbunyi saat aplikasi tertutup bila izin diberikan",
                  right: "Memindai antrean outlet aktif setiap 15 detik hanya selama aplikasi terbuka, bukan push OS saat aplikasi ditutup",
                },
                {
                  topic: "Pembaruan",
                  left: "Unduh dan pasang APK rilis bertanda tangan terbaru secara manual",
                  right: "Periksa pembaruan lalu pasang pembaruan bertanda tangan Ed25519 di dalam aplikasi",
                },
                {
                  topic: "Kunci sesi",
                  left: "Strong Biometric Lock: Buka dengan biometrik, Kunci sesi, Akhiri sesi di perangkat ini",
                  right: "Sesi desktop biasa; kunci perangkat lewat sistem operasi bila perlu",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Notifikasi desktop berhenti saat aplikasi ditutup",
              body: "Notifikasi desktop hanya bekerja saat aplikasi terbuka dan memindai antrean setiap 15 detik. Bila aplikasi ditutup, komputer dimatikan, atau jaringan terputus, desktop tidak akan berbunyi untuk pesanan baru. Andalkan perangkat Android dengan izin FCM aktif, atau buka tab Dapur dan Pesanan di web.",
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
                  detail: "Pemilih Bisnis, Layanan, Outlet hanya muncul bila ada lebih dari satu pilihan. Bila pemilih muncul, periksa outlet dengan teliti sebelum memilih.",
                },
                {
                  label: "Notifikasi menyala di perangkat pemantau",
                  detail: "Android: nyalakan Aktifkan notifikasi pesanan di panel Perangkat dan pembaruan. Desktop: nyalakan Aktifkan notifikasi saat aplikasi terbuka dan biarkan aplikasi tetap terbuka.",
                },
                {
                  label: "Biometrik aktif di perangkat pribadi",
                  detail: "Nyalakan Buka dengan biometrik. Pelajari cara menggunakan Kunci sesi dan Akhiri sesi di perangkat ini sebelum perangkat berganti tangan.",
                },
                {
                  label: "Versi aplikasi sudah terbaru",
                  detail: "Android: pasang APK bertanda tangan terbaru. Desktop: Periksa pembaruan hingga tidak ada pembaruan bertanda tangan yang tertunda.",
                },
                {
                  label: "Siap membuka shift",
                  detail: "Lanjut ke halaman berikutnya. Kas belum dapat diterima sebelum shift kasir dibuka.",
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
        "Membuka shift dengan saldo awal kas, lalu menjalankan transaksi kasir sehari-hari di mode POS.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-cashier",
      sections: [
        {
          id: "aturan-shift-dulu",
          heading: "Shift harus dibuka sebelum menerima tunai",
          blocks: [
            {
              type: "paragraph",
              text: "Pembayaran tunai terkunci sampai shift kasir dibuka. Perhitungan kas shift memakai Modal kas awal yang dicatat saat shift dibuka sebagai titik awal. Tanpa titik awal tersebut, kas akhir shift tidak memiliki dasar pembanding.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-cashier",
              title: "Bagian layar kasir",
              caption:
                "Tab Kasir memuat pencarian menu, Keranjang Kasir, pilihan Takeaway atau meja, dan tombol Buat pesanan. Lencana shift di header menunjukkan apakah pembayaran tunai boleh diterima.",
            },
            {
              type: "callout",
              tone: "warning",
              title: "Shift Belum Dibuka: pembayaran tunai tidak dapat diterima sebelum shift kasir dibuka.",
              body: "Bila banner ini muncul, berhenti. Jangan menerima uang tunai, jangan menyebutkan harga, dan jangan menumpuk pesanan tunai. Buka shift terlebih dahulu. Langkah pembukaan shift ada di bawah.",
            },
          ],
        },
        {
          id: "membuka-shift",
          heading: "Membuka shift kasir",
          blocks: [
            {
              type: "steps",
              title: "Langkah membuka shift",
              steps: [
                {
                  title: "Hitung uang di laci",
                  description:
                    "Hitung uang di laci yang akan menjadi Modal kas awal, termasuk receh, uang kertas kecil, dan kembalian dari shift sebelumnya.",
                },
                {
                  title: "Isi Modal kas awal",
                  description:
                    "Ketik jumlah hasil hitungan Anda. Jumlah tersebut menjadi bagian dari Kas diharapkan saat tutup shift, bersama penerimaan tunai shift ini.",
                  badge: "Modal kas awal",
                },
                {
                  title: "Klik Buka Shift Kasir",
                  description:
                    "Buka Shift Kasir hanya boleh diklik peran owner, admin, manager, atau cashier. Peran kitchen tidak membuka shift kas.",
                  badge: "owner · admin · manager · cashier",
                },
                {
                  title: "Tunggu lencana header berubah",
                  description:
                    "Lencana shift berubah menjadi Shift: Terbuka. Barulah pembayaran tunai boleh diterima dan penjualan kasir boleh dicatat sebagai tunai.",
                  badge: "Shift: Terbuka",
                },
              ],
            },
            {
              type: "paragraph",
              text: "Catat Modal kas awal yang sama di catatan shift outlet bila outlet Anda memakai buku catatan pendamping. Bila angka di layar dan angka di laci sudah berbeda sejak awal, hitung ulang sekarang. Perbedaan sejak awal akan terbaca sebagai Selisih saat tutup shift.",
            },
          ],
        },
        {
          id: "transaksi-tab-kasir",
          heading: "Transaksi di tab Kasir",
          blocks: [
            {
              type: "steps",
              title: "Langkah membuat pesanan kasir",
              steps: [
                {
                  title: "Cari dan ketuk menu",
                  description:
                    "Gunakan Cari menu... untuk menemukan item, lalu ketuk untuk memasukkannya ke Keranjang Kasir. Periksa jumlah dan catatan item sebelum lanjut.",
                  badge: "Cari menu... · Keranjang Kasir",
                },
                {
                  title: "Pilih tujuan pesanan",
                  description:
                    "Pilih Takeaway / Bawa Pulang atau meja yang tampil sebagai Meja {kode} ({area}). Pada perangkat dengan kamera, gunakan Pindai QR meja untuk memilih meja.",
                  badge: "Takeaway / Bawa Pulang",
                },
                {
                  title: "Isi Nama pelanggan (opsional)",
                  description:
                    "Kosongkan kolom ini agar nama tampil sebagai Tamu Kasir. Nama yang diisi harus 2 sampai 60 karakter. Nama tersebut muncul pada tagihan sebagai {pelanggan} · {meja/Takeaway}.",
                  badge: "Default: Tamu Kasir",
                },
                {
                  title: "Klik Buat pesanan",
                  description:
                    "Buat pesanan menjalankan rangkaian CREATE_QUOTE → SUBMIT_ORDER_REQUEST → ACCEPT_ORDER_REQUEST dalam satu proses atomik, lalu mencetak Struk {outlet}. Pesanan kasir langsung diterima dan masuk ke alur dapur, tanpa berhenti di status menunggu diterima. Klik satu kali, lalu tunggu struk tercetak.",
                  badge: "CREATE_QUOTE → SUBMIT_ORDER_REQUEST → ACCEPT_ORDER_REQUEST",
                },
              ],
            },
            {
              type: "table",
              caption: "Bagian tab Kasir dan fungsinya",
              headers: ["Bagian layar", "Dipakai untuk", "Perhatian kasir"],
              rows: [
                [
                  "Cari menu...",
                  "Menemukan menu dengan cepat saat antrean panjang",
                  "Ketik nama menu; periksa menu tidak tersedia sebelum menawarkannya",
                ],
                [
                  "Keranjang Kasir",
                  "Menyusun item, jumlah, dan total sebelum diteruskan",
                  "Samakan total di keranjang dengan yang disebutkan ke pelanggan",
                ],
                [
                  "Takeaway / Bawa Pulang atau Meja {kode} ({area})",
                  "Menentukan apakah pesanan diantar ke meja atau diambil pelanggan",
                  "Meja yang salah = makanan tertukar; Pindai QR meja membantu bila ragu",
                ],
                [
                  "Nama pelanggan (opsional)",
                  "Label pelanggan pada tagihan. Default: Tamu Kasir. Panjang nama: 2 sampai 60 karakter",
                  "Jangan isi nama staf atau nama panjang melebihi 60 karakter",
                ],
                [
                  "Buat pesanan",
                  "Membuat, mengirim, menerima pesanan sekaligus dan mencetak Struk {outlet}",
                  "Satu klik, tunggu struk; klik ganda berisiko mencatat pekerjaan dua kali",
                ],
              ],
            },
          ],
        },
        {
          id: "peran-dan-batasan-tab-kasir",
          heading: "Siapa Boleh Apa di Kasir",
          blocks: [
            {
              type: "comparison",
              leftTitle: "Boleh membuka shift & memakai Kasir",
              rightTitle: "Tidak untuk pembayaran tunai",
              leftBadge: "owner · admin · manager · cashier",
              rightBadge: "kitchen",
              rows: [
                {
                  topic: "Buka Shift Kasir",
                  left: "owner, admin, manager, cashier mengisi Modal kas awal dan membuka shift",
                  right: "kitchen tidak membuka shift. Pembayaran tunai tetap terkunci sampai kasir membuka shift",
                },
                {
                  topic: "Buat pesanan",
                  left: "Kasir menyusun Keranjang Kasir dan mengklik Buat pesanan",
                  right: "Pesanan dapur tetap berjalan lewat tab Dapur; statusnya mengikuti state machine",
                },
                {
                  topic: "Pembatalan item",
                  left: "Hanya owner, admin, dan manager. Penjelasannya ada di halaman Tagihan, Pembayaran & Pembatalan",
                  right: "cashier dan kitchen tidak dapat membatalkan item untuk refund",
                },
              ],
            },
            {
              type: "checklist",
              title: "Checklist kasir sebelum Buat pesanan",
              items: [
                {
                  label: "Lencana menunjukkan Shift: Terbuka",
                  detail: "Bila banner Shift Belum Dibuka masih tampil, pembayaran tunai belum boleh diterima sama sekali.",
                },
                {
                  label: "Tujuan sudah benar: Takeaway atau Meja {kode} ({area})",
                  detail: "Pindai QR meja bila kode meja tidak yakin.",
                },
                {
                  label: "Nama pelanggan sesuai aturan (2 sampai 60 karakter)",
                  detail: "Kosongkan untuk Tamu Kasir bila pelanggan tidak menyebutkan nama.",
                },
                {
                  label: "Total keranjang sudah dibacakan ke pelanggan",
                  detail: "Cocokkan sebelum Buat pesanan mencetak Struk {outlet}.",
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
        "Status pesanan dari masuk sampai selesai dan cara membaca antrean kerja di layar dapur.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "cashier-kitchen-state-machine",
      sections: [
        {
          id: "tab-dapur-antrean-kerja",
          heading: "Cara kerja tab Dapur",
          blocks: [
            {
              type: "paragraph",
              text: "Tab Dapur adalah layar kerja bersama untuk tim dapur dan kasir. Tab ini terlihat oleh owner, admin, manager, cashier, dan kitchen. Setiap kartu pesanan menunjukkan item, meja atau Takeaway, dan tombol berikutnya yang berlaku untuk status saat ini.",
            },
            {
              type: "visual",
              visualId: "cashier-kitchen-state-machine",
              title: "Status pesanan kasir dan dapur",
              caption:
                "HELD_FOR_PAYMENT hanya muncul untuk PREPAY. Urutan berikutnya adalah QUEUED → PREPARING → READY → DELIVERED atau PICKED_UP. CANCELLED adalah status akhir bila pesanan dibatalkan.",
            },
            {
              type: "callout",
              tone: "info",
              title: "Layar diperbarui setiap 15 detik",
              body: "Snapshot tab Dapur diperbarui setiap 15 detik selama tab terlihat. Bila layar belum berubah setelah Anda kembali ke meja dapur, klik Muat Ulang. Baca status dari kartu terbaru, bukan dari ingatan.",
              items: [
                "Snapshot diperbarui tiap 15 detik selama tab terlihat.",
                "Klik Muat Ulang kapan pun Anda ragu.",
                "Status hanya maju lewat tombol yang sah untuk status saat ini.",
              ],
            },
          ],
        },
        {
          id: "state-machine-pesanan",
          heading: "Urutan status pesanan",
          blocks: [
            {
              type: "table",
              caption: "Urutan status dan artinya di dapur",
              headers: ["Status", "Artinya", "Tombol berikutnya"],
              rows: [
                [
                  "HELD_FOR_PAYMENT",
                  "Pesanan PREPAY ditahan menunggu pembayaran. Status ini hanya muncul bila kasir memakai PREPAY",
                  "Menunggu pembayaran selesai; bukan antrean masak",
                ],
                [
                  "QUEUED",
                  "Sudah diterima dan menunggu dimasak",
                  "Siapkan",
                ],
                [
                  "PREPARING",
                  "Sedang dimasak oleh dapur",
                  "Siap Saji",
                ],
                [
                  "READY",
                  "Selesai dimasak, menunggu diserahkan",
                  "Diambil (takeaway) / Diantar (dine-in)",
                ],
                [
                  "DELIVERED",
                  "Sudah diantar ke meja. Status akhir untuk dine-in",
                  "Selesai",
                ],
                [
                  "PICKED_UP",
                  "Sudah diambil pelanggan. Status akhir untuk takeaway",
                  "Selesai",
                ],
                [
                  "CANCELLED",
                  "Dibatalkan. Status akhir, tidak dapat dimasak lagi",
                  "Tidak ada",
                ],
              ],
            },
            {
              type: "paragraph",
              text: "READY berakhir sebagai DELIVERED untuk makan di tempat atau PICKED_UP untuk dibawa pulang. Tombol akhir yang salah membuat pesanan tampak selesai di tempat yang salah. Cocokkan jenis pesanan pada kartu sebelum menekan tombol penyerahan.",
            },
          ],
        },
        {
          id: "langkah-dapur",
          heading: "Tombol status di setiap kartu pesanan",
          blocks: [
            {
              type: "steps",
              title: "Langkah pada satu kartu, dari QUEUED sampai selesai",
              steps: [
                {
                  title: "Tekan Siapkan pada kartu QUEUED",
                  description:
                    "Kartu berpindah ke PREPARING. Status tersebut memberi tahu kasir dan tim bahwa dapur sudah mulai memasak pesanan itu.",
                  badge: "Siapkan → PREPARING",
                },
                {
                  title: "Masak, lalu tekan Siap Saji",
                  description:
                    "Setelah semua item di kartu selesai, tekan Siap Saji. Kartu berpindah ke READY dan menunggu penyerahan. Status READY belum berarti pesanan sudah sampai ke pelanggan.",
                  badge: "Siap Saji → READY",
                },
                {
                  title: "Serahkan: Diambil atau Diantar",
                  description:
                    "Untuk Takeaway tekan Diambil sehingga status menjadi PICKED_UP. Untuk dine-in tekan Diantar sehingga status menjadi DELIVERED. Dua tombol ini tidak dapat dipertukarkan.",
                  badge: "Diambil / Diantar",
                },
                {
                  title: "Bila kartu belum berubah, klik Muat Ulang",
                  description:
                    "Snapshot diperbarui tiap 15 detik saat tab terlihat. Bila tombol pada kartu tidak sesuai dengan tampilan terbaru, klik Muat Ulang dan baca kartu terbaru sebelum menekan tombol apa pun.",
                  badge: "Muat Ulang",
                },
              ],
            },
            {
              type: "comparison",
              leftTitle: "Takeaway / Bawa Pulang",
              rightTitle: "Dine-in (di meja)",
              rows: [
                {
                  topic: "Akhir READY",
                  left: "Tekan Diambil → PICKED_UP",
                  right: "Tekan Diantar → DELIVERED",
                },
                {
                  topic: "Yang menerima",
                  left: "Pelanggan mengambil sendiri di meja kasir/serah terima",
                  right: "Staf mengantar ke Meja {kode} ({area})",
                },
                {
                  topic: "Risiko salah tombol",
                  left: "Diantar membuat pesanan tampak terkirim padahal belum diambil",
                  right: "Diambil membuat pesanan tampak selesai padahal belum sampai ke meja",
                },
              ],
            },
          ],
        },
        {
          id: "checklist-dapur",
          heading: "Checklist kerja dapur",
          blocks: [
            {
              type: "checklist",
              title: "Setiap kartu, setiap kali",
              items: [
                {
                  label: "Baca jenis pesanan sebelum menekan tombol akhir",
                  detail: "Takeaway berakhir PICKED_UP; dine-in berakhir DELIVERED.",
                },
                {
                  label: "Siapkan hanya saat benar-benar mulai memasak",
                  detail: "Loncatan status memberi tahu kasir bahwa pekerjaan sedang berjalan.",
                },
                {
                  label: "Siap Saji hanya setelah semua item di kartu selesai",
                  detail: "READY berarti siap diserahkan, bukan siap sebagian.",
                },
                {
                  label: "Kartu HELD_FOR_PAYMENT bukan antrean masak",
                  detail: "Status ini hanya untuk PREPAY yang menunggu pembayaran.",
                },
                {
                  label: "Ragu dengan layar? Klik Muat Ulang",
                  detail: "Snapshot diperbarui tiap 15 detik selama tab Dapur terlihat.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Status CANCELLED tidak dapat diubah di tab Dapur",
              body: "Kartu berstatus CANCELLED tidak dapat dimasak, diserahkan, atau diubah kembali dari tab Dapur. Bila pelanggan masih memerlukan pesanan yang sama, buat pesanan kasir baru lewat tab Kasir. Pastikan shift sudah dibuka dan pembayaran sudah benar sebelum membuat pesanan baru.",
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
        "Kapan menerima dan kapan menolak pesanan online, serta dampak keputusan tersebut bagi pelanggan, dapur, dan stok.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-orders",
      sections: [
        {
          id: "tab-pesanan-requested",
          heading: "Menjawab pesanan di tab Pesanan ({n})",
          blocks: [
            {
              type: "paragraph",
              text: "Pesanan pelanggan dari katalog online tiba sebagai REQUESTED dan menunggu jawaban Anda di tab Pesanan ({n}). Angka dalam kurung menunjukkan jumlah pesanan yang belum dijawab. Angka tersebut bukan total penjualan dan bukan antrean dapur. Selama statusnya REQUESTED, dapur belum memasak pesanan tersebut.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-orders",
              title: "Bagian tab Pesanan",
              caption:
                "Tab Pesanan menampilkan pesanan REQUESTED untuk diterima atau ditolak. Tab Staf di sebelahnya menampung Permintaan bantuan meja dari pelanggan yang sudah duduk.",
            },
            {
              type: "callout",
              tone: "tip",
              title: "Periksa kartu sebelum menjawab",
              body: "Baca item, jumlah, dan tujuan meja atau takeaway sebelum menjawab. Terima pesanan hanya bila pesanan dapat dimasak sekarang. Bila stok atau kapasitas tidak memungkinkan, tekan Tolak pesanan. Penolakan yang jelas lebih baik daripada pesanan diterima tetapi tidak dapat dikerjakan.",
            },
          ],
        },
        {
          id: "terima-atau-tolak",
          heading: "Terima Pesanan atau Tolak Pesanan",
          blocks: [
            {
              type: "steps",
              title: "Menanggapi satu pesanan masuk",
              steps: [
                {
                  title: "Buka tab Pesanan ({n}) dan baca kartunya",
                  description:
                    "Periksa item, jumlah, dan tujuan meja atau takeaway. Membaca kartu REQUESTED secara terburu-buru sering menyebabkan kesalahan.",
                  badge: "Pesanan ({n})",
                },
                {
                  title: "Bisa dimasak sekarang? Terima pesanan",
                  description:
                    "Tekan Terima pesanan bila stok dan kapasitas memungkinkan. Pesanan berpindah ke alur dapur dan tim memasak dari status berikutnya yang sah.",
                  badge: "Terima pesanan",
                },
                {
                  title: "Tidak bisa? Tolak pesanan",
                  description:
                    "Tekan Tolak pesanan. Di Portal Produksi, isi Alasan penolakan (opsional) bila perlu. Konfirmasi dengan Ya, tolak pesanan, atau pilih Batal untuk membatalkan penolakan tanpa mengirim apa pun.",
                  badge: "Ya, tolak pesanan / Batal",
                },
              ],
            },
            {
              type: "callout",
              tone: "demo",
              title: "Catatan Demo/Starter vs Portal Produksi",
              body: "Di aplikasi Demo/Starter, alasan penolakan wajib diisi, minimal 3 karakter. Di Portal Produksi, Alasan penolakan (opsional) boleh dikosongkan. Aturan alasan berbeda antara Demo/Starter dan Portal Produksi, jadi periksa permukaan yang sedang Anda pakai sebelum menolak pesanan.",
              items: [
                "Demo/Starter: alasan penolakan minimal 3 karakter.",
                "Portal Produksi: alasan penolakan bersifat opsional.",
                "Konfirmasi tetap sama: Ya, tolak pesanan; Batal membatalkan tindakan.",
              ],
            },
            {
              type: "table",
              caption: "Dampak Terima pesanan dan Tolak pesanan",
              headers: ["Keputusan", "Dampak ke pelanggan", "Dampak ke dapur & stok"],
              rows: [
                [
                  "Terima pesanan",
                  "Pesanan terkonfirmasi dan masuk antrean pengerjaan",
                  "Dapur memasak; stok menu yang dipakai berkurang sesuai item",
                ],
                [
                  "Tolak pesanan dengan Ya, tolak pesanan",
                  "Pelanggan diberi tahu pesanan tidak dapat dipenuhi",
                  "Tidak dimasak; jangan bakar stok untuk pesanan yang sudah ditolak",
                ],
                [
                  "Batal pada dialog penolakan",
                  "Tidak ada dampak. Pesanan tetap REQUESTED dan belum dijawab",
                  "Tetap menunggu jawaban; jangan biarkan kartu terlupakan",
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
              text: "Selain pesanan, pelanggan yang sudah duduk juga dapat mengirim Permintaan bantuan meja lewat tab Staf. Jenis permintaan terlihat dari tombol pada kartu permintaan. Setiap permintaan ditangani staf secara manual dan tidak tertutup otomatis.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Panggil staf",
                  description: "Pelanggan meminta staf datang ke meja. Datangi meja tersebut dan tanyakan keperluannya.",
                  badge: "Permintaan bantuan meja",
                },
                {
                  title: "Minta tagihan",
                  description: "Siapkan tagihan meja tersebut; lanjutkan pembayaran lewat tab Tagihan.",
                },
                {
                  title: "Minta alat makan",
                  description: "Antarkan alat makan yang diminta ke meja sebelum pelanggan perlu menunggu lama.",
                },
                {
                  title: "Bungkus sisa makanan",
                  description: "Siapkan kemasan takeaway untuk sisa makanan pelanggan di meja.",
                },
                {
                  title: "Kendala pesanan",
                  description: "Ada masalah pada pesanan di meja; dengarkan, catat, dan selesaikan atau eskalasikan ke manager.",
                },
                {
                  title: "Tangani lalu Tandai selesai",
                  description: "Tangani membuka penanganan permintaan; Tandai selesai menutupnya hanya setelah kebutuhan pelanggan benar-benar beres.",
                  badge: "Tangani / Tandai selesai",
                },
              ],
            },
            {
              type: "steps",
              title: "Menangani satu permintaan bantuan meja",
              steps: [
                {
                  title: "Baca jenis permintaannya di tab Staf",
                  description:
                    "Panggil staf, Minta tagihan, Minta alat makan, Bungkus sisa makanan, dan Kendala pesanan memerlukan respons yang berbeda. Tangani setiap jenis sesuai keperluannya.",
                },
                {
                  title: "Tekan Tangani untuk mengambil alih",
                  description:
                    "Tangani menandai bahwa permintaan sudah diambil seseorang, sehingga tidak dikerjakan dua orang sekaligus.",
                  badge: "Tangani",
                },
                {
                  title: "Datang, bereskan, lalu Tandai selesai",
                  description:
                    "Tekan Tandai selesai hanya setelah Anda membantu pelanggan. Membaca permintaan saja belum berarti permintaan sudah selesai.",
                  badge: "Tandai selesai",
                },
              ],
            },
          ],
        },
        {
          id: "checklist-pesanan-masuk",
          heading: "Checklist Menjawab Pesanan Masuk",
          blocks: [
            {
              type: "checklist",
              title: "Sebelum antrean makan siang",
              items: [
                {
                  label: "Lencana Pesanan ({n}) terbaca dan terpelihara",
                  detail: "Jawab setiap pesanan REQUESTED dengan Terima pesanan atau Tolak pesanan. Jangan biarkan pesanan tanpa jawaban.",
                },
                {
                  label: "Alasan penolakan sesuai permukaan yang dipakai",
                  detail: "Demo/Starter: minimal 3 karakter. Portal Produksi: Alasan penolakan (opsional) boleh kosong.",
                },
                {
                  label: "Dialog penolakan dikonfirmasi sadar",
                  detail: "Ya, tolak pesanan mengirim penolakan; Batal tidak mengirim apa pun.",
                },
                {
                  label: "Permintaan bantuan meja tidak menumpuk",
                  detail: "Tangani, datang ke meja, lalu Tandai selesai untuk Panggil staf hingga Kendala pesanan.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Pesanan REQUESTED yang tidak dijawab",
              body: "Pesanan REQUESTED yang dibiarkan membuat pelanggan menunggu tanpa kepastian. Bila tab Pesanan ({n}) berhenti bertambah padahal katalog ramai, periksa toggle pesanan outlet. Halaman Troubleshooting Harian menjelaskan status ORDERING_PAUSED.",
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
        "Mencetak tagihan, menerima pembayaran tunai dan non-tunai, serta menangani pembatalan dengan aman.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-shift-close",
      sections: [
        {
          id: "tab-tagihan",
          heading: "Cara membaca tab Tagihan",
          blocks: [
            {
              type: "paragraph",
              text: "Tab Tagihan menampilkan tagihan yang belum lunas. Tab ini boleh dibuka oleh owner, admin, manager, dan cashier. Setiap baris menunjukkan {pelanggan} · {meja/Takeaway} dan Sisa: Rp…, yaitu jumlah yang belum dibayar pada tagihan tersebut. Pakai angka Sisa: Rp… pada baris sebagai jumlah yang harus diterima, bukan total pesanan dari ingatan.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-shift-close",
              title: "Tagihan terbuka dan tutup shift",
              caption:
                "Tagihan yang masih terbuka pada akhir shift menjadi pekerjaan serah terima. Panel Shift Kasir pada Tutup Shift Kasir membaca penerimaan tunai shift ini. Penerimaan tunai tersebut berasal dari tagihan yang sudah lunas.",
            },
            {
              type: "table",
              caption: "Membaca satu baris tagihan",
              headers: ["Bagian baris", "Contoh bentuk", "Makna untuk kasir"],
              rows: [
                [
                  "{pelanggan}",
                  "Nama pelanggan, atau Tamu Kasir untuk pesanan kasir tanpa nama",
                  "Sebutan pelanggan pada tagihan dan struk",
                ],
                [
                  "{meja/Takeaway}",
                  "Kode meja dine-in, atau Takeaway / Bawa Pulang",
                  "Pesanan ini milik meja mana, atau diambil pelanggan",
                ],
                [
                  "Sisa: Rp…",
                  "Sisa tagihan yang belum dibayar",
                  "Jumlah yang harus diminta dan diterima sebelum tagihan dianggap lunas",
                ],
                [
                  "Terima Tunai & Cetak Struk",
                  "Tombol penerimaan tunai pada baris tagihan",
                  "Menerima tunai sebesar sisa dan mencetak struk pembayaran",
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
              title: "Menerima pembayaran tunai yang benar",
              steps: [
                {
                  title: "Pastikan shift terbuka",
                  description:
                    "Pembayaran tunai terkunci sampai shift kasir dibuka. Bila banner Shift Belum Dibuka tampil, buka shift dengan Modal kas awal terlebih dahulu. Jangan menerima tunai di luar shift.",
                  badge: "Shift: Terbuka",
                },
                {
                  title: "Buka baris tagihan dan bacakan Sisa: Rp…",
                  description:
                    "Samakan {pelanggan} · {meja/Takeaway} dan sisa tagihan dengan pelanggan sebelum uang berpindah tangan.",
                },
                {
                  title: "Tekan Terima Tunai & Cetak Struk",
                  description:
                    "Tombol ini menerima tunai untuk sisa tagihan dan mencetak struknya. Berikan struk kepada pelanggan dan hitung kembalian dari uang yang benar-benar diterima.",
                  badge: "Terima Tunai & Cetak Struk",
                },
                {
                  title: "Periksa sisa berikutnya",
                  description:
                    "Tagihan yang lunas keluar dari pekerjaan aktif. Tagihan dengan Sisa: Rp… lebih besar dari nol tetap menjadi Tagihan terbuka untuk serah terima shift.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Jangan menerima tunai sebelum shift dibuka",
              body: "Kas diharapkan dihitung dari Modal kas awal + Penerimaan tunai shift ini. Penerimaan tunai sebelum Buka Shift Kasir tidak masuk dalam hitungan tersebut, jadi selisih pada akhir hari sulit ditelusuri. Buka shift terlebih dahulu, lalu terima tunai.",
            },
          ],
        },
        {
          id: "pembatalan-item-refund",
          heading: "Batalkan Item: Khusus Owner, Admin, Manager",
          blocks: [
            {
              type: "paragraph",
              text: "Pembatalan item dan refund mengubah jumlah tagihan dan penerimaan kas. Batalkan item hanya tersedia untuk owner, admin, dan manager. Cashier dan kitchen tidak dapat membatalkan item. Bila pelanggan meminta pembatalan, panggil manager dan jangan menjanjikan refund dari meja kasir.",
            },
            {
              type: "steps",
              title: "Alur pembatalan item yang sah",
              steps: [
                {
                  title: "Panggil owner, admin, atau manager",
                  description:
                    "Hanya tiga peran itu yang dapat membuka Batalkan item. Cashier dan kitchen berhenti di sini dan menyerahkan keputusan ke manager.",
                  badge: "owner · admin · manager",
                },
                {
                  title: "Tekan Batalkan item pada item yang salah",
                  description:
                    "Pilih item yang benar-benar dibatalkan pada tagihan; jangan membatalkan item yang sudah dimasak dan diserahkan tanpa verifikasi manager.",
                  badge: "Batalkan item",
                },
                {
                  title: "Isi Alasan pembatalan (wajib), lalu Ya, batalkan item",
                  description:
                    "Alasan pembatalan wajib diisi. Tanpa alasan, pembatalan tidak dilanjutkan. Konfirmasi dengan Ya, batalkan item hanya bila item dan alasannya sudah benar.",
                  badge: "Alasan pembatalan (wajib)",
                },
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Nilai item dikreditkan kembali ke tagihan",
              body: "Pembatalan yang terkonfirmasi mengkreditkan nilai item kembali ke tagihan. Sisa: Rp… berkurang sebesar nilai item tersebut. Pembatalan mengubah tagihan pelanggan dan penerimaan kas shift, jadi hanya owner, admin, dan manager yang boleh melakukan tindakan ini.",
              items: [
                "owner / admin / manager: boleh Batalkan item dengan alasan wajib.",
                "cashier / kitchen: tidak dapat membatalkan item atau memberi refund.",
                "Setelah batal, bacakan ulang Sisa: Rp… kepada pelanggan sebelum menerima pembayaran.",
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
              leftTitle: "Boleh dilakukan kasir",
              rightTitle: "Harus kata manager",
              rows: [
                {
                  topic: "Melihat & menerima pembayaran",
                  left: "Tab Tagihan untuk owner, admin, manager, cashier; Terima Tunai & Cetak Struk setelah shift terbuka",
                  right: "Tidak ada",
                },
                {
                  topic: "Batalkan item & refund",
                  left: "Tidak boleh untuk cashier dan kitchen",
                  right: "Hanya owner, admin, manager dengan Alasan pembatalan (wajib)",
                },
                {
                  topic: "Akibat ke tagihan",
                  left: "Pembayaran mengurangi Sisa: Rp… sampai lunas",
                  right: "Pembatalan mengkreditkan nilai item kembali; Sisa berkurang",
                },
              ],
            },
            {
              type: "checklist",
              title: "Sebelum menyerahkan tagihan ke pelanggan",
              items: [
                {
                  label: "Shift: Terbuka sudah tampil di header",
                  detail: "Tanpa itu pembayaran tunai terkunci dan tidak boleh diterima.",
                },
                {
                  label: "{pelanggan} · {meja/Takeaway} dan Sisa: Rp… sudah dicocokkan",
                  detail: "Bacakan sisa tagihan; jangan menagih dari ingatan.",
                },
                {
                  label: "Pembatalan hanya oleh owner/admin/manager",
                  detail: "Alasan pembatalan (wajib) terisi sebelum Ya, batalkan item.",
                },
                {
                  label: "Struk diberikan setelah Terima Tunai & Cetak Struk",
                  detail: "Hitung kembalian dari uang yang benar-benar diterima.",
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
        "Menutup shift, menghitung kas fisik, dan merekonsiliasi selisih sebelum menyerahkan laporan ke owner.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-rekap",
      sections: [
        {
          id: "tutup-shift-kasir",
          heading: "Menutup shift di panel Shift Kasir",
          blocks: [
            {
              type: "paragraph",
              text: "Tutup Shift Kasir berada di panel Shift Kasir. Layar membandingkan Kas diharapkan dengan Uang tunai terhitung (Rp) yang Anda ketik dari hasil hitungan laci. Kas diharapkan berasal dari Modal kas awal ditambah Penerimaan tunai shift ini.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-shift-close",
              title: "Bagian layar tutup shift",
              caption:
                "Kas diharapkan berasal dari Modal kas awal + Penerimaan tunai shift ini. Uang tunai terhitung adalah hasil hitungan fisik laci; selisih keduanya adalah Selisih.",
            },
            {
              type: "steps",
              title: "Menutup shift langkah demi langkah",
              steps: [
                {
                  title: "Selesaikan tagihan terbuka terakhir",
                  description:
                    "Periksa Tagihan terbuka dan selesaikan yang dapat diselesaikan sekarang, atau catat dengan jelas mana yang diserahkan ke shift berikutnya. Jangan menutup shift dengan tagihan menggantung tanpa catatan.",
                  badge: "Tagihan terbuka",
                },
                {
                  title: "Hitung kas fisik di laci",
                  description:
                    "Hitung uang menurut denominasi, lalu jumlahkan. Jumlah hasil hitungan tersebut menjadi Uang tunai terhitung (Rp). Jangan memakai angka perkiraan.",
                },
                {
                  title: "Buka Tutup Shift Kasir dan ketik Uang tunai terhitung (Rp)",
                  description:
                    "Layar menampilkan Kas diharapkan (Modal kas awal + Penerimaan tunai shift ini) untuk dibandingkan dengan hitungan fisik Anda.",
                  badge: "Tutup Shift Kasir",
                },
                {
                  title: "Baca Selisih sebelum menutup",
                  description:
                    "Selisih adalah Kas diharapkan dikurangi Uang tunai terhitung (Rp). Bila selisih nol, tutup shift dapat dilanjutkan. Bila selisih tidak nol, Anda wajib mengisi alasan. Penjelasan alasannya ada di bagian berikut.",
                  badge: "Selisih",
                },
              ],
            },
          ],
        },
        {
          id: "selisih-wajib-alasan",
          heading: "Bila Selisih Tidak Nol, Alasan Wajib",
          blocks: [
            {
              type: "callout",
              tone: "warning",
              title: "Alasan selisih / catatan tutup shift wajib diisi bila Selisih ≠ 0",
              body: "Bila Kas diharapkan tidak sama dengan Uang tunai terhitung (Rp), selisih dapat berasal dari kembalian yang keliru, pembayaran yang belum tercatat, pengambilan uang untuk keperluan outlet, atau kesalahan hitung. Tulis Alasan selisih / catatan tutup shift yang spesifik. Owner membaca alasan tersebut bersama angka selisih.",
              items: [
                "Hitung ulang sekali sebelum menulis alasan. Kesalahan hitung sering menjadi penyebab selisih.",
                "Periksa Tagihan terbuka dan penerimaan tunai shift ini untuk pembayaran yang belum tercatat.",
                "Tulis alasan spesifik, bukan sekadar “selisih kas”.",
              ],
            },
            {
              type: "table",
              caption: "Membaca penutupan shift",
              headers: ["Angka", "Sumbernya", "Cara membacanya"],
              rows: [
                [
                  "Modal kas awal",
                  "Dicatat saat Buka Shift Kasir",
                  "Titik nol kas shift",
                ],
                [
                  "Penerimaan tunai shift ini",
                  "Total tunai diterima selama shift berjalan",
                  "Ditambahkan ke modal awal",
                ],
                [
                  "Kas diharapkan",
                  "Modal kas awal + Penerimaan tunai shift ini",
                  "Jumlah uang yang seharusnya ada di laci",
                ],
                [
                  "Uang tunai terhitung (Rp)",
                  "Hasil hitungan fisik Anda di akhir shift",
                  "Jumlah yang benar-benar ada di laci",
                ],
                [
                  "Selisih",
                  "Kas diharapkan dibandingkan Uang tunai terhitung (Rp)",
                  "Nol = bersih. Tidak nol = Alasan selisih / catatan tutup shift wajib",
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
                "Setelah Tutup Shift Kasir, periksa Rekap Shift / Ringkasan Harian: penjualan, penerimaan tunai, tagihan terbuka yang diserahkan, dan selisih yang sudah dijelaskan.",
            },
            {
              type: "paragraph",
              text: "Setelah menekan Tutup Shift Kasir, periksa Rekap Shift dan Ringkasan Harian. Kedua tampilan tersebut menunjukkan penjualan, penerimaan tunai, tagihan terbuka yang diserahkan, dan selisih yang sudah dijelaskan. Serahkan angka pada rekap sebagai dasar serah terima, bukan ingatan Anda.",
            },
            {
              type: "checklist",
              title: "Checklist serah terima tutup shift",
              items: [
                {
                  label: "Tagihan terbuka sudah dibereskan atau diserahkan tertulis jumlahnya",
                  detail: "Sebutkan {pelanggan} · {meja/Takeaway} dan Sisa: Rp… untuk setiap tagihan yang berpindah tangan.",
                },
                {
                  label: "Uang tunai terhitung (Rp) adalah hasil hitungan fisik",
                  detail: "Bukan angka Kas diharapkan yang disalin untuk terlihat cocok.",
                },
                {
                  label: "Selisih ≠ 0 disertai Alasan selisih / catatan tutup shift",
                  detail: "Alasan wajib diisi dan harus spesifik. Tanpa alasan yang jelas, selisih tidak dapat ditelusuri pada serah terima.",
                },
                {
                  label: "Rekap Shift / Ringkasan Harian sudah diperiksa",
                  detail: "Cocokkan penjualan dan penerimaan tunai shift ini dengan catatan Anda.",
                },
                {
                  label: "Laci dan catatan diserahkan ke orang berikutnya",
                  detail: "Shift berikutnya membuka dengan Modal kas awal dari serah terima yang jelas.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Jangan menyalin Kas diharapkan untuk menutup selisih",
              body: "Alasan yang spesifik memberi owner dasar untuk menindaklanjuti selisih, misalnya kembalian keliru, hasil hitung ulang, atau pembayaran tertunda. Jangan menyalin Kas diharapkan ke Uang tunai terhitung (Rp) agar terlihat cocok. Salinan tersebut menyembunyikan selisih dan membuat serah terima berikutnya tidak dapat ditelusuri.",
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
        "Pohon keputusan untuk masalah operasional harian: tidak bisa masuk, pesanan macet, printer, dan jaringan.",
      readingTimeMinutes: 8,
      lastUpdated: "2026-12-07",
      leadVisual: "troubleshooting-decision-tree",
      sections: [
        {
          id: "pohon-keputusan",
          heading: "Periksa masalah dari gejalanya",
          blocks: [
            {
              type: "paragraph",
              text: "Masalah harian di kasir dan dapur umumnya berasal dari lima sebab: shift belum dibuka, pesanan outlet sedang dipause, notifikasi mati pada perangkat pemantau, sesi login biometrik kedaluwarsa atau terkunci, atau layar belum diperbarui. Pohon keputusan di bawah mengurutkan pemeriksaan dari gejala yang terlihat. Ikuti urutan tersebut dari gejala yang sesuai.",
            },
            {
              type: "visual",
              visualId: "troubleshooting-decision-tree",
              title: "Pohon keputusan troubleshooting harian",
              caption:
                "Pembayaran tunai terkunci, pesanan berhenti, notifikasi diam, login terkunci, dan layar belum diperbarui. Setiap gejala bercabang ke pemeriksaan dan perbaikan yang berbeda.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Tunai terkunci",
                  description: "Banner Shift Belum Dibuka: pembayaran tunai tidak dapat diterima sebelum shift kasir dibuka.",
                  badge: "1",
                },
                {
                  title: "Pesanan berhenti",
                  description: "Toggle outlet ORDERING_PAUSED mematikan pesanan online meski katalog terlihat ramai.",
                  badge: "2",
                },
                {
                  title: "Notifikasi diam",
                  description: "Android tanpa izin/FCM aktif, atau aplikasi desktop Windows yang sudah ditutup.",
                  badge: "3",
                },
                {
                  title: "Login biometrik terkunci",
                  description: "Sesi kedaluwarsa atau Strong Biometric Lock menunggu dibuka; mulai ulang dari tampiloka://auth/start.",
                  badge: "4",
                },
                {
                  title: "Layar belum berubah",
                  description: "Snapshot belum diperbarui: klik Muat Ulang atau periksa koneksi sebelum menekan tombol apa pun.",
                  badge: "5",
                },
                {
                  title: "Masih buntu?",
                  description: "Catat gejala, waktu, outlet, dan langkah yang sudah dicoba. Serahkan catatan tersebut ke owner atau manager sebagai bahan pemeriksaan.",
                  badge: "Eskalasi",
                },
              ],
            },
          ],
        },
        {
          id: "lima-insiden-harian",
          heading: "Lima masalah harian dan perbaikannya",
          blocks: [
            {
              type: "steps",
              title: "Diagnosis berurutan untuk lima insiden teratas",
              steps: [
                {
                  title: "1. Pembayaran tunai terkunci",
                  description:
                    "Gejala: banner Shift Belum Dibuka tampil. Perbaikan: hitung laci, isi Modal kas awal, klik Buka Shift Kasir (owner, admin, manager, cashier), lalu pastikan lencana berubah menjadi Shift: Terbuka. Jangan menerima tunai sebelum lencana berubah.",
                  badge: "Shift: Terbuka",
                },
                {
                  title: "2. Pesanan berhenti datang",
                  description:
                    "Gejala: katalog ramai, tetapi tab Pesanan ({n}) tidak bertambah. Periksa toggle pesanan outlet. Status ORDERING_PAUSED berarti pesanan online outlet dipause oleh owner atau manager. Minta owner atau manager memeriksa kendali outlet dan menyalakan kembali bila outlet ingin menerima pesanan. Jangan mencari sebab lain sebelum toggle diperiksa.",
                  badge: "ORDERING_PAUSED",
                },
                {
                  title: "3. Notifikasi diam",
                  description:
                    "Bedakan perangkatnya. Android: pastikan izin notifikasi diberikan dan Aktifkan notifikasi pesanan menyala di panel Perangkat dan pembaruan untuk outlet ini. Push FCM berjalan per perangkat per outlet. Windows: Aktifkan notifikasi saat aplikasi terbuka hanya memindai antrean outlet aktif setiap 15 detik selama aplikasi terbuka. Bila aplikasi tertutup, tidak ada bunyi pada desktop. Buka kembali aplikasi, atau andalkan perangkat Android dengan FCM aktif.",
                  badge: "FCM vs polling 15 detik",
                },
                {
                  title: "4. Biometrik terkunci atau login kedaluwarsa",
                  description:
                    "Gejala: Buka dengan biometrik menolak, atau sesi Android sudah habis. Kunci sesi tidak memperbarui sesi yang kedaluwarsa. Mulai ulang alur masuk dari tampiloka://auth/start, selesaikan masuk di browser sistem, lalu kembali lewat tampiloka://auth/callback. Bila perangkat hilang atau berganti tangan, gunakan Akhiri sesi di perangkat ini.",
                  badge: "tampiloka://auth/start",
                },
                {
                  title: "5. Layar belum berubah",
                  description:
                    "Kartu tidak berubah padahal jam sibuk. Klik Muat Ulang pada tab Dapur atau Pesanan. Snapshot diperbarui tiap 15 detik saat tab terlihat. Tab yang tidak terlihat tidak diperbarui di belakang layar. Bila Muat Ulang tidak mengubah tampilan, periksa koneksi jaringan perangkat, lalu muat ulang lagi sebelum menekan Siapkan, Terima pesanan, atau tombol pembayaran.",
                  badge: "Muat Ulang",
                },
              ],
            },
          ],
        },
        {
          id: "bandingkan-gejala",
          heading: "Bedakan Gejala yang Mirip",
          blocks: [
            {
              type: "comparison",
              leftTitle: "Masalah ini muncul bila…",
              rightTitle: "Bukan masalah ini: periksa ini",
              rows: [
                {
                  topic: "Tunai tidak bisa diterima",
                  left: "Banner Shift Belum Dibuka tampil dan lencana bukan Shift: Terbuka",
                  right: "Layar Dapur belum berubah? Klik Muat Ulang. Sebab dan perbaikannya berbeda dari tunai terkunci",
                },
                {
                  topic: "Pesanan online sepi",
                  left: "Tab Pesanan ({n}) tidak bertambah dan outlet berstatus ORDERING_PAUSED",
                  right: "Tab Dapur belum berubah? Klik Muat Ulang terlebih dahulu",
                },
                {
                  topic: "Tidak ada bunyi pesanan",
                  left: "Android tanpa izin/FCM, atau desktop Windows sudah ditutup",
                  right: "Pesanan sebenarnya masuk tetapi tidak terlihat? Muat Ulang tab Pesanan",
                },
                {
                  topic: "Tidak bisa masuk kembali",
                  left: "Biometrik menolak atau sesi kedaluwarsa. Mulai dari tampiloka://auth/start",
                  right: "Selesaikan login terlebih dahulu. Jangan membuka shift tanpa login",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Jangan menekan tombol sebelum memeriksa gejala",
              body: "ORDERING_PAUSED, layar yang belum diperbarui, dan notifikasi mati dapat terlihat sama dari meja kasir, yaitu tidak ada pesanan baru pada layar. Menekan Terima pesanan pada kartu lama, menerima tunai tanpa shift terbuka, atau memeriksa jaringan sebelum toggle pesanan dapat menambah masalah. Ikuti pemeriksaan sesuai gejala yang terlihat.",
            },
          ],
        },
        {
          id: "checklist-eskalasi",
          heading: "Checklist sebelum eskalasi",
          blocks: [
            {
              type: "checklist",
              title: "Lima masalah harian: periksa sebelum jam sibuk berikutnya",
              items: [
                {
                  label: "Shift: Terbuka tampil di header",
                  detail: "Tunai terkunci selalu berarti shift belum dibuka dengan Modal kas awal.",
                },
                {
                  label: "Toggle outlet bukan ORDERING_PAUSED bila ingin pesanan online",
                  detail: "Minta owner/manager memeriksa kendali outlet bila Pesanan ({n}) berhenti bertambah.",
                },
                {
                  label: "Perangkat pemantau berbunyi pada uji terakhir",
                  detail: "Android: Aktifkan notifikasi pesanan per perangkat per outlet via FCM. Windows: aplikasi tetap terbuka, polling tiap 15 detik.",
                },
                {
                  label: "Login Android dapat dibuka kembali",
                  detail: "Biometrik berfungsi; bila kedaluwarsa, mulai dari tampiloka://auth/start dan kembali via tampiloka://auth/callback.",
                },
                {
                  label: "Muat Ulang sudah diklik pada tab Dapur dan Pesanan",
                  detail: "Snapshot diperbarui tiap 15 detik saat tab terlihat. Periksa koneksi bila Muat Ulang tidak membantu.",
                },
                {
                  label: "Catatan eskalasi siap diserahkan",
                  detail: "Tulis gejala, waktu kejadian, outlet, dan langkah yang sudah dicoba. Jangan menulis tebakan penyebab.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Satu gejala, satu sebab pertama yang diperiksa",
              body: "Tunai terkunci: periksa shift. Pesanan berhenti: periksa ORDERING_PAUSED. Bunyi hilang: periksa izin atau FCM Android dan status aplikasi desktop. Login menolak: mulai dari tampiloka://auth/start. Kartu tidak berubah: klik Muat Ulang dan periksa koneksi. Periksa gejala tersebut secara berurutan sebelum jam sibuk dimulai.",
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
      title: "Install & Sign In (Web, APK, Desktop)",
      summary:
        "Three ways to open the Tampiloka POS (web, Android APK, and desktop app), plus the correct first sign-in steps.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "install-channels",
      sections: [
        {
          id: "three-install-paths",
          heading: "Three ways to open the Tampiloka POS",
          blocks: [
            {
              type: "paragraph",
              text: "You can open the Tampiloka POS on the web, on Android, and on Windows desktop. All three options open the same workspace and use the same Bisnis, Layanan, and Outlet, with the same account. The difference is how the app is installed on the device, how you sign in, and how updates and notifications arrive. Pick one option that fits the device at your outlet. Don't install all three on a single device.",
            },
            {
              type: "visual",
              visualId: "install-channels",
              title: "Three ways to open the POS",
              caption:
                "The web version opens in a browser. Android installs from a signed release APK. Windows desktop installs from a signed NSIS installer, and updates are offered inside the app.",
            },
            {
              type: "table",
              caption: "Compare the three paths before you choose",
              headers: ["Path", "How to install / open", "How to sign in", "Updates"],
              rows: [
                [
                  "Web",
                  "Open https://app.tampiloka.site in a browser",
                  "OAuth PKCE S256 via auth.tampiloka.site, with email and password or Google",
                  "Nothing to install. The browser opens the latest server version.",
                ],
                [
                  "Android (direct APK)",
                  "Install the signed release APK from site.tampiloka.app, verify SHA256SUMS",
                  "Sign-in opens the system browser and returns via tampiloka://auth/callback",
                  "Manually download the newest signed APK release",
                ],
                [
                  "Windows Desktop (Tauri)",
                  "Install the signed NSIS installer",
                  "Desktop session after sign-in; updates are offered in-app",
                  "Check for updates (\"Periksa pembaruan\"), then install the Ed25519-signed update",
                ],
              ],
            },
          ],
        },
        {
          id: "sign-in-on-web",
          heading: "Signing In on the Web",
          blocks: [
            {
              type: "paragraph",
              text: "The web option suits shared devices and gets you to your shift quickly. You don't install any files. The browser always opens the latest version from the server, so no old app version is left on the device.",
            },
            {
              type: "steps",
              title: "Web sign-in steps",
              steps: [
                {
                  title: "Open the Tampiloka workspace",
                  description:
                    "Go to https://app.tampiloka.site or start from tampiloka.site/auth/sign-in. Both addresses open the same sign-in flow.",
                },
                {
                  title: "Click Masuk",
                  description:
                    "Choose \"Masuk\". You'll go to auth.tampiloka.site with OAuth PKCE S256. That sign-in flow doesn't store your password on the POS page.",
                },
                {
                  title: "Sign in with email and password, or Google",
                  description:
                    "Sign in with your Tampiloka account email and password, or continue with Google if your account is connected to Google.",
                },
                {
                  title: "Pick a context when offered",
                  description:
                    "The Bisnis, Layanan, and Outlet context selector only appears when you have more than one workspace option. Make sure you are in the correct outlet before opening a shift.",
                  badge: "Bisnis · Layanan · Outlet",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "For a shared device, use the web",
              body: "On a shared cashier computer, use the web option so no install files are left behind between shifts. Sign in, work your shift, then end the session on that device. You don't need to uninstall anything.",
            },
          ],
        },
        {
          id: "sign-in-on-android-apk",
          heading: "Android: install the APK, set up biometric lock, and turn on notifications",
          blocks: [
            {
              type: "paragraph",
              text: "The Android app is available as a signed release APK from site.tampiloka.app. Check the file against the SHA256SUMS published with that release before you install it. If the file fingerprint doesn't match, don't install that APK. Sign-in opens the system browser and returns to the app via tampiloka://auth/callback, so you never type your credentials into the Android app.",
            },
            {
              type: "steps",
              title: "Install and sign in on Android",
              steps: [
                {
                  title: "Download and verify the APK",
                  description:
                    "Download the signed release APK from site.tampiloka.app. Match the file hash against SHA256SUMS from the same release before installing.",
                },
                {
                  title: "Sign in through the system browser",
                  description:
                    "Start sign-in in the app. The system browser opens for authentication, then you return to the app automatically via tampiloka://auth/callback.",
                },
                {
                  title: "Turn on Strong Biometric Lock",
                  description:
                    "Turn on \"Buka dengan biometrik\" to lock the device session. Use \"Kunci sesi\" to lock the session at any time. Use \"Akhiri sesi di perangkat ini\" to end the session on that device. If a device is lost, end that device's session first.",
                  badge: "Buka dengan biometrik",
                },
                {
                  title: "Enable order notifications on this device",
                  description:
                    "In the \"Perangkat dan pembaruan\" panel, turn on \"Aktifkan notifikasi pesanan\". Permission applies per device and per outlet via FCM. Turn it on only for outlets this device monitors.",
                  badge: "Perangkat dan pembaruan",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Direct APK updates must be installed manually",
              body: "A direct APK doesn't update itself inside the app. Download the newest signed APK release and install it to update the app. The in-app store link only applies when Play Store publishing is enabled for that device.",
              items: [
                "Check SHA256SUMS on every new release before installing.",
                "Never install an APK from any source other than site.tampiloka.app.",
                "Tell the owner/manager when a device version lags far behind the latest release.",
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Biometric lock doesn't open a shift",
              body: "Strong Biometric Lock protects the session on one device and gives touch feedback through haptics. The biometric lock doesn't open a shift, take a payment, or replace role permissions. The cashier still opens the shift at the start of work and closes it at the end of work.",
            },
          ],
        },
        {
          id: "sign-in-on-windows-desktop",
          heading: "Windows desktop: NSIS installer and signed updates",
          blocks: [
            {
              type: "paragraph",
              text: "The Windows desktop app is built with Tauri. Install the app with the signed NSIS installer. In-app updates are signed with Ed25519, so the app can install official updates only. Desktop suits a cashier desk that stays on all day.",
            },
            {
              type: "steps",
              title: "Install, sign in, and update on desktop",
              steps: [
                {
                  title: "Install the signed NSIS installer",
                  description:
                    "Run the official installer, then sign in with your Tampiloka account and choose the correct outlet when the context selector appears.",
                },
                {
                  title: "Check for updates in-app",
                  description:
                    "Use \"Periksa pembaruan\" to check for a newer release. Then use \"Pasang pembaruan bertanda tangan\" to install it. The app rejects updates that aren't officially signed.",
                  badge: "Periksa pembaruan",
                },
                {
                  title: "Turn on notifications while the app is open",
                  description:
                    "At a desk that monitors orders, turn on \"Aktifkan notifikasi saat aplikasi terbuka\". The app polls the active outlet queue every 15 seconds while it's open.",
                  badge: "Every 15 seconds",
                },
              ],
            },
            {
              type: "comparison",
              leftTitle: "Android",
              rightTitle: "Windows Desktop",
              leftBadge: "FCM push",
              rightBadge: "15-second polling",
              rows: [
                {
                  topic: "Order notifications",
                  left: "Per-device, per-outlet push via FCM; can sound while the app is closed if permission is granted",
                  right: "Polls the active outlet queue every 15 seconds only while the app is open, not OS push when the app is closed",
                },
                {
                  topic: "Updates",
                  left: "Manually download and install the newest signed APK release",
                  right: "Check for updates (\"Periksa pembaruan\"), then install the Ed25519-signed update in-app",
                },
                {
                  topic: "Session lock",
                  left: "Strong Biometric Lock: Buka dengan biometrik, Kunci sesi, Akhiri sesi di perangkat ini",
                  right: "A normal desktop session; lock the device through the operating system when needed",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Desktop notifications stop when the app is closed",
              body: "Desktop notifications work only while the app is open and polling the queue every 15 seconds. If the app is closed, the computer is off, or the network drops, desktop won't sound for new orders. Rely on an Android device with FCM permission turned on, or keep the web Dapur and Pesanan tabs open.",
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
                  label: "Signed in to the correct outlet",
                  detail: "The Bisnis, Layanan, and Outlet selector appears only when you have more than one option. When the selector appears, check the outlet carefully before you choose.",
                },
                {
                  label: "Notifications on at the monitoring device",
                  detail: "Android: enable toggle \"Aktifkan notifikasi pesanan\" (Enable order notifications) in the \"Perangkat dan pembaruan\" panel. Desktop: enable \"Aktifkan notifikasi saat aplikasi terbuka\" (Enable notifications while the app is open) and leave the app open.",
                },
                {
                  label: "Biometrics on for a personal device",
                  detail: "Enable Buka dengan biometrik and understand Kunci sesi and Akhiri sesi di perangkat ini before the device changes hands.",
                },
                {
                  label: "App versions are current",
                  detail: "Android: install the newest signed APK. Desktop: run Periksa pembaruan until no signed update is pending.",
                },
                {
                  label: "Ready to open the shift",
                  detail: "Continue to the next page: cash cannot be taken before the cashier shift is opened.",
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
        "Open a shift with the starting cash float, then run everyday cashier transactions in POS mode.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-cashier",
      sections: [
        {
          id: "shift-first-rule",
          heading: "Open the shift before you take cash",
          blocks: [
            {
              type: "paragraph",
              text: "Cash payment stays locked until you open the cashier shift. The shift cash calculation starts from the starting float you record when the shift opens. Without that starting point, you can't check the cash at the end of the day against a recorded opening amount.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-cashier",
              title: "Parts of the cashier screen",
              caption:
                "The Kasir tab holds menu search, Keranjang Kasir, the Takeaway or table choice, and Buat pesanan. The header shift badge shows whether cash payment may be taken.",
            },
            {
              type: "callout",
              tone: "warning",
              title: "Shift Belum Dibuka: pembayaran tunai tidak dapat diterima sebelum shift kasir dibuka.",
              body: "If this banner appears, stop. Don't take cash, don't mention a price, and don't pile up cash orders. Open the shift first. The steps below show how.",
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
                    "Count the cash in the drawer that will become Modal kas awal, including coins, small notes, and change from the previous shift.",
                },
                {
                  title: "Enter Modal kas awal",
                  description:
                    "Type the amount you counted. That amount becomes part of Kas diharapkan at close, together with this shift's cash takings.",
                  badge: "Modal kas awal",
                },
                {
                  title: "Click Buka Shift Kasir",
                  description:
                    "Buka Shift Kasir may only be clicked by owner, admin, manager, or cashier roles. The kitchen role does not open a cash shift.",
                  badge: "owner · admin · manager · cashier",
                },
                {
                  title: "Wait for the header badge to change",
                  description:
                    "The shift badge switches to Shift: Terbuka. Only now may cash be taken and cashier sales recorded as cash.",
                  badge: "Shift: Terbuka",
                },
              ],
            },
            {
              type: "paragraph",
              text: "Record the same Modal kas awal in the outlet shift notes if your outlet keeps a companion notebook. If the on-screen figure and the drawer figure already differ at the start, recount now. The difference at the start will show as Selisih at close.",
            },
          ],
        },
        {
          id: "cashier-tab-transactions",
          heading: "Transactions on the Kasir Tab",
          blocks: [
            {
              type: "steps",
              title: "Steps to create a cashier order",
              steps: [
                {
                  title: "Search and tap the menu",
                  description:
                    "Use Cari menu... to find an item, then tap it into Keranjang Kasir. Check quantities and item notes before continuing.",
                  badge: "Cari menu... · Keranjang Kasir",
                },
                {
                  title: "Choose the order destination",
                  description:
                    "Choose \"Takeaway / Bawa Pulang\" or a table shown as \"Meja {kode} ({area})\". On a device with a camera, use \"Pindai QR meja\" to pick the table.",
                  badge: "Takeaway / Bawa Pulang",
                },
                {
                  title: "Fill Nama pelanggan (opsional)",
                  description:
                    "Leave the field empty so the name shows as Tamu Kasir. A filled name must be 2 to 60 characters. The name you enter appears on the bill as {pelanggan} · {meja/Takeaway}.",
                  badge: "Default: Tamu Kasir",
                },
                {
                  title: "Click Buat pesanan",
                  description:
                    "\"Buat pesanan\" runs CREATE_QUOTE → SUBMIT_ORDER_REQUEST → ACCEPT_ORDER_REQUEST in one atomic process, then prints Struk {outlet}. The cashier order is accepted right away and goes into the kitchen flow, with no stop at an awaiting acceptance status. Click once, then wait for the receipt to print.",
                  badge: "CREATE_QUOTE → SUBMIT_ORDER_REQUEST → ACCEPT_ORDER_REQUEST",
                },
              ],
            },
            {
              type: "table",
              caption: "Parts of the Kasir tab and what they are for",
              headers: ["Screen part", "Used for", "Cashier caution"],
              rows: [
                [
                  "Cari menu...",
                  "Finding menu items quickly while a queue waits",
                  "Type the menu name; do not offer an unavailable menu item",
                ],
                [
                  "Keranjang Kasir",
                  "Building items, quantities, and the total before submitting",
                  "Match the cart total to what you told the customer",
                ],
                [
                  "Takeaway / Bawa Pulang or Meja {kode} ({area})",
                  "Deciding whether the order goes to a table or is picked up",
                  "The wrong table means swapped food; Pindai QR meja helps when unsure",
                ],
                [
                  "Nama pelanggan (opsional)",
                  "Customer label on the bill. Default: Tamu Kasir. Name length: 2 to 60 characters",
                  "Do not enter staff names or anything longer than 60 characters",
                ],
                [
                  "Buat pesanan",
                  "Creating, submitting, and accepting the order at once and printing Struk {outlet}",
                  "One click, wait for the receipt; a double-click risks recording work twice",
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
              leftTitle: "May open shift & use Kasir",
              rightTitle: "Not for cash payment",
              leftBadge: "owner · admin · manager · cashier",
              rightBadge: "kitchen",
              rows: [
                {
                  topic: "Buka Shift Kasir",
                  left: "owner, admin, manager, cashier enter Modal kas awal and open the shift",
                  right: "The kitchen role doesn't open a shift. Cash payment stays locked until a cashier opens it",
                },
                {
                  topic: "Buat pesanan",
                  left: "The cashier builds Keranjang Kasir and clicks Buat pesanan",
                  right: "Kitchen orders still run through the Dapur tab; their status follows the state machine",
                },
                {
                  topic: "Item cancellation",
                  left: "Owner, admin, and manager only. See the Bills, Payments & Cancellations page",
                  right: "cashier and kitchen cannot cancel an item for a refund",
                },
              ],
            },
            {
              type: "checklist",
              title: "Cashier checklist before Buat pesanan",
              items: [
                {
                  label: "Badge shows Shift: Terbuka",
                  detail: "While the Shift Belum Dibuka banner is showing, cash payment may not be taken at all.",
                },
                {
                  label: "Destination is correct: Takeaway or Meja {kode} ({area})",
                  detail: "Use Pindai QR meja when the table code is uncertain.",
                },
                {
                  label: "Customer name follows the rule (2 to 60 characters)",
                  detail: "Leave it empty for Tamu Kasir when the customer gives no name.",
                },
                {
                  label: "Cart total has been read back to the customer",
                  detail: "Match it before Buat pesanan prints Struk {outlet}.",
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
        "Order statuses from incoming to completed, and how to read the work queue on the kitchen screen.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "cashier-kitchen-state-machine",
      sections: [
        {
          id: "kitchen-tab-work-queue",
          heading: "How the Dapur tab works",
          blocks: [
            {
              type: "paragraph",
              text: "The Dapur tab is the shared work screen for the kitchen and cashier team. Owner, admin, manager, cashier, and kitchen roles can see the tab. Each order card shows one job: the items, the table or Takeaway destination, and the next button that applies to the current status.",
            },
            {
              type: "visual",
              visualId: "cashier-kitchen-state-machine",
              title: "Cashier and kitchen order statuses",
              caption:
                "HELD_FOR_PAYMENT only appears for PREPAY, then QUEUED → PREPARING → READY → DELIVERED or PICKED_UP. CANCELLED is the terminal status when an order is cancelled.",
            },
            {
              type: "callout",
              tone: "info",
              title: "The screen updates every 15 seconds",
              body: "The Dapur tab snapshot updates every 15 seconds while the tab is visible. If the screen hasn't changed when you get back to the kitchen desk, click \"Muat Ulang\". Read the status from the newest card, not from memory.",
              items: [
                "The snapshot updates every 15 seconds while the tab is visible.",
                "Click \"Muat Ulang\" whenever you're unsure.",
                "Status only advances through the valid button for the current status.",
              ],
            },
          ],
        },
        {
          id: "order-state-machine",
          heading: "Order status sequence",
          blocks: [
            {
              type: "table",
              caption: "Status sequence and what it means in the kitchen",
              headers: ["Status", "Meaning", "Next button"],
              rows: [
                [
                  "HELD_FOR_PAYMENT",
                  "A PREPAY order held while payment is pending. The status appears only when the cashier uses PREPAY",
                  "Waiting for payment to complete; not a cooking queue",
                ],
                [
                  "QUEUED",
                  "Accepted and waiting to be cooked",
                  "Siapkan",
                ],
                [
                  "PREPARING",
                  "Being cooked by the kitchen",
                  "Siap Saji",
                ],
                [
                  "READY",
                  "Cooking finished, waiting to be handed over",
                  "Diambil (takeaway) / Diantar (dine-in)",
                ],
                [
                  "DELIVERED",
                  "Delivered to the table. Final status for dine-in",
                  "Done",
                ],
                [
                  "PICKED_UP",
                  "Picked up by the customer. Final status for takeaway",
                  "Done",
                ],
                [
                  "CANCELLED",
                  "Cancelled. Final status: the order can't be cooked",
                  "None",
                ],
              ],
            },
            {
              type: "paragraph",
              text: "READY ends as DELIVERED for dine-in or PICKED_UP for takeaway. The wrong final button makes the order look finished in the wrong place. Match the order type on the card before you press the handover button.",
            },
          ],
        },
        {
          id: "kitchen-steps",
          heading: "Status buttons on each order card",
          blocks: [
            {
              type: "steps",
              title: "Steps on one card, from QUEUED to finished",
              steps: [
                {
                  title: "Press Siapkan on a QUEUED card",
                  description:
                    "The card moves to PREPARING. The status change tells the cashier and the team that the kitchen has started cooking this order.",
                  badge: "Siapkan → PREPARING",
                },
                {
                  title: "Cook, then press Siap Saji",
                  description:
                    "Once every item on the card is finished, press \"Siap Saji\". The card moves to READY and waits for handover. READY doesn't mean the order has reached the customer yet.",
                  badge: "Siap Saji → READY",
                },
                {
                  title: "Hand over: Diambil or Diantar",
                  description:
                    "For Takeaway, press \"Diambil\" so the status becomes PICKED_UP. For dine-in, press \"Diantar\" so the status becomes DELIVERED. Don't swap those two buttons.",
                  badge: "Diambil / Diantar",
                },
                {
                  title: "If a card hasn't changed, reload it",
                  description:
                    "The snapshot refreshes every 15 seconds while the tab is visible. If a card's button does not match your memory, click Muat Ulang and re-read the newest card before pressing anything.",
                  badge: "Muat Ulang",
                },
              ],
            },
            {
              type: "comparison",
              leftTitle: "Takeaway / Bawa Pulang",
              rightTitle: "Dine-in (at a table)",
              rows: [
                {
                  topic: "READY ending",
                  left: "Press Diambil → PICKED_UP",
                  right: "Press Diantar → DELIVERED",
                },
                {
                  topic: "Who receives it",
                  left: "The customer collects it at the cashier/handover point",
                  right: "Staff deliver it to Meja {kode} ({area})",
                },
                {
                  topic: "Wrong-button risk",
                  left: "Diantar makes the order look delivered when nobody picked it up",
                  right: "Diambil makes the order look finished when it never reached the table",
                },
              ],
            },
          ],
        },
        {
          id: "kitchen-checklist",
          heading: "Kitchen work checklist",
          blocks: [
            {
              type: "checklist",
              title: "Every card, every time",
              items: [
                {
                  label: "Read the order type before the final button",
                  detail: "Takeaway ends PICKED_UP; dine-in ends DELIVERED.",
                },
                {
                  label: "Siapkan only when cooking really starts",
                  detail: "A status jump tells the cashier work is genuinely under way.",
                },
                {
                  label: "Siap Saji only after every item on the card is done",
                  detail: "READY means ready to hand over, not partly ready.",
                },
                {
                  label: "A HELD_FOR_PAYMENT card is not a cooking queue",
                  detail: "The status applies only to PREPAY orders awaiting payment.",
                },
                {
                  label: "Unsure about the screen? Click Muat Ulang",
                  detail: "The snapshot updates every 15 seconds while the Dapur tab is visible.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "CANCELLED cards can't be changed in the Dapur tab",
              body: "You can't cook, hand over, or change a CANCELLED card back from the Dapur tab. If the customer still needs the same order, create a new cashier order in the Kasir tab. Check that the shift is open and the payment basis is correct before you create the new order.",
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
        "When to accept or reject an incoming online order, and what each decision does to the customer, the kitchen, and stock.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-orders",
      sections: [
        {
          id: "orders-tab-requested",
          heading: "Answer orders in the Pesanan ({n}) tab",
          blocks: [
            {
              type: "paragraph",
              text: "Customer orders from the online catalog arrive as REQUESTED and wait for your answer in the Pesanan ({n}) tab. The number in the tab name shows how many orders still need an answer. The count isn't sales and it isn't the kitchen queue. While an order stays REQUESTED, the kitchen hasn't started cooking it.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-orders",
              title: "Parts of the Pesanan tab",
              caption:
                "The Pesanan tab shows REQUESTED orders to accept or reject. The neighbouring Staf tab holds table-help requests from customers already seated.",
            },
            {
              type: "callout",
              tone: "tip",
              title: "Check the card before you answer",
              body: "Read the items, quantities, and table or takeaway destination before you answer. Accept the order only if you can cook it now. If stock or capacity doesn't allow it, press \"Tolak pesanan\". A clear rejection is better than an accepted order you can't work on.",
            },
          ],
        },
        {
          id: "accept-or-reject",
          heading: "Accept the Order or Reject It",
          blocks: [
            {
              type: "steps",
              title: "Responding to one incoming order",
              steps: [
                {
                  title: "Open Pesanan ({n}) and read the card",
                  description:
                    "Check the items, quantities, and destination (table or takeaway). Rushing through a REQUESTED card often leads to mistakes.",
                  badge: "Pesanan ({n})",
                },
                {
                  title: "Cookable now? Terima pesanan",
                  description:
                    "Press Terima pesanan when stock and capacity allow. The order moves into the kitchen flow and the team cooks it from the next valid status.",
                  badge: "Terima pesanan",
                },
                {
                  title: "Cannot cook it? Tolak pesanan",
                  description:
                    "Press \"Tolak pesanan\". In the Production Portal, fill \"Alasan penolakan (opsional)\" if needed. Confirm with \"Ya, tolak pesanan\", or choose \"Batal\" to cancel the rejection without sending anything.",
                  badge: "Ya, tolak pesanan / Batal",
                },
              ],
            },
            {
              type: "callout",
              tone: "demo",
              title: "Demo/Starter note vs the Production Portal",
              body: "In the Demo/Starter app, you must enter a rejection reason of at least 3 characters. In the Production Portal, Alasan penolakan (opsional) can stay empty. The reason rule differs between Demo/Starter and the Production Portal, so check which surface you're using before you reject an order.",
              items: [
                "Demo/Starter: rejection reason minimum 3 characters.",
                "Production Portal: the rejection reason is optional.",
                "Confirmation is the same: Ya, tolak pesanan; Batal cancels the action.",
              ],
            },
            {
              type: "table",
              caption: "Impact of Terima pesanan and Tolak pesanan",
              headers: ["Decision", "Impact on the customer", "Impact on kitchen & stock"],
              rows: [
                [
                  "Terima pesanan",
                  "The order is confirmed and enters the work queue",
                  "The kitchen cooks it; menu stock is used according to its items",
                ],
                [
                  "Reject with Ya, tolak pesanan",
                  "The customer is told the order cannot be fulfilled",
                  "Nothing is cooked; do not burn stock for a rejected order",
                ],
                [
                  "Batal in the rejection dialog",
                  "No impact. The order stays REQUESTED and unanswered",
                  "Still waiting for an answer; do not let the card be forgotten",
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
              text: "Customers send more than orders. From the Staf tab, seated customers can send a Permintaan bantuan meja (table help request). The button on each card shows the request type. Staff handle each request manually, and requests don't close on their own.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Panggil staf",
                  description: "The customer asks a staff member to come to the table. Go to the table and ask what they need.",
                  badge: "Permintaan bantuan meja",
                },
                {
                  title: "Minta tagihan",
                  description: "Prepare that table's bill; continue payment via the Tagihan tab.",
                },
                {
                  title: "Minta alat makan",
                  description: "Take the requested cutlery to the table before the customer waits long.",
                },
                {
                  title: "Bungkus sisa makanan",
                  description: "Prepare takeaway packaging for the customer's leftovers at the table.",
                },
                {
                  title: "Kendala pesanan",
                  description: "Something is wrong with the table's order; listen, note it, and resolve it or escalate to a manager.",
                },
                {
                  title: "Tangani, then Tandai selesai",
                  description: "Tangani takes ownership of the request; Tandai selesai closes it only once the customer's need is truly resolved.",
                  badge: "Tangani / Tandai selesai",
                },
              ],
            },
            {
              type: "steps",
              title: "Handling one table-help request",
              steps: [
                {
                  title: "Read the request type on the Staf tab",
                  description:
                    "Panggil staf, Minta tagihan, Minta alat makan, Bungkus sisa makanan, and Kendala pesanan each need a different response. Handle each type according to what the customer asked for.",
                },
                {
                  title: "Press Tangani to take ownership",
                  description:
                    "Tangani marks that someone has picked up the request, so it is not worked on by two people at once.",
                  badge: "Tangani",
                },
                {
                  title: "Go, resolve it, then Tandai selesai",
                  description:
                    "Press \"Tandai selesai\" only after you've helped the customer. Reading the request doesn't finish it.",
                  badge: "Tandai selesai",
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
              title: "Before the lunch rush",
              items: [
                {
                  label: "The Pesanan ({n}) badge is read and maintained",
                  detail: "Answer each REQUESTED order with Terima pesanan or Tolak pesanan. Don't leave an order without an answer.",
                },
                {
                  label: "Rejection reason matches the surface in use",
                  detail: "Demo/Starter: minimum 3 characters. Production Portal: Alasan penolakan (opsional) may be empty.",
                },
                {
                  label: "The rejection dialog is confirmed deliberately",
                  detail: "Ya, tolak pesanan sends the rejection; Batal sends nothing.",
                },
                {
                  label: "Table-help requests do not pile up",
                  detail: "Tangani, go to the table, then Tandai selesai for Panggil staf through Kendala pesanan.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "REQUESTED orders need an answer",
              body: "A REQUESTED order with no answer leaves the customer waiting without confirmation. If the Pesanan ({n}) tab stops growing while the catalog is busy, check the outlet ordering toggle. The Daily Troubleshooting page explains the ORDERING_PAUSED status.",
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
        "Print bills, take cash and cashless payments, and handle cancellations safely.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-shift-close",
      sections: [
        {
          id: "bills-tab",
          heading: "How to read the Tagihan tab",
          blocks: [
            {
              type: "paragraph",
              text: "The Tagihan tab lists bills that aren't settled yet. Owner, admin, manager, and cashier roles can open the tab. Each row shows {pelanggan} · {meja/Takeaway} and Sisa: Rp…, the amount still unpaid on that bill. Use the Sisa: Rp… figure on the row as the amount to take, not a remembered order total.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-shift-close",
              title: "Open bills and shift close",
              caption:
                "Bills that are still open at the end of a shift become handover work. The Shift Kasir panel in Tutup Shift Kasir reads this shift's cash takings. Settled bills are what fill that amount.",
            },
            {
              type: "table",
              caption: "Reading one bill row",
              headers: ["Row part", "Shape", "Meaning for the cashier"],
              rows: [
                [
                  "{pelanggan}",
                  "The customer name, or Tamu Kasir for an unnamed cashier order",
                  "The customer's label on the bill and receipt",
                ],
                [
                  "{meja/Takeaway}",
                  "A dine-in table code, or Takeaway / Bawa Pulang",
                  "Which table this order belongs to, or that the customer picks it up",
                ],
                [
                  "Sisa: Rp…",
                  "The bill balance still unpaid",
                  "The amount that must be asked for and received before the bill counts as settled",
                ],
                [
                  "Terima Tunai & Cetak Struk",
                  "The cash-taking button on the bill row",
                  "Takes cash for the remainder and prints the payment receipt",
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
              title: "Taking a cash payment correctly",
              steps: [
                {
                  title: "Make sure the shift is open",
                  description:
                    "Cash payment stays locked until you open the cashier shift. If the Shift Belum Dibuka banner shows, open the shift with Modal kas awal first. Don't take cash outside a shift.",
                  badge: "Shift: Terbuka",
                },
                {
                  title: "Open the bill row and read Sisa: Rp… aloud",
                  description:
                    "Match {pelanggan} · {meja/Takeaway} and the remainder with the customer before any money changes hands.",
                },
                {
                  title: "Press Terima Tunai & Cetak Struk",
                  description:
                    "The button takes cash for the bill remainder and prints its receipt. Hand the receipt to the customer and count change from the money actually received.",
                  badge: "Terima Tunai & Cetak Struk",
                },
                {
                  title: "Check the next remainder",
                  description:
                    "A settled bill leaves the active work. A bill with Sisa: Rp… above zero remains a Tagihan terbuka item for shift handover.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Don't take cash before you open the shift",
              body: "Kas diharapkan comes from Modal kas awal + this shift's cash takings. Cash taken before \"Buka Shift Kasir\" doesn't enter that calculation, so you can't trace the end-of-day difference cleanly. Open the shift first, then take cash.",
            },
          ],
        },
        {
          id: "item-cancellation-refund",
          heading: "Batalkan Item: Owner, Admin, Managers Only",
          blocks: [
            {
              type: "paragraph",
              text: "Item cancellations and refunds change the bill amount and the shift cash takings. Batalkan item is available only to owner, admin, and manager roles. Cashier and kitchen roles can't cancel an item. If a customer asks for a cancellation, call a manager and don't promise a refund from the cashier desk.",
            },
            {
              type: "steps",
              title: "The valid item-cancellation flow",
              steps: [
                {
                  title: "Call an owner, admin, or manager",
                  description:
                    "Only those three roles may open Batalkan item. Cashier and kitchen stop here and hand the decision to a manager.",
                  badge: "owner · admin · manager",
                },
                {
                  title: "Press Batalkan item on the wrong item",
                  description:
                    "Pick the item genuinely being cancelled on the bill; do not cancel an item already cooked and served without manager verification.",
                  badge: "Batalkan item",
                },
                {
                  title: "Fill Alasan pembatalan (wajib), then Ya, batalkan item",
                  description:
                    "The cancellation reason is mandatory. Without a reason, the cancellation won't continue. Confirm with \"Ya, batalkan item\" only when the item and the reason are both correct.",
                  badge: "Alasan pembatalan (wajib)",
                },
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "The item value is credited back to the bill",
              body: "A confirmed cancellation credits the item value back to the bill. Sisa: Rp… drops by that item's value. Cancellation changes both the customer's bill and the shift's cash takings, so only owner, admin, and manager roles can do it.",
              items: [
                "owner / admin / manager: may Batalkan item with a mandatory reason.",
                "cashier / kitchen: cannot cancel an item or issue a refund.",
                "After cancelling, read Sisa: Rp… back to the customer before taking payment.",
              ],
            },
          ],
        },
        {
          id: "bills-checklist",
          heading: "Checklist before you take payment",
          blocks: [
            {
              type: "comparison",
              leftTitle: "The cashier may do this",
              rightTitle: "Manager's word required",
              rows: [
                {
                  topic: "Viewing & taking payment",
                  left: "Tagihan tab for owner, admin, manager, cashier; Terima Tunai & Cetak Struk after the shift opens",
                  right: "None",
                },
                {
                  topic: "Batalkan item & refund",
                  left: "Not allowed for cashier and kitchen",
                  right: "owner, admin, manager only, with Alasan pembatalan (wajib)",
                },
                {
                  topic: "Effect on the bill",
                  left: "Payment reduces Sisa: Rp… until settled",
                  right: "Cancellation credits the item value back; Sisa falls",
                },
              ],
            },
            {
              type: "checklist",
              title: "Before handing the bill to the customer",
              items: [
                {
                  label: "Shift: Terbuka is showing in the header",
                  detail: "Without it, cash payment is locked and must not be taken.",
                },
                {
                  label: "{pelanggan} · {meja/Takeaway} and Sisa: Rp… are matched",
                  detail: "Read the remainder aloud; never bill from memory.",
                },
                {
                  label: "Cancellation only by owner/admin/manager",
                  detail: "Alasan pembatalan (wajib) is filled before Ya, batalkan item.",
                },
                {
                  label: "Receipt handed over after Terima Tunai & Cetak Struk",
                  detail: "Count change from the money actually received.",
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
        "Close the shift, count physical cash, and reconcile any difference before handing the report to the owner.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-rekap",
      sections: [
        {
          id: "close-shift-panel",
          heading: "Close a shift in the Shift Kasir panel",
          blocks: [
            {
              type: "paragraph",
              text: "You'll find Tutup Shift Kasir in the Shift Kasir panel. The screen compares Kas diharapkan with the Uang tunai terhitung (Rp) you type from your drawer count. Kas diharapkan comes from Modal kas awal plus Penerimaan tunai shift ini (this shift's cash takings).",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-shift-close",
              title: "Parts of the shift-close screen",
              caption:
                "Kas diharapkan comes from Modal kas awal + Penerimaan tunai shift ini. Uang tunai terhitung (Rp) is your physical drawer count. The difference between the two figures is Selisih.",
            },
            {
              type: "steps",
              title: "Closing the shift step by step",
              steps: [
                {
                  title: "Clear the last open bills",
                  description:
                    "Check Tagihan terbuka and settle what can be settled now, or clearly record what passes to the next shift. Never close a shift with bills hanging and no note.",
                  badge: "Tagihan terbuka",
                },
                {
                  title: "Count the physical cash in the drawer",
                  description:
                    "Count the cash by denomination, then total it. The total you counted becomes Uang tunai terhitung (Rp). Don't enter an estimated figure.",
                },
                {
                  title: "Open Tutup Shift Kasir and type Uang tunai terhitung (Rp)",
                  description:
                    "The screen shows Kas diharapkan (Modal kas awal + Penerimaan tunai shift ini) for comparison with your physical count.",
                  badge: "Tutup Shift Kasir",
                },
                {
                  title: "Read Selisih before closing",
                  description:
                    "Selisih is Kas diharapkan minus Uang tunai terhitung (Rp). If Selisih is zero, you can continue the close. If Selisih isn't zero, you must enter a reason. The next section explains the reason.",
                  badge: "Selisih",
                },
              ],
            },
          ],
        },
        {
          id: "variance-reason-mandatory",
          heading: "When Selisih Is Not Zero, a Reason Is Mandatory",
          blocks: [
            {
              type: "callout",
              tone: "warning",
              title: "Alasan selisih / catatan tutup shift is mandatory when Selisih ≠ 0",
              body: "If Kas diharapkan doesn't match Uang tunai terhitung (Rp), the difference can come from wrong change, an unrecorded payment, money taken for outlet needs, or a counting error. Write a specific Alasan selisih / catatan tutup shift. The owner reads the reason together with the Selisih figure.",
              items: [
                "Recount once before you write the reason. A counting error is a common cause.",
                "Check Tagihan terbuka and this shift's cash takings for unrecorded payments.",
                "Write a specific reason, never just “selisih kas”.",
              ],
            },
            {
              type: "table",
              caption: "Reading the shift close",
              headers: ["Figure", "Source", "How to read it"],
              rows: [
                [
                  "Modal kas awal",
                  "Recorded at Buka Shift Kasir",
                  "The shift cash starting point",
                ],
                [
                  "Penerimaan tunai shift ini",
                  "Total cash taken during this shift",
                  "Added to the starting float",
                ],
                [
                  "Kas diharapkan",
                  "Modal kas awal + Penerimaan tunai shift ini",
                  "The amount that should be in the drawer",
                ],
                [
                  "Uang tunai terhitung (Rp)",
                  "Your physical count at shift's end",
                  "The amount actually in the drawer",
                ],
                [
                  "Selisih",
                  "Kas diharapkan versus Uang tunai terhitung (Rp)",
                  "Zero = clean. Non-zero = Alasan selisih / catatan tutup shift mandatory",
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
                "After Tutup Shift Kasir, check Rekap Shift / Ringkasan Harian: sales, cash takings, handed-over open bills, and the explained difference.",
            },
            {
              type: "paragraph",
              text: "After you press Tutup Shift Kasir, check Rekap Shift and Ringkasan Harian. The two views show sales, cash takings, open bills you've handed over, and any explained difference. Hand over the figures from the recap as the basis for handover, not your memory.",
            },
            {
              type: "checklist",
              title: "Close-shift handover checklist",
              items: [
                {
                  label: "Tagihan terbuka settled or handed over in writing",
                  detail: "State {pelanggan} · {meja/Takeaway} and Sisa: Rp… for every bill changing hands.",
                },
                {
                  label: "Uang tunai terhitung (Rp) is a physical count",
                  detail: "Not Kas diharapkan copied in to look matching.",
                },
                {
                  label: "Selisih ≠ 0 carries Alasan selisih / catatan tutup shift",
                  detail: "The reason is mandatory and must be specific. Without a clear reason, the next shift can't trace the difference at handover.",
                },
                {
                  label: "Rekap Shift / Ringkasan Harian checked",
                  detail: "Match sales and this shift's cash takings against your notes.",
                },
                {
                  label: "Drawer and notes handed to the next person",
                  detail: "The next shift opens with Modal kas awal from a clear handover.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Don't copy Kas diharapkan to hide a difference",
              body: "A specific reason gives the owner a basis to follow up, for example wrong change, a recount result, or a pending payment. Don't copy Kas diharapkan into Uang tunai terhitung (Rp) to make the figures match. A copied zero hides the difference and leaves the next handover hard to trace.",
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
        "A decision tree for daily operational problems: sign-in issues, stuck orders, printers, and network.",
      readingTimeMinutes: 8,
      lastUpdated: "2026-12-07",
      leadVisual: "troubleshooting-decision-tree",
      sections: [
        {
          id: "decision-tree",
          heading: "Check the problem from its symptom",
          blocks: [
            {
              type: "paragraph",
              text: "Daily cashier and kitchen problems usually come from five causes: the shift was never opened, outlet ordering is paused, notifications are off on the monitoring device, the biometric sign-in session expired or is locked, or the screen hasn't been updated. The decision tree below orders your checks from the symptom you can see. Work through the checks in order, starting from the symptom that matches.",
            },
            {
              type: "visual",
              visualId: "troubleshooting-decision-tree",
              title: "Daily troubleshooting decision tree",
              caption:
                "Locked cash payment, stopped orders, silent notifications, a locked sign-in, and a screen that hasn't updated. Each symptom leads to a different check and fix.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Cash locked",
                  description: "The Shift Belum Dibuka banner: cash payment cannot be taken before the cashier shift is opened.",
                  badge: "1",
                },
                {
                  title: "Orders stopped",
                  description: "The outlet ORDERING_PAUSED toggle stops online orders even while the catalog looks busy.",
                  badge: "2",
                },
                {
                  title: "Silent notifications",
                  description: "Android without permission/FCM on, or the Windows desktop app already closed.",
                  badge: "3",
                },
                {
                  title: "Biometric sign-in locked",
                  description: "An expired session or Strong Biometric Lock waiting to open; restart from tampiloka://auth/start.",
                  badge: "4",
                },
                {
                  title: "Screen hasn't changed",
                  description: "The snapshot hasn't updated: click \"Muat Ulang\" or check the connection before you press anything.",
                  badge: "5",
                },
                {
                  title: "Still stuck?",
                  description: "Write down the symptom, time, outlet, and steps you've already tried. Hand those notes to the owner or manager.",
                  badge: "Escalate",
                },
              ],
            },
          ],
        },
        {
          id: "five-daily-incidents",
          heading: "Five daily problems and their fixes",
          blocks: [
            {
              type: "steps",
              title: "Ordered diagnosis for the top five incidents",
              steps: [
                {
                  title: "1. Cash payment locked",
                  description:
                    "Symptom: the \"Shift Belum Dibuka\" banner shows. Fix: count the drawer, enter Modal kas awal, and click \"Buka Shift Kasir\" (owner, admin, manager, cashier roles). Then confirm the badge changes to Shift: Terbuka. Don't take cash until the badge changes.",
                  badge: "Shift: Terbuka",
                },
                {
                  title: "2. Orders stopped arriving",
                  description:
                    "Symptom: the catalog is busy, but the Pesanan ({n}) tab isn't growing. Check the outlet ordering toggle. ORDERING_PAUSED means the owner or manager paused online ordering for the outlet. Ask the owner or manager to check the outlet controls and turn ordering back on if the outlet wants orders. Don't look for another cause before you've checked the toggle.",
                  badge: "ORDERING_PAUSED",
                },
                {
                  title: "3. Notifications silent",
                  description:
                    "Tell the devices apart. Android: check that notification permission is granted and \"Aktifkan notifikasi pesanan\" is on in the \"Perangkat dan pembaruan\" panel for this outlet. FCM push runs per device and per outlet. Windows: \"Aktifkan notifikasi saat aplikasi terbuka\" polls the active outlet queue every 15 seconds only while the app is open. If the app is closed, desktop makes no sound. Reopen the app, or rely on an Android device with FCM turned on.",
                  badge: "FCM vs 15-second polling",
                },
                {
                  title: "4. Biometric locked or sign-in expired",
                  description:
                    "Symptom: \"Buka dengan biometrik\" refuses, or the Android session has expired. \"Kunci sesi\" doesn't refresh an expired session. Restart sign-in from tampiloka://auth/start, finish sign-in in the system browser, then return via tampiloka://auth/callback. If a device is lost or changing hands, use \"Akhiri sesi di perangkat ini\".",
                  badge: "tampiloka://auth/start",
                },
                {
                  title: "5. Screen hasn't changed",
                  description:
                    "Cards don't change in the middle of a rush. Click \"Muat Ulang\" on the Dapur or Pesanan tab. The snapshot updates every 15 seconds while the tab is visible. A tab you're not viewing doesn't update in the background. If \"Muat Ulang\" doesn't change the screen, check the device network connection and reload again before you press \"Siapkan\", \"Terima pesanan\", or any payment button.",
                  badge: "Muat Ulang",
                },
              ],
            },
          ],
        },
        {
          id: "look-alike-symptoms",
          heading: "Telling Look-Alike Symptoms Apart",
          blocks: [
            {
              type: "comparison",
              leftTitle: "If you see this symptom…",
              rightTitle: "Not this problem: check this",
              rows: [
                {
                  topic: "Cash cannot be taken",
                  left: "The Shift Belum Dibuka banner shows and the badge is not Shift: Terbuka",
                  right: "The Dapur screen hasn't changed? Click \"Muat Ulang\". The cause and fix differ from locked cash",
                },
                {
                  topic: "Online orders are quiet",
                  left: "Pesanan ({n}) is not growing and the outlet is ORDERING_PAUSED",
                  right: "The Dapur tab hasn't updated? Click \"Muat Ulang\" first",
                },
                {
                  topic: "No order sound",
                  left: "Android lacks permission/FCM, or the Windows desktop app is closed",
                  right: "Orders actually arrived but are unseen? Reload the Pesanan tab",
                },
                {
                  topic: "Cannot sign back in",
                  left: "Biometrics refuse or the session expired. Start from tampiloka://auth/start",
                  right: "Don't open a shift without signing in. Finish sign-in first",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Don't press buttons before you check the symptom",
              body: "ORDERING_PAUSED, a screen that hasn't updated, and silent notifications can look the same from the cashier desk: no new orders on screen. Pressing \"Terima pesanan\" on an old card, taking cash with no open shift, or checking the network before the ordering toggle can add another problem. Follow the checks for the symptom you can see.",
            },
          ],
        },
        {
          id: "escalation-checklist",
          heading: "Checklist before you escalate",
          blocks: [
            {
              type: "checklist",
              title: "Five daily problems: check before the next rush",
              items: [
                {
                  label: "Shift: Terbuka shows in the header",
                  detail: "Locked cash always means the shift was never opened with Modal kas awal.",
                },
                {
                  label: "Outlet toggle is not ORDERING_PAUSED when online orders are wanted",
                  detail: "Ask the owner/manager to check outlet controls when Pesanan ({n}) stops growing.",
                },
                {
                  label: "The monitoring device sounded at the last test",
                  detail: "Android: Aktifkan notifikasi pesanan per device per outlet via FCM. Windows: app stays open, polling every 15 seconds.",
                },
                {
                  label: "Android sign-in can be resumed",
                  detail: "Biometrics work; if expired, start from tampiloka://auth/start and return via tampiloka://auth/callback.",
                },
                {
                  label: "\"Muat Ulang\" has been clicked on the Dapur and Pesanan tabs",
                  detail: "The snapshot updates every 15 seconds while the tab is visible. Check the connection if reloading doesn't help.",
                },
                {
                  label: "Escalation note ready to hand over",
                  detail: "Write the symptom, time, outlet, and steps you've already tried. Don't write a guessed cause.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "One symptom, one first cause to check",
              body: "Cash locked: check the shift. Orders stopped: check ORDERING_PAUSED. Sound gone: check Android permission or FCM and whether the desktop app is closed. Sign-in refused: start from tampiloka://auth/start. Cards unchanged: click Muat Ulang and check the connection. Work through those checks in order before the rush starts.",
            },
          ],
        },
      ],
    },
  },
};
