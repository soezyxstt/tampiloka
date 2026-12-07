import type { DocsLocale, DocsPageContent } from "../types";

/**
 * Track 3 — Cashier & Kitchen Daily POS Operations (7 pages, `id` + `en`).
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
        "Tiga jalur pemasangan POS — web, APK Android, dan aplikasi desktop — serta langkah masuk pertama yang benar.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "install-channels",
      sections: [
        {
          id: "tiga-jalur-pemasangan",
          heading: "Tiga Jalur Pemasangan, Satu Ruang Kerja",
          eyebrow: "Pilih perangkat Anda",
          blocks: [
            {
              type: "paragraph",
              text: "POS Tampiloka berjalan di web, di Android, dan di Windows desktop. Ketiganya membuka ruang kerja yang sama, bekerja terhadap Bisnis, Layanan, dan Outlet yang sama, dan memakai akun yang sama. Bedanya hanya cara aplikasi sampai ke perangkat, cara masuk, dan cara menerima pembaruan serta notifikasi. Pilih jalur sesuai perangkat yang tersedia di outlet — jangan memasang ketiganya di satu perangkat hanya karena bisa.",
            },
            {
              type: "visual",
              visualId: "install-channels",
              title: "Tiga saluran pemasangan POS",
              caption:
                "Web langsung dibuka di browser, Android dipasang dari APK rilis bertanda tangan, dan desktop Windows dipasang dari installer NSIS bertanda tangan dengan pembaruan otomatis.",
            },
            {
              type: "table",
              caption: "Bandingkan tiga jalur sebelum Anda memilih",
              headers: ["Jalur", "Cara memasang / membuka", "Cara masuk", "Pembaruan"],
              rows: [
                [
                  "Web",
                  "Buka https://app.tampiloka.site di browser",
                  "OAuth PKCE S256 lewat auth.tampiloka.site — email/kata sandi atau Google",
                  "Tidak perlu memasang apa pun; selalu versi terbaru dari server",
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
          heading: "Masuk Lewat Web",
          eyebrow: "Tanpa instalasi",
          blocks: [
            {
              type: "paragraph",
              text: "Jalur web adalah cara tercepat memulai shift dan cara paling aman untuk perangkat bersama. Tidak ada berkas yang dipasang, tidak ada versi yang tertinggal — browser selalu membuka aplikasi terbaru dari server.",
            },
            {
              type: "steps",
              title: "Langkah masuk di web",
              steps: [
                {
                  title: "Buka Ruang kerja Tampiloka",
                  description:
                    "Kunjungi https://app.tampiloka.site, atau mulai dari tampiloka.site/auth/sign-in — keduanya membawa Anda ke alur masuk yang sama.",
                },
                {
                  title: "Klik Masuk",
                  description:
                    "Pilih Masuk. Anda diarahkan ke auth.tampiloka.site dengan OAuth PKCE S256, yaitu alur masuk aman yang tidak pernah menyimpan kata sandi di halaman POS.",
                },
                {
                  title: "Masuk dengan email dan kata sandi, atau Google",
                  description:
                    "Gunakan kredensial akun Tampiloka Anda, atau lanjutkan dengan Google bila akun Anda terhubung ke Google.",
                },
                {
                  title: "Pilih konteks bila ditawarkan",
                  description:
                    "Pemilih konteks Bisnis, Layanan, dan Outlet hanya muncul bila Anda memiliki lebih dari satu pilihan ruang kerja. Pastikan Anda berada di outlet yang benar sebelum membuka shift.",
                  badge: "Bisnis · Layanan · Outlet",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Perangkat bersama? Gunakan web",
              body: "Di komputer kasir bersama, mode web menghindari berkas instalasi yang tertinggal antar-shift. Masuk, kerjakan shift, lalu akhiri sesi dari perangkat — tanpa perlu menghapus aplikasi.",
            },
          ],
        },
        {
          id: "masuk-lewat-android-apk",
          heading: "Android: APK Langsung, Biometrik, dan Notifikasi Push",
          eyebrow: "APK bertanda tangan",
          blocks: [
            {
              type: "paragraph",
              text: "Aplikasi Android dibagikan sebagai APK rilis bertanda tangan melalui site.tampiloka.app. Sebelum memasang, verifikasi berkas terhadap SHA256SUMS yang diterbitkan bersama rilis tersebut — bila sidik jari berkas tidak cocok, jangan pasang. Login membuka browser sistem dan kembali ke aplikasi lewat tampiloka://auth/callback, sehingga kredensial tidak pernah diketik di dalam aplikasi native.",
            },
            {
              type: "steps",
              title: "Pasang dan masuk di Android",
              steps: [
                {
                  title: "Unduh dan verifikasi APK",
                  description:
                    "Unduh APK rilis bertanda tangan dari site.tampiloka.app dan cocokkan hash-nya dengan SHA256SUMS pada rilis yang sama sebelum memasang.",
                },
                {
                  title: "Masuk lewat browser sistem",
                  description:
                    "Di aplikasi, mulai masuk. Browser sistem terbuka untuk autentikasi, lalu Anda kembali otomatis ke aplikasi melalui tampiloka://auth/callback.",
                },
                {
                  title: "Aktifkan Strong Biometric Lock",
                  description:
                    "Buka dengan biometrik mengunci sesi perangkat; Kunci sesi menguncinya kapan pun, dan Akhiri sesi di perangkat ini mengakhiri sesi pada perangkat tersebut. Bila perangkat hilang, akhiri sesi dari sini adalah langkah pertama.",
                  badge: "Buka dengan biometrik",
                },
                {
                  title: "Aktifkan notifikasi pesanan per perangkat",
                  description:
                    "Di panel Perangkat dan pembaruan, aktifkan Aktifkan notifikasi pesanan. Izin berlaku per perangkat dan per outlet lewat FCM — nyalakan hanya untuk outlet yang memang dipantau perangkat ini.",
                  badge: "Perangkat dan pembaruan",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Kejujuran soal pembaruan APK langsung",
              body: "APK langsung tidak diperbarui sendiri di dalam aplikasi. Pembaruan dilakukan dengan mengunduh APK rilis bertanda tangan terbaru dan memasangnya. Tautan toko di dalam aplikasi hanya berlaku bila penerbitan Play Store diaktifkan untuk perangkat tersebut.",
              items: [
                "Periksa SHA256SUMS pada setiap rilis baru sebelum memasang.",
                "Jangan pasang APK dari sumber selain site.tampiloka.app.",
                "Beri tahu owner/manager bila versi perangkat tertinggal jauh dari rilis terbaru.",
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Biometrik mengunci perangkat, bukan menggantikan shift",
              body: "Strong Biometric Lock melindungi sesi pada satu perangkat, dilengkapi haptics untuk umpan balik sentuh. Kunci ini tidak membuka shift, tidak menerima pembayaran, dan tidak menggantikan izin peran — kasir tetap membuka shift dan menutupnya secara jujur di akhir hari.",
            },
          ],
        },
        {
          id: "masuk-lewat-desktop-windows",
          heading: "Windows Desktop: Installer NSIS dan Pembaruan Bertanda Tangan",
          eyebrow: "Aplikasi desktop Tauri",
          blocks: [
            {
              type: "paragraph",
              text: "Aplikasi desktop Windows dibangun dengan Tauri dan dipasang lewat installer NSIS bertanda tangan. Pembaruan di dalam aplikasi ditandatangani Ed25519, jadi hanya pembaruan resmi yang dapat dipasang. Desktop cocok untuk meja kasir yang tetap menyala sepanjang hari.",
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
                    "Gunakan Periksa pembaruan untuk melihat apakah ada rilis terbaru, lalu Pasang pembaruan bertanda tangan untuk memasangnya. Pembaruan yang tidak bertanda tangan resmi akan ditolak.",
                  badge: "Periksa pembaruan",
                },
                {
                  title: "Nyalakan notifikasi saat aplikasi terbuka",
                  description:
                    "Aktifkan Aktifkan notifikasi saat aplikasi terbuka bila meja ini adalah layar pemantau pesanan. Aplikasi memindai antrean outlet aktif setiap 15 detik selama aplikasi terbuka.",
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
                  right: "Memindai antrean outlet aktif setiap 15 detik hanya selama aplikasi terbuka — bukan push OS saat aplikasi ditutup",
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
              title: "Desktop tertutup berarti notifikasi berhenti",
              body: "Notifikasi desktop hanya bekerja saat aplikasi terbuka dan memindai antrean setiap 15 detik. Bila aplikasi ditutup, mematikan komputer, atau jaringan putus, pesanan tidak akan berbunyi di desktop — andalkan perangkat Android yang izin FCM-nya aktif, atau tetap buka tab Dapur dan Pesanan di web.",
            },
          ],
        },
        {
          id: "checklist-sebelum-buka-shift",
          heading: "Checklist Sebelum Shift Pertama Anda",
          eyebrow: "Siap cetak — centang di meja kasir",
          blocks: [
            {
              type: "checklist",
              title: "Sebelum menerima pesanan pertama",
              items: [
                {
                  label: "Sudah masuk ke outlet yang benar",
                  detail: "Pemilih Bisnis, Layanan, Outlet hanya muncul bila ada lebih dari satu pilihan — bila muncul, jangan asal pilih outlet pertama.",
                },
                {
                  label: "Notifikasi menyala di perangkat pemantau",
                  detail: "Android: Aktifkan notifikasi pesanan di Perangkat dan pembaruan. Desktop: Aktifkan notifikasi saat aplikasi terbuka dan biarkan aplikasi tetap terbuka.",
                },
                {
                  label: "Biometrik aktif di perangkat pribadi",
                  detail: "Aktifkan Buka dengan biometrik dan pahami Kunci sesi serta Akhiri sesi di perangkat ini sebelum perangkat berganti tangan.",
                },
                {
                  label: "Versi aplikasi sudah terbaru",
                  detail: "Android: pasang APK bertanda tangan terbaru. Desktop: Periksa pembaruan hingga tidak ada pembaruan bertanda tangan yang tertunda.",
                },
                {
                  label: "Siap membuka shift",
                  detail: "Lanjut ke halaman berikutnya: kas tidak dapat diterima sebelum shift kasir dibuka.",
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
          heading: "Aturan Emas: Shift Dibuka Sebelum Kas Diterima",
          eyebrow: "Tidak bisa ditawar",
          blocks: [
            {
              type: "paragraph",
              text: "Pembayaran tunai terkunci sampai shift kasir dibuka. Ini bukan sekadar etiket — seluruh perhitungan kas shift bertumpu pada modal awal yang dicatat saat shift dibuka. Tanpa itu, tidak ada titik awal untuk membuktikan kas di akhir hari.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-cashier",
              title: "Anatomi layar kasir",
              caption:
                "Tab Kasir memuat pencarian menu, Keranjang Kasir, pilihan Takeaway atau meja, dan tombol Buat pesanan. Lencana shift di header menunjukkan apakah pembayaran tunai sudah boleh diterima.",
            },
            {
              type: "callout",
              tone: "warning",
              title: "Shift Belum Dibuka — pembayaran tunai tidak dapat diterima sebelum shift kasir dibuka.",
              body: "Bila banner ini muncul, berhenti. Jangan menerima uang tunai, jangan berjanji harga, dan jangan menumpuk pesanan tunai. Buka shift terlebih dahulu — langkahnya hanya tiga ketukan di bawah.",
            },
          ],
        },
        {
          id: "membuka-shift",
          heading: "Membuka Shift Kasir",
          eyebrow: "Modal kas awal adalah titik nol kas",
          blocks: [
            {
              type: "steps",
              title: "Buka shift dalam hitungan detik",
              steps: [
                {
                  title: "Hitung uang di laci",
                  description:
                    "Hitung fisik modal yang akan menjadi Modal kas awal — receh, uang kertas kecil, dan kembalian yang Anda terima dari shift sebelumnya.",
                },
                {
                  title: "Isi Modal kas awal",
                  description:
                    "Ketik jumlahnya apa adanya. Angka ini akan menjadi bagian dari Kas diharapkan saat tutup shift: Modal kas awal ditambah penerimaan tunai shift ini.",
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
              text: "Catat modal awal yang sama di catatan shift outlet bila outlet Anda memakai buku catatan pendamping. Bila angka di layar dan di laci berbeda sejak awal, selisihnya akan terlihat sebagai Selisih saat tutup shift — selesaikan sekarang dengan menghitung ulang, bukan di akhir hari.",
            },
          ],
        },
        {
          id: "transaksi-tab-kasir",
          heading: "Transaksi di Tab Kasir",
          eyebrow: "Keranjang, meja, dan Buat pesanan",
          blocks: [
            {
              type: "steps",
              title: "Dari menu ke Struk {outlet} dalam satu alur",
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
                    "Pilih Takeaway / Bawa Pulang, atau meja dalam bentuk Meja {kode} ({area}) — misalnya kode meja dan areanya. Di perangkat yang mendukung kamera, Pindai QR meja dapat memilih meja lebih cepat.",
                  badge: "Takeaway / Bawa Pulang",
                },
                {
                  title: "Isi Nama pelanggan (opsional)",
                  description:
                    "Kosongkan bila dibiarkan Tamu Kasir. Nama yang diisi harus 2–60 karakter. Nama ini muncul pada tagihan sebagai {pelanggan} · {meja/Takeaway}.",
                  badge: "Default: Tamu Kasir",
                },
                {
                  title: "Klik Buat pesanan",
                  description:
                    "Buat pesanan menjalankan satu rangkaian atomik CREATE_QUOTE → SUBMIT_ORDER_REQUEST → ACCEPT_ORDER_REQUEST, lalu mencetak Struk {outlet}. Karena atomik, pesanan kasir tidak berhenti di status menunggu diterima — ia langsung diterima dan masuk alur dapur. Jangan klik dua kali; tunggu struk keluar.",
                  badge: "CREATE_QUOTE → SUBMIT_ORDER_REQUEST → ACCEPT_ORDER_REQUEST",
                },
              ],
            },
            {
              type: "table",
              caption: "Bagian-bagian tab Kasir dan gunanya",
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
                  "Label pelanggan pada tagihan; default Tamu Kasir; 2–60 karakter",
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
          eyebrow: "Batasan peran melindungi kas",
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
                  right: "kitchen tidak membuka shift — pembayaran tunai tetap terkunci sampai kasir membuka shift",
                },
                {
                  topic: "Buat pesanan",
                  left: "Kasir menyusun Keranjang Kasir dan mengklik Buat pesanan",
                  right: "Pesanan dapur tetap berjalan lewat tab Dapur; statusnya mengikuti state machine",
                },
                {
                  topic: "Pembatalan item",
                  left: "Dijelaskan di halaman Tagihan, Pembayaran & Pembatalan — hanya owner, admin, manager",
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
                  label: "Nama pelanggan wajar (2–60 karakter)",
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
        "Memahami status pesanan dari masuk hingga selesai dan cara layar dapur memandu antrian kerja tim.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "cashier-kitchen-state-machine",
      sections: [
        {
          id: "tab-dapur-antrean-kerja",
          heading: "Tab Dapur: Antrean Kerja yang Hidup",
          eyebrow: "Terlihat oleh lima peran",
          blocks: [
            {
              type: "paragraph",
              text: "Tab Dapur adalah layar kerja tim dapur dan kasir bersama. Ia terlihat oleh owner, admin, manager, cashier, dan kitchen — semua orang yang perlu melihat antrean tanpa membuka laporan. Setiap kartu pesanan adalah satu pekerjaan: item, meja atau Takeaway, dan tombol berikutnya yang sah untuk statusnya saat ini.",
            },
            {
              type: "visual",
              visualId: "cashier-kitchen-state-machine",
              title: "State machine pesanan kasir–dapur",
              caption:
                "HELD_FOR_PAYMENT hanya muncul untuk PREPAY, lalu QUEUED → PREPARING → READY → DELIVERED atau PICKED_UP. CANCELLED adalah status akhir bila pesanan dibatalkan.",
            },
            {
              type: "callout",
              tone: "info",
              title: "Layar menyegarkan diri setiap 15 detik",
              body: "Snapshot tab Dapur menyegarkan setiap 15 detik selama tab terlihat. Bila Anda baru kembali dari kompor dan merasa layar belum berubah, klik Muat Ulang — jangan menebak status dari ingatan.",
              items: [
                "Tab terlihat = snapshot diperbarui tiap 15 detik.",
                "Klik Muat Ulang kapan pun Anda ragu.",
                "Status hanya maju lewat tombol yang sah untuk status saat ini.",
              ],
            },
          ],
        },
        {
          id: "state-machine-pesanan",
          heading: "State Machine Pesanan, Persis Seperti di Layar",
          eyebrow: "Satu arah, tanpa lompatan",
          blocks: [
            {
              type: "table",
              caption: "Urutan status dan artinya di dapur",
              headers: ["Status", "Artinya", "Tombol berikutnya"],
              rows: [
                [
                  "HELD_FOR_PAYMENT",
                  "Pesanan PREPAY ditahan menunggu pembayaran — hanya terjadi bila kasir memakai PREPAY",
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
                  "Sudah diantar ke meja — akhir untuk dine-in",
                  "Selesai",
                ],
                [
                  "PICKED_UP",
                  "Sudah diambil pelanggan — akhir untuk takeaway",
                  "Selesai",
                ],
                [
                  "CANCELLED",
                  "Dibatalkan — status akhir, tidak dapat dimasak lagi",
                  "Tidak ada",
                ],
              ],
            },
            {
              type: "paragraph",
              text: "Perhatikan cabang di ujung: READY berakhir menjadi DELIVERED untuk makan di tempat, atau PICKED_UP untuk dibawa pulang. Memilih akhir yang salah membuat pesanan tampak selesai di meja yang salah — jadi cocokkan jenis pesanan pada kartu sebelum menekan tombol penyerahan.",
            },
          ],
        },
        {
          id: "langkah-dapur",
          heading: "Tekan Tombol yang Benar, pada Kartu yang Benar",
          eyebrow: "Siapkan → Siap Saji → Diambil / Diantar",
          blocks: [
            {
              type: "steps",
              title: "Alur satu kartu dari QUEUED sampai selesai",
              steps: [
                {
                  title: "Tekan Siapkan pada kartu QUEUED",
                  description:
                    "Kartu berpindah ke PREPARING. Ini sinyal ke kasir dan tim bahwa kompor sudah menyala untuk pesanan itu, bukan sekadar dilihat.",
                  badge: "Siapkan → PREPARING",
                },
                {
                  title: "Masak, lalu tekan Siap Saji",
                  description:
                    "Setelah semua item di kartu selesai, tekan Siap Saji. Kartu berpindah ke READY dan menunggu penyerahan — bukan berarti sudah sampai ke pelanggan.",
                  badge: "Siap Saji → READY",
                },
                {
                  title: "Serahkan: Diambil atau Diantar",
                  description:
                    "Untuk Takeaway tekan Diambil sehingga status menjadi PICKED_UP. Untuk dine-in tekan Diantar sehingga status menjadi DELIVERED. Dua tombol ini tidak dapat dipertukarkan.",
                  badge: "Diambil / Diantar",
                },
                {
                  title: "Bila kartu tampak basi, Muat Ulang",
                  description:
                    "Snapshot menyegarkan tiap 15 detik saat tab terlihat. Bila tombol pada kartu tidak sesuai ingatan Anda, klik Muat Ulang dan baca lagi kartu terbaru sebelum menekan apa pun.",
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
          heading: "Checklist Disiplin Dapur",
          eyebrow: "Siap cetak — tempel di dinding pass",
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
              title: "CANCELLED adalah akhir jalan",
              body: "Kartu berstatus CANCELLED tidak dapat dimasak, diserahkan, atau dihidupkan kembali dari tab Dapur. Bila pelanggan masih membutuhkan pesanan yang sama, buat pesanan kasir baru lewat tab Kasir setelah shift dan pembayaran dikonfirmasi dengan benar.",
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
        "Menanggapi pesanan online yang masuk — kapan menerima, kapan menolak, dan dampaknya ke pelanggan dan stok.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-orders",
      sections: [
        {
          id: "tab-pesanan-requested",
          heading: "Tab Pesanan ({n}): Menjawab ORDER REQUESTED",
          eyebrow: "Lencana jumlah adalah antrean jawaban",
          blocks: [
            {
              type: "paragraph",
              text: "Pesanan pelanggan dari katalog online tiba sebagai REQUESTED dan menunggu jawaban Anda di tab Pesanan ({n}). Angka dalam kurung adalah jumlah pesanan yang belum dijawab — bukan penjualan, bukan antrean dapur. Selama masih REQUESTED, dapur belum memasak dan pelanggan belum pasti.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-orders",
              title: "Anatomi tab Pesanan",
              caption:
                "Tab Pesanan menampilkan pesanan REQUESTED untuk diterima atau ditolak. Tab Staf di sebelahnya menampung Permintaan bantuan meja dari pelanggan yang sudah duduk.",
            },
            {
              type: "callout",
              tone: "tip",
              title: "Jawaban cepat menjaga kepercayaan pelanggan",
              body: "Baca item, jumlah, dan meja/takeaway sebelum menjawab. Terima hanya yang benar-benar dapat dimasak sekarang; tolak dengan jujur bila stok atau kapasitas tidak memungkinkan — pelanggan yang ditolak dengan alasan jelas lebih baik daripada pesanan diterima lalu macet.",
            },
          ],
        },
        {
          id: "terima-atau-tolak",
          heading: "Terima Pesanan atau Tolak Pesanan",
          eyebrow: "Dua tombol, dua konsekuensi",
          blocks: [
            {
              type: "steps",
              title: "Menanggapi satu pesanan masuk",
              steps: [
                {
                  title: "Buka tab Pesanan ({n}) dan baca kartunya",
                  description:
                    "Periksa item, jumlah, dan tujuan (meja atau takeaway).REQUESTED yang dibaca sekilas adalah sumber kesalahan paling umum.",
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
                    "Tekan Tolak pesanan, isi Alasan penolakan (opsional) di Portal Produksi, lalu konfirmasi dengan Ya, tolak pesanan — atau Batal untuk membatalkan penolakan tanpa mengirim apa pun.",
                  badge: "Ya, tolak pesanan / Batal",
                },
              ],
            },
            {
              type: "callout",
              tone: "demo",
              title: "Catatan Demo/Starter vs Portal Produksi",
              body: "Di aplikasi Demo/Starter, penolakan mewajibkan alasan sekurang-kurangnya 3 karakter. Di Portal Produksi, Alasan penolakan (opsional) boleh dikosongkan. Jangan membawa kebiasaan mengisi alasan panjang di demo ke jam sibuk produksi — dan jangan menuntut staf demo mengosongkan alasan yang memang diwajibkan.",
              items: [
                "Demo/Starter: alasan penolakan minimal 3 karakter.",
                "Portal Produksi: alasan penolakan bersifat opsional.",
                "Konfirmasi tetap sama: Ya, tolak pesanan; Batal membatalkan tindakan.",
              ],
            },
            {
              type: "table",
              caption: "Terima vs Tolak — dampak langsungnya",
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
                  "Tidak ada dampak — pesanan tetap REQUESTED dan belum dijawab",
                  "Tetap menunggu jawaban; jangan biarkan kartu terlupakan",
                ],
              ],
            },
          ],
        },
        {
          id: "permintaan-bantuan-meja",
          heading: "Tab Staf: Permintaan Bantuan Meja",
          eyebrow: "Tangani, lalu Tandai selesai",
          blocks: [
            {
              type: "paragraph",
              text: "Pesanan bukan satu-satunya yang datang dari pelanggan. Lewat tab Staf, pelanggan yang sudah duduk dapat mengirim Permintaan bantuan meja. Jenisnya dikenali dari tombol berikut, dan setiap permintaan ditangani manusia — bukan otomatis tertutup.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Panggil staf",
                  description: "Pelanggan meminta seseorang datang ke meja; samperin dan tanyakan kebutuhannya.",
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
                    "Panggil staf, Minta tagihan, Minta alat makan, Bungkus sisa makanan, dan Kendala pesanan menuntut respons yang berbeda — jangan samakan semuanya.",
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
                    "Tandai selesai hanya setelah Anda benar-benar membantu pelanggan — bukan saat baru membaca permintaan.",
                  badge: "Tandai selesai",
                },
              ],
            },
          ],
        },
        {
          id: "checklist-pesanan-masuk",
          heading: "Checklist Menjawab Pesanan Masuk",
          eyebrow: "Siap cetak — di dekat layar pemantau",
          blocks: [
            {
              type: "checklist",
              title: "Sebelum antrean makan siang",
              items: [
                {
                  label: "Lencana Pesanan ({n}) terbaca dan terpelihara",
                  detail: "Setiap REQUESTED dijawab Terima pesanan atau Tolak pesanan — tidak dibiarkan menggantung.",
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
              title: "Pesanan yang tidak dijawab bukan pesanan yang aman",
              body: "REQUESTED yang dibiarkan berarti pelanggan menunggu tanpa kepastian. Bila tab Pesanan ({n}) berhenti bertambah padahal katalog ramai, periksa toggle pesanan outlet — lihat halaman Troubleshooting Harian untuk status ORDERING_PAUSED.",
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
          heading: "Tab Tagihan: Siapa Utang Apa, ke Meja Mana",
          eyebrow: "Sisa adalah satu-satunya angka yang penting",
          blocks: [
            {
              type: "paragraph",
              text: "Tab Tagihan adalah tempat uang berpindah. Ia boleh dibuka oleh owner, admin, manager, dan cashier. Setiap baris menunjukkan {pelanggan} · {meja/Takeaway} dan Sisa: Rp… — jumlah yang belum dibayar untuk tagihan itu. Kasir bekerja dari sisa ini, bukan dari ingatan total pesanan.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-shift-close",
              title: "Dari tagihan terbuka menuju tutup shift yang bersih",
              caption:
                "Tagihan yang masih terbuka pada akhir shift menjadi pekerjaan serah terima. Panel Shift Kasir untuk Tutup Shift Kasir membaca penerimaan tunai shift ini — tagihan lunaslah yang mengisinya dengan benar.",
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
          eyebrow: "Tunai hanya setelah shift dibuka",
          blocks: [
            {
              type: "steps",
              title: "Menerima pembayaran tunai yang benar",
              steps: [
                {
                  title: "Pastikan shift terbuka",
                  description:
                    "Pembayaran tunai terkunci sampai shift kasir dibuka. Bila banner Shift Belum Dibuka tampil, buka shift dengan Modal kas awal terlebih dahulu — jangan menerima tunai di luar shift.",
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
              title: "Uang tunai tanpa shift terbuka tidak tercatat dengan benar",
              body: "Menerima tunai sebelum Buka Shift Kasir memutus rantai Modal kas awal + Penerimaan tunai shift ini = Kas diharapkan. Akibatnya selisih di akhir hari tidak dapat dijelaskan secara jujur. Selalu: buka shift, baru terima tunai.",
            },
          ],
        },
        {
          id: "pembatalan-item-refund",
          heading: "Batalkan Item: Khusus Owner, Admin, Manager",
          eyebrow: "Kasir dan dapur tidak dapat membatalkan item",
          blocks: [
            {
              type: "paragraph",
              text: "Pembatalan item dan refund adalah tindakan uang. Karena itu Batalkan item hanya tersedia untuk owner, admin, dan manager. Cashier dan kitchen tidak dapat membatalkan item — bila pelanggan meminta pembatalan, panggil manager; jangan berjanji refund dari meja kasir.",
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
                    "Alasan pembatalan wajib diisi — tanpa alasan, pembatalan tidak dilanjutkan. Konfirmasi dengan Ya, batalkan item hanya bila alasan dan itemnya sudah benar.",
                  badge: "Alasan pembatalan (wajib)",
                },
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Nilai item dikreditkan kembali ke tagihan",
              body: "Pembatalan yang terkonfirmasi mengkreditkan nilai item kembali ke tagihan, sehingga Sisa: Rp… berkurang sebesar nilai item tersebut. Inilah sebabnya pembatalan tidak boleh dilakukan sembarang peran: ia langsung mengubah utang pelanggan dan penerimaan kas shift.",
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
          heading: "Checklist Tagihan yang Bersih",
          eyebrow: "Siap cetak — sebelum dan sesudah pembayaran",
          blocks: [
            {
              type: "comparison",
              leftTitle: "Boleh dilakukan kasir",
              rightTitle: "Harus kata manager",
              rows: [
                {
                  topic: "Melihat & menerima pembayaran",
                  left: "Tab Tagihan untuk owner, admin, manager, cashier; Terima Tunai & Cetak Struk setelah shift terbuka",
                  right: "—",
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
          heading: "Panel Shift Kasir: Tutup Shift Kasir",
          eyebrow: "Hitung fisik, lalu bandingkan",
          blocks: [
            {
              type: "paragraph",
              text: "Menutup shift adalah menguji kejujuran hari itu dengan uang fisik. Panel Shift Kasir menyediakan Tutup Shift Kasir: layar membandingkan Kas diharapkan — Modal kas awal ditambah Penerimaan tunai shift ini — dengan Uang tunai terhitung (Rp) yang Anda ketik dari laci.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-shift-close",
              title: "Anatomi tutup shift",
              caption:
                "Kas diharapkan berasal dari Modal kas awal + Penerimaan tunai shift ini. Uang tunai terhitung adalah hasil hitungan fisik laci; selisih keduanya adalah Selisih.",
            },
            {
              type: "steps",
              title: "Menutup shift langkah demi langkah",
              steps: [
                {
                  title: "Berondong tagihan terbuka terakhir",
                  description:
                    "Periksa Tagihan terbuka dan selesaikan yang dapat diselesaikan sekarang, atau catat dengan jelas mana yang diserahkan ke shift berikutnya. Jangan menutup shift dengan tagihan menggantung tanpa catatan.",
                  badge: "Tagihan terbuka",
                },
                {
                  title: "Hitung kas fisik di laci",
                  description:
                    "Hitung per denominasi dan jumlahkan perlahan. Uang yang dihitung inilah yang akan menjadi Uang tunai terhitung (Rp) — bukan angka harapan.",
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
                    "Selisih adalah Kas diharapkan dikurangi uang terhitung. Bila nol, penutupan bersih. Bila tidak nol, alasan menjadi wajib — lihat bagian berikut.",
                  badge: "Selisih",
                },
              ],
            },
          ],
        },
        {
          id: "selisih-wajib-alasan",
          heading: "Bila Selisih Tidak Nol, Alasan Wajib",
          eyebrow: "Selisih ≠ 0",
          blocks: [
            {
              type: "callout",
              tone: "warning",
              title: "Alasan selisih / catatan tutup shift wajib diisi bila Selisih ≠ 0",
              body: "Kas diharapkan tidak sama dengan Uang tunai terhitung (Rp) berarti ada cerita yang harus ditulis: kembalian keliru, pembayaran belum tercatat, pengambilan uang untuk keperluan outlet, atau kesalahan hitung. Tulis Alasan selisih / catatan tutup shift yang jujur dan spesifik — owner membaca angka ini sebelum membaca angka lain.",
              items: [
                "Hitung ulang sekali sebelum menulis alasan — kesalahan hitung adalah penyebab paling sederhana.",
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
          eyebrow: "Shift selesai boleh ditutup, hari belum selesai dibaca",
          blocks: [
            {
              type: "visual",
              visualId: "pos-anatomy-rekap",
              title: "Anatomi Rekap Shift dan Ringkasan Harian",
              caption:
                "Setelah Tutup Shift Kasir, periksa Rekap Shift / Ringkasan Harian: penjualan, penerimaan tunai, tagihan terbuka yang diserahkan, dan selisih yang sudah dijelaskan.",
            },
            {
              type: "paragraph",
              text: "Tutup shift yang baik tidak berakhir pada tombol. Rekap Shift dan Ringkasan Harian adalah bukti yang dibaca owner dan shift berikutnya: apa yang terjual, berapa tunai masuk, tagihan apa yang masih terbuka, dan selisih apa yang sudah dijelaskan. Serahkan angka-angka itu, bukan cerita dari ingatan.",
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
                  detail: "Alasan wajib dan spesifik — tanpa itu penutupan selisih tidak jujur.",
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
              title: "Selisih kecil yang dijelaskan lebih baik daripada nol yang dipalsukan",
              body: "Owner dapat menindaklanjuti alasan yang jujur — kembalian keliru, hitung ulang, pembayaran tertunda. Angka nol hasil menyalin Kas diharapkan tanpa menghitung menghapus kemampuan owner untuk belajar dari hari itu dan merusak kepercayaan pada shift berikutnya.",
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
          heading: "Mulai dari Gejala, Ikuti Cabangnya",
          eyebrow: "Jangan menebak — periksa berurutan",
          blocks: [
            {
              type: "paragraph",
              text: "Hampir semua kekacauan harian di kasir dan dapur bermuara pada lima sebab: shift belum dibuka, pesanan outlet sedang dipause, notifikasi mati di perangkat pemantau, sesi login biometrik kedaluwarsa atau terkunci, atau layar yang basi karena belum dimuat ulang. Pohon keputusan di bawah membawa Anda dari gejala ke pemeriksaan yang benar — urut, jangan lompat.",
            },
            {
              type: "visual",
              visualId: "troubleshooting-decision-tree",
              title: "Pohon keputusan troubleshooting harian",
              caption:
                "Pembayaran tunai terkunci, pesanan berhenti, notifikasi diam, login terkunci, dan layar basi — masing-masing bercabang ke perbaikannya sendiri.",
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
                  title: "Layar basi",
                  description: "Snapshot belum segar: klik Muat Ulang atau periksa koneksi sebelum menekan tombol apa pun.",
                  badge: "5",
                },
                {
                  title: "Masih buntu?",
                  description: "Catat gejala, waktu, outlet, dan langkah yang sudah dicoba — serahkan ke owner/manager dengan bukti itu, bukan tebakan.",
                  badge: "Eskalasi",
                },
              ],
            },
          ],
        },
        {
          id: "lima-insiden-harian",
          heading: "Lima Insiden Harian, Satu Perbaikan Masing-Masing",
          eyebrow: "Kartu meja — ikuti nomornya",
          blocks: [
            {
              type: "steps",
              title: "Diagnosis berurutan untuk lima insiden teratas",
              steps: [
                {
                  title: "1 — Pembayaran tunai terkunci",
                  description:
                    "Gejala: banner Shift Belum Dibuka — pembayaran tunai tidak dapat diterima sebelum shift kasir dibuka. Perbaikan: hitung laci, isi Modal kas awal, klik Buka Shift Kasir (owner, admin, manager, cashier), lalu pastikan lencana berubah menjadi Shift: Terbuka. Jangan menerima tunai sebelum itu.",
                  badge: "Shift: Terbuka",
                },
                {
                  title: "2 — Pesanan berhenti datang",
                  description:
                    "Gejala: katalog ramai tetapi tab Pesanan ({n}) tidak bertambah. Periksa toggle pesanan outlet: status ORDERING_PAUSED berarti pesanan online outlet dipause oleh owner/manager. Minta owner/manager memeriksa kendali outlet dan menyalakan kembali bila memang ingin menerima pesanan — kasir jangan mengarang sebab lain.",
                  badge: "ORDERING_PAUSED",
                },
                {
                  title: "3 — Notifikasi diam",
                  description:
                    "Bedakan perangkatnya. Android: pastikan izin notifikasi diberikan dan Aktifkan notifikasi pesanan menyala di panel Perangkat dan pembaruan untuk outlet ini (push FCM menjalankan push per perangkat per outlet). Windows: Aktifkan notifikasi saat aplikasi terbuka hanya memindai antrean outlet aktif setiap 15 detik selama aplikasi terbuka — aplikasi tertutup berarti tidak ada bunyi. Buka kembali aplikasi, atau andalkan perangkat Android yang FCM-nya aktif.",
                  badge: "FCM vs polling 15 detik",
                },
                {
                  title: "4 — Biometrik terkunci / login kedaluwarsa",
                  description:
                    "Gejala: Buka dengan biometrik menolak, atau sesi Android habis. Coba Kunci sesi tidak menyelesaikan sesi kedaluwarsa — mulai ulang alur masuk dari tautan dalam tampiloka://auth/start, selesaikan di browser sistem, dan kembali lewat tampiloka://auth/callback. Bila perangkat hilang atau berganti tangan, Akhiri sesi di perangkat ini.",
                  badge: "tampiloka://auth/start",
                },
                {
                  title: "5 — Layar tampak basi",
                  description:
                    "Kartu tidak berubah padahal jam sibuk. Klik Muat Ulang pada tab Dapur atau Pesanan — snapshot menyegarkan tiap 15 detik saat tab terlihat, tetapi layar yang tidak terlihat tidak terbarui di belakang layar. Bila Muat Ulang tidak mengubah apa pun, periksa koneksi jaringan perangkat lalu muat ulang lagi sebelum menekan Siapkan, Terima pesanan, atau tombol pembayaran apa pun.",
                  badge: "Muat Ulang",
                },
              ],
            },
          ],
        },
        {
          id: "bandingkan-gejala",
          heading: "Bedakan Gejala yang Mirip",
          eyebrow: "Salah diagnosis = perbaikan yang salah",
          blocks: [
            {
              type: "comparison",
              leftTitle: "Ini masalah saya bila…",
              rightTitle: "Bukan — periksa ini",
              rows: [
                {
                  topic: "Tunai tidak bisa diterima",
                  left: "Banner Shift Belum Dibuka tampil dan lencana bukan Shift: Terbuka",
                  right: "Dapur terasa basi? Itu Muat Ulang — beda sebab, beda perbaikan",
                },
                {
                  topic: "Pesanan online sepi",
                  left: "Tab Pesanan ({n}) tidak bertambah dan outlet berstatus ORDERING_PAUSED",
                  right: "Tab Dapur belum digeser? Itu layar basi — klik Muat Ulang duluan",
                },
                {
                  topic: "Tidak ada bunyi pesanan",
                  left: "Android tanpa izin/FCM, atau desktop Windows sudah ditutup",
                  right: "Pesanan sebenarnya masuk tetapi tidak terlihat? Muat Ulang tab Pesanan",
                },
                {
                  topic: "Tidak bisa masuk kembali",
                  left: "Biometrik menolak / sesi kedaluwarsa — mulai dari tampiloka://auth/start",
                  right: "Ini bukan alasan membuka shift tanpa login; selesaikan login dulu",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Jangan “memperbaiki” pesanan yang diam dengan menekan tombol membabi buta",
              body: "ORDERING_PAUSED, layar basi, dan notifikasi mati terlihat sama dari meja kasir — semuanya terasa seperti “tidak ada pesanan”. Menekan Terima pesanan pada kartu lama, menerima tunai tanpa shift terbuka, atau menyalahkan jaringan tanpa memeriksa toggle hanya menambah kekacauan. Ikuti cabang pohonnya dari gejala yang benar.",
            },
          ],
        },
        {
          id: "checklist-eskalasi",
          heading: "Checklist Eskalasi yang Berguna",
          eyebrow: "Siap cetak — isi sebelum memanggil manager",
          blocks: [
            {
              type: "checklist",
              title: "Lima insiden harian — periksa sebelum jam sibuk berikutnya",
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
                  label: "Tab Dapur dan Pesanan sudah di-Muat Ulang",
                  detail: "Snapshot segar tiap 15 detik saat tab terlihat; periksa koneksi bila Muat Ulang tidak membantu.",
                },
                {
                  label: "Catatan eskalasi siap diserahkan",
                  detail: "Gejala, waktu kejadian, outlet, dan langkah yang sudah dicoba — tanpa tebakan penyebab.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Satu gejala, satu sebab pertama yang diperiksa",
              body: "Tunai terkunci → shift. Pesanan berhenti → ORDERING_PAUSED. Bunyi hilang → izin/FCM Android atau aplikasi desktop yang tertutup. Login menolak → tampiloka://auth/start. Kartu membeku → Muat Ulang dan koneksi. Urutan ini menyelesaikan hampir setiap pagi yang kacau sebelum antrean pertama terbentuk.",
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
        "The three POS install paths — web, Android APK, and desktop app — and the correct first sign-in steps.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "install-channels",
      sections: [
        {
          id: "three-install-paths",
          heading: "Three Install Paths, One Workspace",
          eyebrow: "Pick your device",
          blocks: [
            {
              type: "paragraph",
              text: "The Tampiloka POS runs on the web, on Android, and on Windows desktop. All three open the same workspace, work against the same Bisnis, Layanan, and Outlet, and use the same account. The differences are only how the app reaches the device, how you sign in, and how updates and notifications arrive. Choose the path that matches the device you actually have at the outlet — do not install all three on one device just because you can.",
            },
            {
              type: "visual",
              visualId: "install-channels",
              title: "The three POS install channels",
              caption:
                "The web opens in a browser, Android installs from a signed release APK, and Windows desktop installs from a signed NSIS installer with a signed auto-updater.",
            },
            {
              type: "table",
              caption: "Compare the three paths before you choose",
              headers: ["Path", "How to install / open", "How to sign in", "Updates"],
              rows: [
                [
                  "Web",
                  "Open https://app.tampiloka.site in a browser",
                  "OAuth PKCE S256 via auth.tampiloka.site — email/password or Google",
                  "Nothing to install; always the latest server version",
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
          eyebrow: "No installation",
          blocks: [
            {
              type: "paragraph",
              text: "The web path is the fastest way to start a shift and the safest for shared devices. Nothing is installed and no version is left behind — the browser always opens the latest app from the server.",
            },
            {
              type: "steps",
              title: "Web sign-in steps",
              steps: [
                {
                  title: "Open the Tampiloka workspace",
                  description:
                    "Visit https://app.tampiloka.site, or start from tampiloka.site/auth/sign-in — both lead to the same sign-in flow.",
                },
                {
                  title: "Click Masuk",
                  description:
                    "Choose Masuk. You are sent to auth.tampiloka.site with OAuth PKCE S256 — a secure sign-in flow that never stores your password on the POS page.",
                },
                {
                  title: "Sign in with email and password, or Google",
                  description:
                    "Use your Tampiloka account credentials, or continue with Google if your account is connected to Google.",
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
              title: "Shared device? Use the web",
              body: "On a shared cashier computer, web mode avoids install files left behind between shifts. Sign in, work the shift, then end the session on the device — no need to uninstall anything.",
            },
          ],
        },
        {
          id: "sign-in-on-android-apk",
          heading: "Android: Direct APK, Biometrics, and Push Notifications",
          eyebrow: "Signed APK",
          blocks: [
            {
              type: "paragraph",
              text: "The Android app is distributed as a signed release APK through site.tampiloka.app. Before installing, verify the file against the SHA256SUMS published with that release — if the file fingerprint does not match, do not install it. Sign-in opens the system browser and returns to the app via tampiloka://auth/callback, so credentials are never typed into the native app.",
            },
            {
              type: "steps",
              title: "Install and sign in on Android",
              steps: [
                {
                  title: "Download and verify the APK",
                  description:
                    "Download the signed release APK from site.tampiloka.app and match its hash against SHA256SUMS from the same release before installing.",
                },
                {
                  title: "Sign in through the system browser",
                  description:
                    "Start sign-in in the app. The system browser opens for authentication, then you return to the app automatically via tampiloka://auth/callback.",
                },
                {
                  title: "Turn on Strong Biometric Lock",
                  description:
                    "Buka dengan biometrik unlocks the device session; Kunci sesi locks it at any time, and Akhiri sesi di perangkat ini ends the session on that device. If a device is lost, ending its session here is the first step.",
                  badge: "Buka dengan biometrik",
                },
                {
                  title: "Enable order notifications per device",
                  description:
                    "In the Perangkat dan pembaruan panel, turn on Aktifkan notifikasi pesanan. Permission applies per device and per outlet via FCM — enable it only for outlets this device actually monitors.",
                  badge: "Perangkat dan pembaruan",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "An honest note about direct-APK updates",
              body: "A direct APK does not update itself in-app. Updates are installed by downloading the newest signed APK release and installing it. The in-app store link only applies when Play Store publishing is enabled for that device.",
              items: [
                "Check SHA256SUMS on every new release before installing.",
                "Never install an APK from any source other than site.tampiloka.app.",
                "Tell the owner/manager when a device version lags far behind the latest release.",
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Biometrics lock the device; they do not replace the shift",
              body: "Strong Biometric Lock protects the session on one device, with haptics for touch feedback. This lock does not open a shift, take a payment, or replace role permissions — the cashier still opens the shift honestly and closes it at the end of the day.",
            },
          ],
        },
        {
          id: "sign-in-on-windows-desktop",
          heading: "Windows Desktop: Signed NSIS Installer and Signed Updates",
          eyebrow: "Tauri desktop app",
          blocks: [
            {
              type: "paragraph",
              text: "The Windows desktop app is built with Tauri and installed through a signed NSIS installer. In-app updates are Ed25519-signed, so only official updates can be installed. Desktop is ideal for a cashier desk that stays on all day.",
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
                    "Use Periksa pembaruan to see whether a newer release exists, then Pasang pembaruan bertanda tangan to install it. An unofficially signed update will be rejected.",
                  badge: "Periksa pembaruan",
                },
                {
                  title: "Turn on notifications while the app is open",
                  description:
                    "Enable Aktifkan notifikasi saat aplikasi terbuka if this desk is the order-monitoring screen. The app polls the active outlet queue every 15 seconds while it is open.",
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
                  right: "Polls the active outlet queue every 15 seconds only while the app is open — not OS push when closed",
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
              title: "A closed desktop app means notifications stop",
              body: "Desktop notifications only work while the app is open and polling the queue every 15 seconds. If the app is closed, the computer is off, or the network drops, desktop will not sound for new orders — rely on an Android device with FCM permission enabled, or keep the web Dapur and Pesanan tabs open.",
            },
          ],
        },
        {
          id: "checklist-before-first-shift",
          heading: "Checklist Before Your First Shift",
          eyebrow: "Printable — tick it at the cashier desk",
          blocks: [
            {
              type: "checklist",
              title: "Before you take the first order",
              items: [
                {
                  label: "Signed in to the correct outlet",
                  detail: "The Bisnis, Layanan, Outlet selector only appears with more than one option — when it appears, do not just pick the first outlet.",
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
          heading: "The Golden Rule: Open the Shift Before Taking Cash",
          eyebrow: "Non-negotiable",
          blocks: [
            {
              type: "paragraph",
              text: "Cash payment is locked until the cashier shift is opened. This is not mere etiquette — the whole shift cash calculation rests on the starting float recorded when the shift opens. Without it, there is no starting point for proving the cash at day's end.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-cashier",
              title: "Cashier screen anatomy",
              caption:
                "The Kasir tab holds menu search, Keranjang Kasir, the Takeaway or table choice, and Buat pesanan. The header shift badge shows whether cash payment may be taken.",
            },
            {
              type: "callout",
              tone: "warning",
              title: "Shift Belum Dibuka — pembayaran tunai tidak dapat diterima sebelum shift kasir dibuka.",
              body: "If this banner appears, stop. Do not take cash, do not promise a price, and do not pile up cash orders. Open the shift first — it is only three taps below.",
            },
          ],
        },
        {
          id: "opening-the-shift",
          heading: "Opening the Cashier Shift",
          eyebrow: "The starting float is cash zero",
          blocks: [
            {
              type: "steps",
              title: "Open a shift in seconds",
              steps: [
                {
                  title: "Count the cash in the drawer",
                  description:
                    "Physically count the float that will become Modal kas awal — coins, small notes, and change handed over from the previous shift.",
                },
                {
                  title: "Enter Modal kas awal",
                  description:
                    "Type the amount exactly as counted. This number becomes part of Kas diharapkan at close: Modal kas awal plus this shift's cash takings.",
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
              text: "Record the same starting float in the outlet shift notes if your outlet keeps a companion notebook. If the on-screen and drawer figures already differ at the start, that difference will appear as Selisih at close — resolve it now by recounting, not at the end of the day.",
            },
          ],
        },
        {
          id: "cashier-tab-transactions",
          heading: "Transactions on the Kasir Tab",
          eyebrow: "Cart, table, and Buat pesanan",
          blocks: [
            {
              type: "steps",
              title: "From menu to Struk {outlet} in one flow",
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
                    "Choose Takeaway / Bawa Pulang, or a table shown as Meja {kode} ({area}) — the table code and its area. On camera-capable devices, Pindai QR meja can pick the table faster.",
                  badge: "Takeaway / Bawa Pulang",
                },
                {
                  title: "Fill Nama pelanggan (opsional)",
                  description:
                    "Leave it empty for Tamu Kasir. A filled name must be 2–60 characters. This name appears on the bill as {pelanggan} · {meja/Takeaway}.",
                  badge: "Default: Tamu Kasir",
                },
                {
                  title: "Click Buat pesanan",
                  description:
                    "Buat pesanan runs one atomic chain — CREATE_QUOTE → SUBMIT_ORDER_REQUEST → ACCEPT_ORDER_REQUEST — then prints Struk {outlet}. Because it is atomic, a cashier order does not stop at awaiting-acceptance: it is accepted immediately and enters the kitchen flow. Do not double-click; wait for the receipt.",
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
                  "Customer label on the bill; default Tamu Kasir; 2–60 characters",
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
          eyebrow: "Role limits protect the cash",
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
                  right: "kitchen does not open a shift — cash payment stays locked until a cashier opens it",
                },
                {
                  topic: "Buat pesanan",
                  left: "The cashier builds Keranjang Kasir and clicks Buat pesanan",
                  right: "Kitchen orders still run through the Dapur tab; their status follows the state machine",
                },
                {
                  topic: "Item cancellation",
                  left: "Covered on the Bills, Payments & Cancellations page — owner, admin, manager only",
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
                  label: "Customer name is sensible (2–60 characters)",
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
        "Understand order statuses from incoming to completed and how the kitchen screen guides the team's work queue.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "cashier-kitchen-state-machine",
      sections: [
        {
          id: "kitchen-tab-work-queue",
          heading: "The Dapur Tab: A Living Work Queue",
          eyebrow: "Visible to five roles",
          blocks: [
            {
              type: "paragraph",
              text: "The Dapur tab is the shared working screen for the kitchen and cashier team. It is visible to owner, admin, manager, cashier, and kitchen — everyone who needs to see the queue without opening a report. Each order card is one job: its items, its table or Takeaway, and the next valid button for its current status.",
            },
            {
              type: "visual",
              visualId: "cashier-kitchen-state-machine",
              title: "Cashier–kitchen order state machine",
              caption:
                "HELD_FOR_PAYMENT only appears for PREPAY, then QUEUED → PREPARING → READY → DELIVERED or PICKED_UP. CANCELLED is the terminal status when an order is cancelled.",
            },
            {
              type: "callout",
              tone: "info",
              title: "The screen refreshes itself every 15 seconds",
              body: "The Dapur tab snapshot refreshes every 15 seconds while the tab is visible. If you just came back from the stove and the screen looks unchanged, click Muat Ulang — never guess a status from memory.",
              items: [
                "Visible tab = snapshot updated every 15 seconds.",
                "Click Muat Ulang whenever you are unsure.",
                "Status only advances through the valid button for the current status.",
              ],
            },
          ],
        },
        {
          id: "order-state-machine",
          heading: "The Order State Machine, Exactly as On Screen",
          eyebrow: "One direction, no shortcuts",
          blocks: [
            {
              type: "table",
              caption: "Status sequence and what it means in the kitchen",
              headers: ["Status", "Meaning", "Next button"],
              rows: [
                [
                  "HELD_FOR_PAYMENT",
                  "A PREPAY order held awaiting payment — only occurs when the cashier uses PREPAY",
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
                  "Delivered to the table — terminal for dine-in",
                  "Done",
                ],
                [
                  "PICKED_UP",
                  "Picked up by the customer — terminal for takeaway",
                  "Done",
                ],
                [
                  "CANCELLED",
                  "Cancelled — terminal; it can no longer be cooked",
                  "None",
                ],
              ],
            },
            {
              type: "paragraph",
              text: "Notice the branch at the end: READY ends as DELIVERED for dine-in, or PICKED_UP for takeaway. Ending on the wrong branch makes the order look finished at the wrong table — so match the order type on the card before pressing the handover button.",
            },
          ],
        },
        {
          id: "kitchen-steps",
          heading: "Press the Right Button, on the Right Card",
          eyebrow: "Siapkan → Siap Saji → Diambil / Diantar",
          blocks: [
            {
              type: "steps",
              title: "One card's journey from QUEUED to done",
              steps: [
                {
                  title: "Press Siapkan on a QUEUED card",
                  description:
                    "The card moves to PREPARING. This signals to the cashier and team that the stove is actually lit for this order, not merely that someone looked at it.",
                  badge: "Siapkan → PREPARING",
                },
                {
                  title: "Cook, then press Siap Saji",
                  description:
                    "Once every item on the card is finished, press Siap Saji. The card moves to READY and waits for handover — READY does not mean it has reached the customer.",
                  badge: "Siap Saji → READY",
                },
                {
                  title: "Hand over: Diambil or Diantar",
                  description:
                    "For Takeaway press Diambil so the status becomes PICKED_UP. For dine-in press Diantar so the status becomes DELIVERED. These two buttons are not interchangeable.",
                  badge: "Diambil / Diantar",
                },
                {
                  title: "If a card looks stale, Muat Ulang",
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
          heading: "Kitchen Discipline Checklist",
          eyebrow: "Printable — pin it at the pass",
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
                  detail: "This status is only for PREPAY orders awaiting payment.",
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
              title: "CANCELLED is the end of the road",
              body: "A CANCELLED card cannot be cooked, handed over, or revived from the Dapur tab. If the customer still needs the same order, create a new cashier order via the Kasir tab once the shift and payment are correctly confirmed.",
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
        "Respond to incoming online orders — when to accept, when to reject, and the impact on customers and stock.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-orders",
      sections: [
        {
          id: "orders-tab-requested",
          heading: "The Pesanan ({n}) Tab: Answering REQUESTED Orders",
          eyebrow: "The count badge is your answering queue",
          blocks: [
            {
              type: "paragraph",
              text: "Customer orders from the online catalog arrive as REQUESTED and wait for your answer on the Pesanan ({n}) tab. The number in parentheses is how many orders still await an answer — not sales, and not the kitchen queue. While an order is REQUESTED, the kitchen has not started cooking and the customer has no certainty yet.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-orders",
              title: "Orders tab anatomy",
              caption:
                "The Pesanan tab shows REQUESTED orders to accept or reject. The neighbouring Staf tab holds table-help requests from customers already seated.",
            },
            {
              type: "callout",
              tone: "tip",
              title: "A fast answer protects customer trust",
              body: "Read the items, quantities, and table/takeaway before answering. Accept only what can genuinely be cooked now; reject honestly when stock or capacity does not allow it — a clearly rejected customer is better than an accepted order that stalls.",
            },
          ],
        },
        {
          id: "accept-or-reject",
          heading: "Accept the Order or Reject It",
          eyebrow: "Two buttons, two consequences",
          blocks: [
            {
              type: "steps",
              title: "Responding to one incoming order",
              steps: [
                {
                  title: "Open Pesanan ({n}) and read the card",
                  description:
                    "Check the items, quantities, and destination (table or takeaway). A skimmed REQUESTED card is the most common source of mistakes.",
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
                    "Press Tolak pesanan, fill Alasan penolakan (opsional) in the Production Portal, then confirm with Ya, tolak pesanan — or Batal to abandon the rejection without sending anything.",
                  badge: "Ya, tolak pesanan / Batal",
                },
              ],
            },
            {
              type: "callout",
              tone: "demo",
              title: "Demo/Starter note vs the Production Portal",
              body: "In the Demo/Starter app, rejection requires a reason of at least 3 characters. In the Production Portal, Alasan penolakan (opsional) may be left empty. Do not carry the demo habit of writing long reasons into the production rush — and do not expect demo staff to leave empty a reason that is genuinely required there.",
              items: [
                "Demo/Starter: rejection reason minimum 3 characters.",
                "Production Portal: the rejection reason is optional.",
                "Confirmation is the same: Ya, tolak pesanan; Batal cancels the action.",
              ],
            },
            {
              type: "table",
              caption: "Accept vs Reject — the immediate impact",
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
                  "No impact — the order stays REQUESTED and unanswered",
                  "Still waiting for an answer; do not let the card be forgotten",
                ],
              ],
            },
          ],
        },
        {
          id: "table-help-requests",
          heading: "The Staf Tab: Table-Help Requests",
          eyebrow: "Handle it, then Tandai selesai",
          blocks: [
            {
              type: "paragraph",
              text: "Orders are not the only things arriving from customers. Via the Staf tab, seated customers can send a Permintaan bantuan meja (table-help request). Its type is recognised from the following buttons, and every request is handled by a human — none closes itself automatically.",
            },
            {
              type: "cards",
              columns: 3,
              items: [
                {
                  title: "Panggil staf",
                  description: "The customer wants someone at the table; go over and ask what they need.",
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
                    "Panggil staf, Minta tagihan, Minta alat makan, Bungkus sisa makanan, and Kendala pesanan each demand a different response — do not treat them all the same.",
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
                    "Tandai selesai only after you have genuinely helped the customer — not the moment you merely read the request.",
                  badge: "Tandai selesai",
                },
              ],
            },
          ],
        },
        {
          id: "incoming-checklist",
          heading: "Incoming-Orders Answering Checklist",
          eyebrow: "Printable — beside the monitoring screen",
          blocks: [
            {
              type: "checklist",
              title: "Before the lunch rush",
              items: [
                {
                  label: "The Pesanan ({n}) badge is read and maintained",
                  detail: "Every REQUESTED order gets Terima pesanan or Tolak pesanan — none is left hanging.",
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
              title: "An unanswered order is not a safe order",
              body: "A left-behind REQUESTED order leaves the customer waiting without certainty. If the Pesanan ({n}) tab stops growing while the catalog is busy, check the outlet ordering toggle — see the Daily Troubleshooting page for the ORDERING_PAUSED status.",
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
          heading: "The Tagihan Tab: Who Owes What, at Which Table",
          eyebrow: "Sisa is the only number that matters",
          blocks: [
            {
              type: "paragraph",
              text: "The Tagihan tab is where money changes hands. It may be opened by owner, admin, manager, and cashier. Each row shows {pelanggan} · {meja/Takeaway} and Sisa: Rp… — the amount still unpaid on that bill. The cashier works from this remainder, never from a remembered order total.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-shift-close",
              title: "From open bills to a clean shift close",
              caption:
                "Bills still open at shift's end become handover work. The Shift Kasir panel for Tutup Shift Kasir reads this shift's cash takings — settled bills are what fill it correctly.",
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
          eyebrow: "Cash only after the shift is open",
          blocks: [
            {
              type: "steps",
              title: "Taking a cash payment correctly",
              steps: [
                {
                  title: "Make sure the shift is open",
                  description:
                    "Cash payment is locked until the cashier shift is opened. If the Shift Belum Dibuka banner shows, open the shift with Modal kas awal first — never take cash outside a shift.",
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
                    "This button takes cash for the bill remainder and prints its receipt. Hand the receipt to the customer and count change from the money actually received.",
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
              title: "Cash taken without an open shift is recorded wrongly",
              body: "Taking cash before Buka Shift Kasir breaks the chain Modal kas awal + this shift's cash takings = Kas diharapkan. The end-of-day difference then cannot be explained honestly. Always: open the shift, then take cash.",
            },
          ],
        },
        {
          id: "item-cancellation-refund",
          heading: "Batalkan Item: Owner, Admin, Managers Only",
          eyebrow: "Cashier and kitchen cannot cancel items",
          blocks: [
            {
              type: "paragraph",
              text: "Item cancellation and refunds are money actions. That is why Batalkan item is available only to owner, admin, and manager. Cashier and kitchen cannot cancel an item — if a customer asks for a cancellation, call a manager; never promise a refund from the cashier desk.",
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
                    "The cancellation reason is mandatory — without a reason the cancellation does not proceed. Confirm with Ya, batalkan item only when the reason and item are both correct.",
                  badge: "Alasan pembatalan (wajib)",
                },
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "The item value is credited back to the bill",
              body: "A confirmed cancellation credits the item value back to the bill, so Sisa: Rp… falls by that item's value. This is exactly why cancellation is restricted: it directly changes the customer's debt and the shift's cash takings.",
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
          heading: "Clean-Bills Checklist",
          eyebrow: "Printable — before and after payment",
          blocks: [
            {
              type: "comparison",
              leftTitle: "The cashier may do this",
              rightTitle: "Manager's word required",
              rows: [
                {
                  topic: "Viewing & taking payment",
                  left: "Tagihan tab for owner, admin, manager, cashier; Terima Tunai & Cetak Struk after the shift opens",
                  right: "—",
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
          heading: "The Shift Kasir Panel: Tutup Shift Kasir",
          eyebrow: "Count physically, then compare",
          blocks: [
            {
              type: "paragraph",
              text: "Closing a shift tests the day's honesty against physical money. The Shift Kasir panel provides Tutup Shift Kasir: the screen compares Kas diharapkan — Modal kas awal plus Penerimaan tunai shift ini (this shift's cash takings) — against the Uang tunai terhitung (Rp) you type from the drawer.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-shift-close",
              title: "Shift-close anatomy",
              caption:
                "Kas diharapkan comes from Modal kas awal + Penerimaan tunai shift ini. Uang tunai terhitung is your physical drawer count; their difference is Selisih.",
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
                    "Count by denomination and total slowly. This counted money becomes Uang tunai terhitung (Rp) — not the hoped-for figure.",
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
                    "Selisih is Kas diharapkan minus the counted money. Zero means a clean close. Non-zero means a reason becomes mandatory — see the next section.",
                  badge: "Selisih",
                },
              ],
            },
          ],
        },
        {
          id: "variance-reason-mandatory",
          heading: "When Selisih Is Not Zero, a Reason Is Mandatory",
          eyebrow: "Selisih ≠ 0",
          blocks: [
            {
              type: "callout",
              tone: "warning",
              title: "Alasan selisih / catatan tutup shift is mandatory when Selisih ≠ 0",
              body: "Kas diharapkan not matching Uang tunai terhitung (Rp) means there is a story to write: wrong change, an unrecorded payment, money taken for outlet needs, or a counting error. Write an honest, specific Alasan selisih / catatan tutup shift — the owner reads this number before any other.",
              items: [
                "Recount once before writing the reason — a counting error is the simplest cause.",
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
          eyebrow: "The shift may close; the day still needs reading",
          blocks: [
            {
              type: "visual",
              visualId: "pos-anatomy-rekap",
              title: "Rekap Shift and Ringkasan Harian anatomy",
              caption:
                "After Tutup Shift Kasir, check Rekap Shift / Ringkasan Harian: sales, cash takings, handed-over open bills, and the explained difference.",
            },
            {
              type: "paragraph",
              text: "A good shift close does not end at the button. Rekap Shift and Ringkasan Harian are the evidence the owner and the next shift read: what sold, how much cash came in, which bills are still open, and which difference has been explained. Hand over those figures, not a story from memory.",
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
                  detail: "The reason is mandatory and specific — without it the close is not honest.",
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
              title: "A small explained difference beats a faked zero",
              body: "The owner can follow up an honest reason — wrong change, a recount, a pending payment. A zero produced by copying Kas diharapkan without counting destroys the owner's ability to learn from the day and damages trust in the next shift.",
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
          heading: "Start from the Symptom, Follow Its Branch",
          eyebrow: "Do not guess — check in order",
          blocks: [
            {
              type: "paragraph",
              text: "Almost every daily cashier-and-kitchen mess comes down to five causes: the shift was never opened, outlet ordering is paused, notifications are silent on the monitoring device, the biometric sign-in session has expired or is locked, or the screen is stale because it was never reloaded. The decision tree below takes you from symptom to the right check — in order, no skipping.",
            },
            {
              type: "visual",
              visualId: "troubleshooting-decision-tree",
              title: "Daily troubleshooting decision tree",
              caption:
                "Locked cash payment, stopped orders, silent notifications, a locked sign-in, and a stale screen — each branches to its own fix.",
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
                  title: "Stale screen",
                  description: "The snapshot is not fresh: click Muat Ulang or check the connection before pressing anything.",
                  badge: "5",
                },
                {
                  title: "Still stuck?",
                  description: "Note the symptom, time, outlet, and steps already tried — hand that evidence to the owner/manager, not a guess.",
                  badge: "Escalate",
                },
              ],
            },
          ],
        },
        {
          id: "five-daily-incidents",
          heading: "Five Daily Incidents, One Fix Each",
          eyebrow: "Desk cards — follow their numbers",
          blocks: [
            {
              type: "steps",
              title: "Ordered diagnosis for the top five incidents",
              steps: [
                {
                  title: "1 — Cash payment locked",
                  description:
                    "Symptom: the Shift Belum Dibuka banner — pembayaran tunai tidak dapat diterima sebelum shift kasir dibuka. Fix: count the drawer, enter Modal kas awal, click Buka Shift Kasir (owner, admin, manager, cashier), then confirm the badge changes to Shift: Terbuka. Never take cash before that.",
                  badge: "Shift: Terbuka",
                },
                {
                  title: "2 — Orders stopped arriving",
                  description:
                    "Symptom: the catalog is busy but Pesanan ({n}) is not growing. Check the outlet ordering toggle: ORDERING_PAUSED means the outlet's online ordering is paused by the owner/manager. Ask the owner/manager to check outlet controls and switch it back on when orders are genuinely wanted — cashiers must not invent other causes.",
                  badge: "ORDERING_PAUSED",
                },
                {
                  title: "3 — Notifications silent",
                  description:
                    "Tell the devices apart. Android: ensure notification permission is granted and Aktifkan notifikasi pesanan is on in the Perangkat dan pembaruan panel for this outlet (FCM push runs per device per outlet). Windows: Aktifkan notifikasi saat aplikasi terbuka only polls the active outlet queue every 15 seconds while the app is open — a closed app means no sound. Reopen the app, or rely on an Android device with FCM enabled.",
                  badge: "FCM vs 15-second polling",
                },
                {
                  title: "4 — Biometric locked / expired sign-in",
                  description:
                    "Symptom: Buka dengan biometrik refuses, or the Android session has run out. Kunci sesi does not cure an expired session — restart the sign-in flow from the deep link tampiloka://auth/start, finish in the system browser, and return via tampiloka://auth/callback. If a device is lost or changing hands, Akhiri sesi di perangkat ini.",
                  badge: "tampiloka://auth/start",
                },
                {
                  title: "5 — Screen looks stale",
                  description:
                    "Cards do not change in the middle of a rush. Click Muat Ulang on the Dapur or Pesanan tab — the snapshot refreshes every 15 seconds while the tab is visible, but a tab you never look at does not update behind your back. If Muat Ulang changes nothing, check the device network connection and reload again before pressing Siapkan, Terima pesanan, or any payment button.",
                  badge: "Muat Ulang",
                },
              ],
            },
          ],
        },
        {
          id: "look-alike-symptoms",
          heading: "Telling Look-Alike Symptoms Apart",
          eyebrow: "Wrong diagnosis = wrong fix",
          blocks: [
            {
              type: "comparison",
              leftTitle: "This is my problem when…",
              rightTitle: "No — check this instead",
              rows: [
                {
                  topic: "Cash cannot be taken",
                  left: "The Shift Belum Dibuka banner shows and the badge is not Shift: Terbuka",
                  right: "The kitchen screen feels stale? That is Muat Ulang — different cause, different fix",
                },
                {
                  topic: "Online orders are quiet",
                  left: "Pesanan ({n}) is not growing and the outlet is ORDERING_PAUSED",
                  right: "Nobody looked at the Dapur tab? That is a stale screen — click Muat Ulang first",
                },
                {
                  topic: "No order sound",
                  left: "Android lacks permission/FCM, or the Windows desktop app is closed",
                  right: "Orders actually arrived but are unseen? Reload the Pesanan tab",
                },
                {
                  topic: "Cannot sign back in",
                  left: "Biometrics refuse / the session expired — start from tampiloka://auth/start",
                  right: "That is no excuse to open a shift without signing in; finish sign-in first",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Do not “fix” silent orders by pressing buttons blindly",
              body: "ORDERING_PAUSED, a stale screen, and dead notifications look identical from the cashier desk — all feel like “no orders”. Pressing Terima pesanan on an old card, taking cash with no open shift, or blaming the network without checking the toggle only adds chaos. Follow the tree's branch from the correct symptom.",
            },
          ],
        },
        {
          id: "escalation-checklist",
          heading: "A Useful Escalation Checklist",
          eyebrow: "Printable — fill it in before calling the manager",
          blocks: [
            {
              type: "checklist",
              title: "Five daily incidents — check before the next rush",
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
                  label: "Dapur and Pesanan tabs have been Muat Ulang-ed",
                  detail: "The snapshot is fresh every 15 seconds while visible; check the connection if reload does not help.",
                },
                {
                  label: "Escalation note ready to hand over",
                  detail: "Symptom, time of occurrence, outlet, and steps already tried — with no guessed causes.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "One symptom, one first cause to check",
              body: "Cash locked → the shift. Orders stopped → ORDERING_PAUSED. Sound gone → Android permission/FCM or a closed desktop app. Sign-in refusing → tampiloka://auth/start. Frozen cards → Muat Ulang and the connection. This order resolves almost every chaotic morning before the first queue forms.",
            },
          ],
        },
      ],
    },
  },
};
