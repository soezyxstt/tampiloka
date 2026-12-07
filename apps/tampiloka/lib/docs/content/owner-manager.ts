import type { DocsLocale, DocsPageContent } from "../types";

/**
 * Track 2 — Owner & Manager (5 pages, `id` canonical + `en` mirror).
 * Slugs, titles, summaries, and reading times track `../manifest.ts` exactly.
 */
export const OWNER_MANAGER_PAGES: Record<DocsLocale, Record<string, DocsPageContent>> = {
  id: {
    "account-activation": {
      slug: "account-activation",
      track: "owner-manager",
      locale: "id",
      title: "Aktivasi Akun & Undangan",
      summary:
        "Cara akun owner dan anggota tim diaktifkan melalui undangan, dan apa yang harus dilakukan penerima undangan pertama kali.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-07",
      leadVisual: "system-architecture",
      sections: [
        {
          id: "cara-kerja-undangan",
          heading: "Cara Kerja Undangan Akun",
          eyebrow: "Untuk Owner & Manager",
          blocks: [
            {
              type: "paragraph",
              text: "Akun dibuat lewat undangan, bukan lewat formulir buat akun di Portal. Dukungan onboarding Tampiloka membuat undangan beserta peran, lalu Anda (atau anggota tim) memverifikasi email dan masuk pertama kali.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "Identity sebagai pintu aktivasi",
              caption:
                "Undangan, verifikasi email, dan reset kata sandi hidup di auth.tampiloka.site; Portal hanya memakai hasilnya untuk menampilkan workspace Anda.",
            },
            {
              type: "steps",
              title: "Dari undangan sampai masuk Portal pertama kali",
              steps: [
                {
                  title: "Terima undangan lewat email",
                  description:
                    "Email undangan berisi peran yang ditetapkan untuk Anda di outlet ini. Simpan email ini — tautan verifikasinya hanya untuk aktivasi pertama.",
                },
                {
                  title: "Verifikasi email di Identity",
                  description:
                    "Klik tautan verifikasi. Akun menjadi aktif, dan Anda diarahkan menyiapkan akses masuk di auth.tampiloka.site.",
                  badge: "auth.tampiloka.site",
                },
                {
                  title: "Masuk lewat Portal",
                  description:
                    "Buka app.tampiloka.site (atau APK / aplikasi desktop) dan masuk dengan akun yang sama.",
                },
                {
                  title: "Pilih workspace Anda",
                  description:
                    "Portal menampilkan pemilih baca-saja Bisnis / Layanan / Outlet. Pilih outlet Anda untuk mulai bekerja.",
                  badge: "Bisnis / Layanan / Outlet",
                },
              ],
            },
          ],
        },
        {
          id: "batas-portal",
          heading: "Batas Portal yang Perlu Anda Tahu",
          blocks: [
            {
              type: "paragraph",
              text: "Saat ini Portal adalah pemilih workspace baca-saja dan belum memiliki formulir buat staf sendiri. Jangan mencari tombol buat atau undang staf di dalam Portal — alur itu memang belum tersedia di sana.",
            },
            {
              type: "visual",
              visualId: "role-picker-cards",
              title: "Peran ditetapkan saat undangan dibuat",
              caption:
                "Pemilik, Manajer, Kasir, dan Dapur menerima peran sejak undangan dibuat oleh dukungan onboarding — Portal hanya menampilkan peran itu saat Anda masuk.",
            },
            {
              type: "callout",
              tone: "warning",
              title: "Belum ada tombol Buat Staf di Portal produksi",
              body: "Undangan staf dan penetapan peran dibuat lewat Identity / dukungan onboarding Tampiloka, bukan dari dalam Portal. Jika Anda butuh menambah anggota tim, hubungi dukungan onboarding dengan nama, email, dan peran yang diinginkan.",
              items: [
                "Portal saat ini hanya memilih workspace: Bisnis / Layanan / Outlet.",
                "Peran tidak dapat dibuat atau diubah sendiri dari Portal.",
                "Staf yang baru diundang tetap harus memverifikasi email sebelum masuk.",
              ],
            },
          ],
        },
        {
          id: "setelah-masuk",
          heading: "Setelah Masuk Pertama Kali",
          blocks: [
            {
              type: "paragraph",
              text: "Setelah verifikasi, satu akun yang sama dipakai di web, APK Android, dan desktop. Anda tidak perlu membuat akun terpisah untuk setiap aplikasi.",
            },
            {
              type: "checklist",
              title: "Pemeriksaan masuk pertama",
              items: [
                {
                  label: "Workspace outlet Anda tampil",
                  detail: "Pemilih Bisnis / Layanan / Outlet menampilkan outlet yang menjadi milik Anda.",
                },
                {
                  label: "Peran Anda sudah benar",
                  detail: "Tab yang tersedia dan aksi seperti Tutup Pesanan atau Tandai habis mengikuti peran undangan Anda.",
                },
                {
                  label: "Anda bisa masuk di perangkat lain",
                  detail: "Akun yang sama berlaku di web, APK Android, dan aplikasi desktop Windows.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Lupa kata sandi? Selalu lewat Identity",
              body: "Gunakan /forgot-password lalu /reset-password di auth.tampiloka.site. Halaman /auth/sign-in di tampiloka.site adalah pintu masuk publik yang mengarah ke Identity — bukan tempat reset kata sandi.",
            },
          ],
        },
      ],
    },
    "outlet-controls": {
      slug: "outlet-controls",
      track: "owner-manager",
      locale: "id",
      title: "Kelola Outlet, Toggle Pesanan & Kebijakan",
      summary:
        "Mengatur profil outlet, menyalakan atau mematikan pesanan online, serta kebijakan operasional yang membaca sistem POS.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-owner",
      sections: [
        {
          id: "kontrol-pesanan",
          heading: "Kontrol Pesanan Outlet",
          eyebrow: "Untuk Owner & Manager",
          blocks: [
            {
              type: "paragraph",
              text: "Kontrol Pesanan Outlet adalah saklar utama pesanan online outlet Anda. Saat saklar terbuka, pelanggan dapat mengirim pesanan dari QR menu; saat ditutup, pesanan baru ditolak sistem.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-owner",
              title: "Portal produksi tempat kontrol ini bekerja",
              caption:
                "Tab Kasir hingga Staf di app.tampiloka.site. Aksi kendali outlet seperti Tutup Pesanan hanya tersedia untuk owner, admin, dan manager.",
            },
            {
              type: "table",
              caption: "Status saklar pesanan dan akibatnya",
              headers: ["Status", "Yang dilihat pelanggan", "Yang terjadi di sistem"],
              rows: [
                [
                  "Outlet menerima pesanan",
                  "QR menu dapat dipakai untuk memesan seperti biasa",
                  "Pesanan baru diterima dan masuk ke antrian tim",
                ],
                [
                  "Tutup Pesanan",
                  "Pesanan baru tidak dapat dikirim",
                  "Backend menolak dengan ORDERING_PAUSED",
                ],
                [
                  "Buka Pesanan",
                  "Pesanan dapat dikirim lagi",
                  "Saklar kembali menerima pesanan dari pelanggan",
                ],
              ],
            },
          ],
        },
        {
          id: "cara-menutup-membuka",
          heading: "Menutup dan Membuka Pesanan",
          blocks: [
            {
              type: "paragraph",
              text: "Hanya owner, admin, dan manager yang dapat mengubah saklar ini. Kasir, dapur, staf, dan pembaca melihat statusnya, tetapi tidak dapat mengubahnya.",
            },
            {
              type: "steps",
              title: "Tutup pesanan saat outlet tidak sanggup menerima",
              steps: [
                {
                  title: "Buka Portal dan pastikan outlet yang benar",
                  description:
                    "Periksa pemilih workspace Bisnis / Layanan / Outlet agar Anda mengubah outlet yang tepat, bukan outlet lain.",
                },
                {
                  title: "Pilih Tutup Pesanan pada Kontrol Pesanan Outlet",
                  description:
                    "Saklar berubah ke keadaan tertutup. Pelanggan baru tidak dapat mengirim pesanan lagi.",
                  badge: "owner / admin / manager",
                },
                {
                  title: "Pastikan pesanan yang sudah masuk tetap ditangani",
                  description:
                    "Penutupan menghentikan pesanan baru; permintaan yang sudah masuk tetap menjadi tanggungan tim di tab Pesanan dan Dapur.",
                },
                {
                  title: "Pilih Buka Pesanan saat siap menerima lagi",
                  description:
                    "Saklar kembali ke Outlet menerima pesanan, dan QR menu dapat dipakai pelanggan seperti biasa.",
                  badge: "Buka Pesanan",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Beri tahu tim sebelum menutup pesanan",
              body: "Penutupan pesanan bersifat langsung dan terlihat pelanggan. Sampaikan ke kasir dan dapur lebih dulu agar tidak terkejut oleh berhenti-nya pesanan baru — terutama saat jam makan siang penuh dan antrean dapur panjang.",
            },
          ],
        },
        {
          id: "jam-buka-teks",
          heading: "Jam Buka Teks Bukan Saklar",
          blocks: [
            {
              type: "paragraph",
              text: "Profil outlet memiliki teks jam operasional, misalnya 07:00 - 22:00 WIB. Teks ini hanya membantu pelanggan membaca jam layanan — sistem tidak pernah membuka atau menutup pesanan berdasarkan teks tersebut.",
            },
            {
              type: "comparison",
              leftTitle: "Teks jam operasional (open_hours_text)",
              rightTitle: "Saklar Tutup / Buka Pesanan",
              rows: [
                {
                  topic: "Fungsi",
                  left: "Informasi tampilan untuk pelanggan",
                  right: "Pengaman pesanan yang sesungguhnya",
                },
                {
                  topic: "Saat diubah",
                  left: "Hanya teks yang tampil berubah",
                  right: "Pesanan baru langsung diterima atau ditolak (ORDERING_PAUSED)",
                },
                {
                  topic: "Siapa yang mengubah",
                  left: "Diatur lewat profil outlet oleh dukungan onboarding",
                  right: "Owner, admin, manager dari Portal",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Jangan andalkan jam teks untuk menghentikan pesanan",
              body: "Jika dapur kewalahan pukul 20:00 — sebelum jam teks berakhir — gunakan Tutup Pesanan. Sebaliknya, mengubah teks jam lebih awal tidak akan menghentikan pesanan yang sudah masuk ke sistem.",
            },
          ],
        },
        {
          id: "checklist-harian",
          heading: "Checklist Kendali Harian",
          blocks: [
            {
              type: "checklist",
              title: "Rutinitas owner & manager",
              items: [
                {
                  label: "Saklar pesanan sesuai kondisi outlet",
                  detail: "Buka Pesanan saat siap, Tutup Pesanan begitu antrean dapur atau stok tidak lagi aman.",
                },
                {
                  label: "Outlet yang dipilih sudah benar",
                  detail: "Selalu verifikasi workspace Bisnis / Layanan / Outlet sebelum mengubah saklar.",
                },
                {
                  label: "Teks jam operasional masih akurat",
                  detail: "Perbarui lewat dukungan onboarding bila jam layanan berubah — sebagai informasi, bukan saklar.",
                },
              ],
            },
          ],
        },
      ],
    },
    "menu-media-stock": {
      slug: "menu-media-stock",
      track: "owner-manager",
      locale: "id",
      title: "Menu, Foto Produk & Stok",
      summary:
        "Menyusun menu, mengunggah foto produk, dan mengelola stok agar katalog publik dan POS selalu sinkron.",
      readingTimeMinutes: 8,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-menu",
      sections: [
        {
          id: "menu-produksi",
          heading: "Menu di Portal Produksi",
          eyebrow: "Untuk Owner & Manager",
          blocks: [
            {
              type: "paragraph",
              text: "Di Portal produksi, tab Menu adalah permukaan ketersediaan harian. Owner, admin, dan manager menandai menu yang habis dan membukanya kembali — perubahan ini langsung terbaca pelanggan di QR menu.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-menu",
              title: "Tab Menu di Portal produksi",
              caption:
                "Aksi produksi adalah Tandai habis dan Buka penjualan untuk owner/admin/manager. Pembuatan katalog ada di Demo/Starter — lihat callout demo di bawah.",
            },
            {
              type: "steps",
              title: "Tandai habis lalu buka penjualan lagi",
              steps: [
                {
                  title: "Buka tab Menu di Portal",
                  description:
                    "Pastikan Anda berada di outlet yang benar melalui pemilih Bisnis / Layanan / Outlet.",
                },
                {
                  title: "Pilih Tandai habis pada menu yang stoknya habis",
                  description:
                    "Menu berhenti tersedia untuk pesanan baru. Pelanggan tidak lagi dapat memesan item tersebut.",
                  badge: "owner / admin / manager",
                },
                {
                  title: "Pilih Buka penjualan saat stok tersedia lagi",
                  description:
                    "Menu kembali muncul sebagai dapat dipesan di QR menu dan operasional kasir.",
                  badge: "Buka penjualan",
                },
              ],
            },
          ],
        },
        {
          id: "foto-r2",
          heading: "Foto Produk Lewat R2 Privat",
          blocks: [
            {
              type: "paragraph",
              text: "Foto produk disimpan di bucket R2 privat milik outlet itu sendiri dan disajikan lewat URL bertanda tangan. Karena itu foto tidak pernah menjadi tautan publik bebas.",
            },
            {
              type: "visual",
              visualId: "media-upload-flow",
              title: "Alur unggah foto produk",
              caption:
                "Unggahan masuk lewat POST /api/v1/media (maks. 5 MB; JPEG/PNG/WebP), disimpan privat per outlet, lalu dibaca lewat signed URL.",
            },
            {
              type: "table",
              caption: "Aturan unggah foto produk",
              headers: ["Aturan", "Batas", "Alasan"],
              rows: [
                ["Endpoint", "POST /api/v1/media", "Satu jalur unggah resmi lewat API"],
                ["Ukuran berkas", "Maksimal 5 MB", "Menjaga unggahan tetap ringan dan cepat"],
                ["Format", "JPEG, PNG, atau WebP", "Format gambar yang didukung katalog"],
                ["Penyimpanan", "Bucket R2 privat per outlet", "Foto outlet lain tidak tercampur atau terbuka"],
                ["Penyajian", "Signed URL (CAFE_MEDIA_SECRET)", "Akses terkendali, bukan link publik permanen"],
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Unggah foto yang sudah jelas dan cukup terang",
              body: "Foto menu yang terang dan dekat membuat pelanggan lebih mudah memilih. Karena foto disimpan privat dan disajikan lewat signed URL, jangan menempelkan tautan foto dari dalam aplikasi ke media sosial sebagai tautan permanen.",
            },
          ],
        },
        {
          id: "demo-starter",
          heading: "Fitur Demo/Starter — Jangan Tertukar",
          blocks: [
            {
              type: "paragraph",
              text: "Permukaan Demo/Starter di cafe.tampiloka.site dan /staff/<tenant>/<outlet> sengaja lebih lengkap untuk latihan dan penyiapan katalog. Fitur-fiturnya belum menjadi bagian Portal produksi harian Anda.",
            },
            {
              type: "callout",
              tone: "demo",
              title: "Pembuatan katalog hanya ada di Demo/Starter",
              body: "Menu baru, import CSV, dan unggah foto katalog tersedia di permukaan Demo/Starter (cafe.tampiloka.site dan /staff/<tenant>/<outlet>). Di Portal produksi, tab Menu berfokus pada Tandai habis / Buka penjualan oleh owner, admin, dan manager.",
              items: [
                "Menu baru — hanya permukaan Demo/Starter.",
                "Import CSV — hanya permukaan Demo/Starter.",
                "Unggah foto katalog — lewat alur media Demo/Starter.",
              ],
            },
            {
              type: "callout",
              tone: "demo",
              title: "Pengaturan kebijakan Demo/Starter",
              body: "Pengaturan PREPAY versus PAY_LATER dan preset pajak PB1 10%, PPN 11%, serta Layanan 5% adalah kemampuan Demo/Starter. Jangan menganggap preset ini otomatis tersedia atau aktif di Portal produksi outlet Anda.",
              items: [
                "PREPAY vs PAY_LATER — pengaturan Demo/Starter.",
                "Preset pajak: PB1 10%, PPN 11%, Layanan 5% — Demo/Starter.",
                "Katalog publik dan POS produksi tetap sinkron lewat ketersediaan menu.",
              ],
            },
          ],
        },
        {
          id: "sinkron-katalog-pos",
          heading: "Menjaga Katalog dan POS Sinkron",
          blocks: [
            {
              type: "paragraph",
              text: "Apa yang ditandai habis di Portal langsung berhenti dapat dipesan pelanggan. Kebiasaan sederhana ini mencegah pesanan untuk item yang sudah tidak tersedia.",
            },
            {
              type: "comparison",
              leftTitle: "Portal produksi — app.tampiloka.site",
              rightTitle: "Demo / Starter — cafe.tampiloka.site",
              leftBadge: "Produksi",
              rightBadge: "Demo",
              rows: [
                {
                  topic: "Tab Menu",
                  left: "Tandai habis / Buka penjualan (owner/admin/manager)",
                  right: "Menu baru, import CSV, unggah foto katalog",
                },
                {
                  topic: "Foto produk",
                  left: "Ditampilkan dari bucket R2 privat lewat signed URL",
                  right: "Latihan unggah lewat alur media Demo/Starter",
                },
                {
                  topic: "Kebijakan & pajak",
                  left: "Mengikuti konfigurasi outlet yang berlaku",
                  right: "PREPAY/PAY_LATER; preset PB1 10%, PPN 11%, Layanan 5%",
                },
              ],
            },
            {
              type: "checklist",
              title: "Rutinitas menu yang sehat",
              items: [
                {
                  label: "Menu habis langsung ditandai",
                  detail: "Gunakan Tandai habis segera setelah stok item benar-benar habis.",
                },
                {
                  label: "Menu dibuka lagi saat stok kembali",
                  detail: "Gunakan Buka penjualan agar pelanggan tidak kehilangan item favorit tanpa alasan.",
                },
                {
                  label: "Foto tetap relevan",
                  detail: "Foto berasal dari bucket privat outlet dan hanya disajikan lewat signed URL.",
                },
              ],
            },
          ],
        },
      ],
    },
    "team-roles": {
      slug: "team-roles",
      track: "owner-manager",
      locale: "id",
      title: "Tim, Peran & Matriks Akses",
      summary:
        "Mengundang anggota tim dan memahami matriks akses: siapa yang boleh melihat dan melakukan apa di setiap peran.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-07",
      leadVisual: "interactive-role-matrix",
      sections: [
        {
          id: "hierarki-peran",
          heading: "Hierarki Peran",
          eyebrow: "Untuk Owner & Manager",
          blocks: [
            {
              type: "paragraph",
              text: "Setiap akun memiliki satu peran dengan tingkat kepercayaan yang jelas. Semakin tinggi peran, semakin luas kendali atas outlet — dan semakin besar pula dampak kesalahan atau penyalahgunaannya.",
            },
            {
              type: "visual",
              visualId: "interactive-role-matrix",
              title: "Matriks peran dan akses",
              caption:
                "Owner > admin > manager > kasir = dapur > staf > pembaca. Gunakan matriks ini saat meminta undangan baru lewat dukungan onboarding.",
            },
            {
              type: "table",
              caption: "Peran dari tertinggi ke terendah",
              headers: ["Peran", "Label", "Cakupan khas"],
              rows: [
                ["owner", "Pemilik", "Kendali penuh outlet, termasuk laporan dan saklar pesanan"],
                ["admin", "Admin", "Kendali operasional luas di bawah owner"],
                ["manager", "Manajer", "Operasional harian: saklar pesanan, menu, dan pengawasan shift"],
                ["cashier", "Kasir", "Transaksi kasir, pembayaran, dan tutup shift"],
                ["kitchen", "Dapur", "Antrian dan penyelesaian unit dapur"],
                ["staff", "Staf", "Dukungan operasional seperti presensi dan bantuan meja"],
                ["viewer", "Pembaca", "Akses lihat-saja tanpa aksi perubahan"],
              ],
            },
          ],
        },
        {
          id: "siapa-boleh-apa",
          heading: "Siapa Boleh Melakukan Apa",
          blocks: [
            {
              type: "paragraph",
              text: "Matriks di bawah merangkum pemisahan tugas yang paling sering disalahpahami. Prinsipnya sederhana: kendali outlet untuk owner/admin/manager, pekerjaan shift untuk kasir dan dapur.",
            },
            {
              type: "table",
              caption: "Matriks akses ringkas",
              headers: ["Kemampuan", "owner / admin / manager", "cashier / kitchen", "staff / viewer"],
              rows: [
                ["Tutup Pesanan / Buka Pesanan", "Ya", "Tidak", "Tidak"],
                ["Tandai habis / Buka penjualan", "Ya", "Tidak", "Tidak"],
                ["Transaksi & pembayaran kasir", "Ya (pengawasan)", "Kasir: ya", "Tidak"],
                ["Antrian unit dapur", "Ya (pengawasan)", "Dapur: ya", "Tidak"],
                ["Presensi staf & bantuan meja", "Ya", "Ya (memakai)", "Staf: ya; Pembaca: lihat"],
                ["Membaca Rekap Shift", "Ya", "Terbatas pada kebutuhan shift", "Pembaca: lihat bila diizinkan"],
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Peran kasir dan dapur setara, bukan bertingkat",
              body: "Posisi cashier (Kasir) dan kitchen (Dapur) berada pada tingkat yang sama dalam hierarki — keduanya staf operasional senior, hanya berbeda permukaan kerja. Kenaikan ke manager atau admin adalah penetapan baru lewat undangan, bukan tombol naik peran di Portal.",
            },
          ],
        },
        {
          id: "menambah-anggota",
          heading: "Menambah Anggota Tim",
          blocks: [
            {
              type: "paragraph",
              text: "Portal saat ini tidak menyediakan formulir buat staf. Penambahan anggota dan penetapan peran dibuat lewat Identity / dukungan onboarding Tampiloka, lalu anggota tersebut memverifikasi email dan masuk pertama kali.",
            },
            {
              type: "steps",
              title: "Minta undangan anggota baru",
              steps: [
                {
                  title: "Siapkan nama, email, dan peran yang diinginkan",
                  description:
                    "Tentukan satu peran dari hierarki: owner, admin, manager, cashier, kitchen, staff, atau viewer.",
                },
                {
                  title: "Hubungi dukungan onboarding Tampiloka",
                  description:
                    "Dukungan membuat undangan lewat Identity dengan peran tersebut untuk outlet Anda.",
                  badge: "Identity / onboarding",
                },
                {
                  title: "Anggota memverifikasi email",
                  description:
                    "Anggota membuka email undangan, memverifikasi di auth.tampiloka.site, lalu masuk pertama kali.",
                },
                {
                  title: "Verifikasi tab dan aksi setelah masuk",
                  description:
                    "Pastikan peran tampil benar: misalnya hanya owner/admin/manager yang melihat aksi Tutup Pesanan dan Tandai habis.",
                },
              ],
            },
            {
              type: "visual",
              visualId: "role-picker-cards",
              title: "Pilih peran yang paling sempit namun cukup",
              caption:
                "Berikan kasir peran Kasir dan dapur peran Dapur. Peran yang lebih tinggi cukup diberikan bila pekerjaan hariannya memang menuntutnya.",
            },
          ],
        },
        {
          id: "prinsip-hak-minimum",
          heading: "Prinsip Hak Minimum",
          blocks: [
            {
              type: "checklist",
              title: "Sebelum meminta peran baru",
              items: [
                {
                  label: "Apakah pekerjaan ini benar-benar butuh kendali outlet?",
                  detail: "Tutup Pesanan dan Tandai habis hanya untuk owner, admin, dan manager.",
                },
                {
                  label: "Apakah peran kasir/dapur sudah cukup?",
                  detail: "Cashier dan kitchen setara — pilih sesuai permukaan kerja harian orang tersebut.",
                },
                {
                  label: "Apakah Pembaca cukup?",
                  detail: "Untuk pemantau laporan tanpa aksi perubahan, viewer adalah pilihan paling aman.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Tinjau peran saat tanggung jawab berubah",
              body: "Peran mengikuti tanggung jawab. Bila kasir dipromosikan menjadi manager, peran barunya ditetapkan lewat undangan baru oleh dukungan onboarding — bukan diubah sendiri dari Portal yang saat ini baca-saja.",
            },
          ],
        },
      ],
    },
    "shift-reports": {
      slug: "shift-reports",
      track: "owner-manager",
      locale: "id",
      title: "Laporan & Rekap Shift",
      summary:
        "Membaca rekap shift dan laporan harian: penjualan, pembayaran, pembatalan, dan selisih kas dari perspektif owner.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-rekap",
      sections: [
        {
          id: "rekap-shift",
          heading: "Rekap Shift / Ringkasan Harian",
          eyebrow: "Untuk Owner & Manager",
          blocks: [
            {
              type: "paragraph",
              text: "Di akhir shift, Portal merangkum hari Anda dalam Rekap Shift / Ringkasan Harian. Owner dan manager membacanya untuk menjawab satu pertanyaan: berapa uang yang benar-benar masuk, dan apa yang masih menggantung?",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-rekap",
              title: "Anatomi layar rekap shift",
              caption:
                "Tagihan lunas, total pendapatan diterima, tunai, non-tunai, tagihan terbuka, dan unit dapur aktif — enam angka yang dibaca owner setiap penutupan.",
            },
            {
              type: "table",
              caption: "Enam angka utama Rekap Shift",
              headers: ["Metrik", "Artinya", "Cara membaca cepat"],
              rows: [
                ["Tagihan lunas", "Jumlah tagihan yang sudah dibayar lunas", "Bandingkan dengan tagihan terbuka agar tidak ada yang tertukar"],
                ["Total pendapatan diterima", "Uang yang benar-benar diterima pada shift ini", "Angka utama owner untuk hari tersebut"],
                ["Tunai", "Bagian pendapatan diterima secara tunai", "Cocokkan dengan kas fisik saat tutup shift"],
                ["Non-tunai", "Bagian pendapatan diterima non-tunai", "Pelengkap tunai menuju total pendapatan diterima"],
                ["Tagihan terbuka", "Tagihan yang belum dibayar", "Belum menjadi pendapatan — kejar atau selesaikan besok"],
                ["Unit dapur aktif", "Unit dapur yang masih dikerjakan", "Indikator antrean yang belum selesai"],
              ],
            },
          ],
        },
        {
          id: "cara-membaca",
          heading: "Cara Membaca Rekap dalam 2 Menit",
          blocks: [
            {
              type: "paragraph",
              text: "Rekap yang baik dibaca dari uang yang sudah masuk, bukan dari semua tagihan yang pernah dibuat. Urutan berikut membantu Anda tidak tertipu angka setengah jadi.",
            },
            {
              type: "steps",
              title: "Tiga langkah membaca rekap",
              steps: [
                {
                  title: "Mulai dari Total pendapatan diterima",
                  description:
                    "Inilah uang shift ini. Pisahkan dalam hati menjadi Tunai dan Non-tunai untuk dicocokkan dengan kas.",
                },
                {
                  title: "Periksa Tagihan terbuka",
                  description:
                    "Tagihan terbuka adalah pekerjaan yang belum selesai, bukan pendapatan. Catat nilainya untuk tindak lanjut berikutnya.",
                  badge: "Belum diterima",
                },
                {
                  title: "Lihat Unit dapur aktif",
                  description:
                    "Bila masih ada unit aktif saat kasir menutup, dapur belum benar-benar selesai — serahkan dengan jelas ke shift berikutnya.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Tunai + Non-tunai menjelaskan Total pendapatan diterima",
              body: "Dua komponen pembayaran itu adalah lensa tercepat untuk memeriksa kewajaran rekap. Jika tunai fisik dan angka Tunai berbeda, selidiki selisihnya sebelum menganggap hari selesai — panduan rekonsiliasi lengkap ada di track Kasir & Dapur.",
            },
          ],
        },
        {
          id: "pertanyaan-owner",
          heading: "Pertanyaan yang Dijawab Rekap",
          blocks: [
            {
              type: "checklist",
              title: "Checklist owner & manager di akhir hari",
              items: [
                {
                  label: "Apakah Total pendapatan diterima masuk akal?",
                  detail: "Bandingkan dengan Tagihan lunas — pendapatan adalah uang yang diterima, bukan janji tagihan.",
                },
                {
                  label: "Apakah Tunai cocok dengan kas fisik?",
                  detail: "Selisih tunai adalah hal pertama yang harus dijelaskan sebelum shift dianggap tutup.",
                },
                {
                  label: "Tagihan terbuka apa yang masih menggantung?",
                  detail: "Daftar tindak lanjut besok; jangan dihitung sebagai pendapatan hari ini.",
                },
                {
                  label: "Apakah Unit dapur aktif sudah diserahkan?",
                  detail: "Antrean yang menggantung harus jelas pemilik shift berikutnya.",
                },
              ],
            },
            {
              type: "comparison",
              leftTitle: "Sudah menjadi pendapatan",
              rightTitle: "Belum menjadi pendapatan",
              rows: [
                {
                  topic: "Bukti di rekap",
                  left: "Tagihan lunas; Tunai dan Non-tunai terhitung di Total pendapatan diterima",
                  right: "Tagihan terbuka masih menunggu pembayaran",
                },
                {
                  topic: "Tindakan owner",
                  left: "Cocokkan Tunai dengan kas fisik",
                  right: "Tindaklanjuti sebagai pekerjaan yang belum selesai",
                },
                {
                  topic: "Unit dapur aktif",
                  left: "— (bukan angka uang, melainkan beban antrean)",
                  right: "Pastikan serah terima ke shift berikutnya jelas",
                },
              ],
            },
          ],
        },
      ],
    },
  },
  en: {
    "account-activation": {
      slug: "account-activation",
      track: "owner-manager",
      locale: "en",
      title: "Account Activation & Invitations",
      summary:
        "How owner and team-member accounts are activated through invitations, and what invite recipients do on first sign-in.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-07",
      leadVisual: "system-architecture",
      sections: [
        {
          id: "how-invitations-work",
          heading: "How Account Invitations Work",
          eyebrow: "For Owners & Managers",
          blocks: [
            {
              type: "paragraph",
              text: "Accounts are created by invitation, not by an in-Portal signup form. Tampiloka onboarding support creates the invitation with a role, then you (or a team member) verify your email and sign in for the first time.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "Identity as the activation front door",
              caption:
                "Invitations, email verification, and password reset live at auth.tampiloka.site; the Portal simply uses the result to show your workspace.",
            },
            {
              type: "steps",
              title: "From invitation to first Portal sign-in",
              steps: [
                {
                  title: "Receive the invitation email",
                  description:
                    "The invitation email states the role assigned to you at this outlet. Keep it — its verification link is only for first activation.",
                },
                {
                  title: "Verify your email in Identity",
                  description:
                    "Click the verification link. Your account becomes active and you are guided to set up sign-in at auth.tampiloka.site.",
                  badge: "auth.tampiloka.site",
                },
                {
                  title: "Sign in through the Portal",
                  description:
                    "Open app.tampiloka.site (or the Android APK / desktop app) and sign in with the same account.",
                },
                {
                  title: "Pick your workspace",
                  description:
                    "The Portal shows the read-only Bisnis / Layanan / Outlet selector. Choose your outlet to start working.",
                  badge: "Bisnis / Layanan / Outlet",
                },
              ],
            },
          ],
        },
        {
          id: "portal-limits",
          heading: "Portal Limits You Should Know",
          blocks: [
            {
              type: "paragraph",
              text: "For now the Portal is a read-only workspace selector with no self-serve create-staff form. Do not look for a create or invite staff button inside the Portal — that flow simply is not there yet.",
            },
            {
              type: "visual",
              visualId: "role-picker-cards",
              title: "Roles are set when the invitation is created",
              caption:
                "Owner, Manager, Cashier, and Kitchen receive their role from the moment onboarding support creates the invitation — the Portal only displays that role at sign-in.",
            },
            {
              type: "callout",
              tone: "warning",
              title: "No Create Staff button in the production Portal yet",
              body: "Staff invitations and role assignments are created via Identity / Tampiloka onboarding support, not from inside the Portal. To add a team member, contact onboarding support with the name, email, and desired role.",
              items: [
                "The Portal currently only selects a workspace: Bisnis / Layanan / Outlet.",
                "Roles cannot be created or changed from inside the Portal.",
                "Newly invited staff must still verify their email before signing in.",
              ],
            },
          ],
        },
        {
          id: "after-sign-in",
          heading: "After Your First Sign-In",
          blocks: [
            {
              type: "paragraph",
              text: "After verification, one account works across web, the Android APK, and desktop. You never create a separate account for each app.",
            },
            {
              type: "checklist",
              title: "First sign-in checks",
              items: [
                {
                  label: "Your outlet workspace appears",
                  detail: "The Bisnis / Layanan / Outlet selector shows the outlet that belongs to you.",
                },
                {
                  label: "Your role is correct",
                  detail: "Available tabs and actions such as Tutup Pesanan or Tandai habis follow your invitation role.",
                },
                {
                  label: "You can sign in on other devices",
                  detail: "The same account works on web, the Android APK, and the Windows desktop app.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Forgot your password? Always via Identity",
              body: "Use /forgot-password then /reset-password at auth.tampiloka.site. The /auth/sign-in page on tampiloka.site is the public entry that routes to Identity — it is not where passwords are reset.",
            },
          ],
        },
      ],
    },
    "outlet-controls": {
      slug: "outlet-controls",
      track: "owner-manager",
      locale: "en",
      title: "Outlet Controls, Ordering Toggle & Policies",
      summary:
        "Manage the outlet profile, turn online ordering on or off, and set the operational policies the POS reads.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-owner",
      sections: [
        {
          id: "ordering-control",
          heading: "Outlet Ordering Control",
          eyebrow: "For Owners & Managers",
          blocks: [
            {
              type: "paragraph",
              text: "Kontrol Pesanan Outlet is the master switch for your outlet's online ordering. When it is open, customers can order from the QR menu; when closed, the system rejects new orders.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-owner",
              title: "The production Portal this control lives in",
              caption:
                "The Kasir through Staf tabs at app.tampiloka.site. Outlet-control actions such as Tutup Pesanan are available only to owner, admin, and manager.",
            },
            {
              type: "table",
              caption: "Ordering-switch states and their effects",
              headers: ["State", "What customers see", "What happens in the system"],
              rows: [
                [
                  "Outlet menerima pesanan (accepting orders)",
                  "The QR menu can be used to order as usual",
                  "New orders are accepted and enter the team's queue",
                ],
                [
                  "Tutup Pesanan (close ordering)",
                  "New orders cannot be submitted",
                  "The backend rejects with ORDERING_PAUSED",
                ],
                [
                  "Buka Pesanan (reopen ordering)",
                  "Orders can be submitted again",
                  "The switch accepts customer orders once more",
                ],
              ],
            },
          ],
        },
        {
          id: "closing-and-reopening",
          heading: "Closing and Reopening Ordering",
          blocks: [
            {
              type: "paragraph",
              text: "Only owner, admin, and manager can change this switch. Cashier, kitchen, staff, and viewer see its state but cannot change it.",
            },
            {
              type: "steps",
              title: "Close ordering when the outlet cannot take more",
              steps: [
                {
                  title: "Open the Portal and confirm the right outlet",
                  description:
                    "Check the Bisnis / Layanan / Outlet workspace selector so you change the correct outlet, not another one.",
                },
                {
                  title: "Choose Tutup Pesanan in Kontrol Pesanan Outlet",
                  description:
                    "The switch flips closed. New customers can no longer submit orders.",
                  badge: "owner / admin / manager",
                },
                {
                  title: "Make sure already-received orders are still handled",
                  description:
                    "Closing stops new orders; requests already received remain the team's responsibility in the Pesanan and Dapur tabs.",
                },
                {
                  title: "Choose Buka Pesanan when ready to accept again",
                  description:
                    "The switch returns to Outlet menerima pesanan, and customers can use the QR menu as usual.",
                  badge: "Buka Pesanan",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Tell the team before closing ordering",
              body: "Closing ordering takes effect immediately and is visible to customers. Brief the cashier and kitchen first so the sudden stop in new orders does not surprise them — especially at a packed lunch rush with a long kitchen queue.",
            },
          ],
        },
        {
          id: "opening-hours-text",
          heading: "Opening-Hours Text Is Not a Switch",
          blocks: [
            {
              type: "paragraph",
              text: "The outlet profile carries operating-hours text, for example 07:00 - 22:00 WIB. That text only helps customers read your service hours — the system never opens or closes ordering based on it.",
            },
            {
              type: "comparison",
              leftTitle: "Operating-hours text (open_hours_text)",
              rightTitle: "Close / Reopen ordering switch",
              rows: [
                {
                  topic: "Function",
                  left: "Display information for customers",
                  right: "The real ordering gate",
                },
                {
                  topic: "When changed",
                  left: "Only the displayed text changes",
                  right: "New orders are accepted or rejected at once (ORDERING_PAUSED)",
                },
                {
                  topic: "Who changes it",
                  left: "Set via the outlet profile by onboarding support",
                  right: "Owner, admin, manager from the Portal",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Do not rely on hours text to stop orders",
              body: "If the kitchen is overwhelmed at 20:00 — before hours text ends — use Tutup Pesanan. Conversely, editing the hours text earlier will not stop orders already entering the system.",
            },
          ],
        },
        {
          id: "daily-checklist",
          heading: "Daily Controls Checklist",
          blocks: [
            {
              type: "checklist",
              title: "Owner & manager routine",
              items: [
                {
                  label: "Ordering switch matches outlet capacity",
                  detail: "Buka Pesanan when ready; Tutup Pesanan as soon as the kitchen queue or stock is no longer safe.",
                },
                {
                  label: "The selected outlet is the right one",
                  detail: "Always verify the Bisnis / Layanan / Outlet workspace before flipping the switch.",
                },
                {
                  label: "Hours text is still accurate",
                  detail: "Update via onboarding support if service hours change — as information, not a switch.",
                },
              ],
            },
          ],
        },
      ],
    },
    "menu-media-stock": {
      slug: "menu-media-stock",
      track: "owner-manager",
      locale: "en",
      title: "Menu, Product Photos & Stock",
      summary:
        "Build the menu, upload product photos, and manage stock so the public catalog and POS stay in sync.",
      readingTimeMinutes: 8,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-menu",
      sections: [
        {
          id: "production-menu",
          heading: "The Menu in the Production Portal",
          eyebrow: "For Owners & Managers",
          blocks: [
            {
              type: "paragraph",
              text: "In the production Portal, the Menu tab is your daily availability surface. Owner, admin, and manager mark items sold out and reopen them — customers see the change on the QR menu right away.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-menu",
              title: "The Menu tab in the production Portal",
              caption:
                "Production actions are Tandai habis and Buka penjualan for owner/admin/manager. Catalog creation lives in Demo/Starter — see the demo callouts below.",
            },
            {
              type: "steps",
              title: "Mark sold out, then reopen sales",
              steps: [
                {
                  title: "Open the Menu tab in the Portal",
                  description:
                    "Make sure you are in the right outlet via the Bisnis / Layanan / Outlet selector.",
                },
                {
                  title: "Choose Tandai habis on the item that ran out",
                  description:
                    "The item stops being available for new orders. Customers can no longer order it.",
                  badge: "owner / admin / manager",
                },
                {
                  title: "Choose Buka penjualan when stock is back",
                  description:
                    "The item becomes orderable again on the QR menu and in cashier operations.",
                  badge: "Buka penjualan",
                },
              ],
            },
          ],
        },
        {
          id: "private-r2-photos",
          heading: "Product Photos via Private R2",
          blocks: [
            {
              type: "paragraph",
              text: "Product photos are stored in the outlet's own private R2 bucket and served through signed URLs. Photos therefore never become freely public links.",
            },
            {
              type: "visual",
              visualId: "media-upload-flow",
              title: "Product-photo upload flow",
              caption:
                "Uploads enter via POST /api/v1/media (max 5 MB; JPEG/PNG/WebP), are stored privately per outlet, then read via signed URLs.",
            },
            {
              type: "table",
              caption: "Product-photo upload rules",
              headers: ["Rule", "Limit", "Why"],
              rows: [
                ["Endpoint", "POST /api/v1/media", "The single official upload path via the API"],
                ["File size", "Maximum 5 MB", "Keeps uploads light and fast"],
                ["Format", "JPEG, PNG, or WebP", "Image formats the catalog supports"],
                ["Storage", "Private R2 bucket per outlet", "Other outlets' photos never mix or leak"],
                ["Serving", "Signed URLs (CAFE_MEDIA_SECRET)", "Controlled access, not permanent public links"],
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Upload clear, well-lit photos",
              body: "Bright, close-up menu photos help customers choose faster. Because photos are stored privately and served via signed URLs, do not paste an in-app photo link onto social media as a permanent link.",
            },
          ],
        },
        {
          id: "demo-starter-features",
          heading: "Demo/Starter Features — Do Not Confuse Them",
          blocks: [
            {
              type: "paragraph",
              text: "The Demo/Starter surface at cafe.tampiloka.site and /staff/<tenant>/<outlet> is deliberately fuller for practice and catalog setup. Its features are not part of your daily production Portal.",
            },
            {
              type: "callout",
              tone: "demo",
              title: "Catalog creation exists only in Demo/Starter",
              body: "Menu baru (new menu), CSV import, and catalog photo upload are available on the Demo/Starter surface (cafe.tampiloka.site and /staff/<tenant>/<outlet>). In the production Portal, the Menu tab focuses on Tandai habis / Buka penjualan by owner, admin, and manager.",
              items: [
                "Menu baru (new menu) — Demo/Starter surface only.",
                "CSV import — Demo/Starter surface only.",
                "Catalog photo upload — via the Demo/Starter media flow.",
              ],
            },
            {
              tone: "demo",
              type: "callout",
              title: "Demo/Starter policy settings",
              body: "The PREPAY versus PAY_LATER setting and the tax presets PB1 10%, PPN 11%, and Service 5% are Demo/Starter capabilities. Do not assume these presets are automatically available or active in your outlet's production Portal.",
              items: [
                "PREPAY vs PAY_LATER — a Demo/Starter setting.",
                "Tax presets: PB1 10%, PPN 11%, Service 5% — Demo/Starter.",
                "The public catalog and production POS stay in sync through menu availability.",
              ],
            },
          ],
        },
        {
          id: "catalog-pos-sync",
          heading: "Keeping Catalog and POS in Sync",
          blocks: [
            {
              type: "paragraph",
              text: "Whatever you mark sold out in the Portal immediately stops being orderable by customers. That simple habit prevents orders for items you no longer have.",
            },
            {
              type: "comparison",
              leftTitle: "Production Portal — app.tampiloka.site",
              rightTitle: "Demo / Starter — cafe.tampiloka.site",
              leftBadge: "Production",
              rightBadge: "Demo",
              rows: [
                {
                  topic: "Menu tab",
                  left: "Tandai habis / Buka penjualan (owner/admin/manager)",
                  right: "Menu baru, CSV import, catalog photo upload",
                },
                {
                  topic: "Product photos",
                  left: "Served from the outlet's private R2 bucket via signed URLs",
                  right: "Upload practice via the Demo/Starter media flow",
                },
                {
                  topic: "Policies & taxes",
                  left: "Follow the outlet configuration in effect",
                  right: "PREPAY/PAY_LATER; presets PB1 10%, PPN 11%, Service 5%",
                },
              ],
            },
            {
              type: "checklist",
              title: "A healthy menu routine",
              items: [
                {
                  label: "Sold-out items are marked at once",
                  detail: "Use Tandai habis as soon as an item's stock is truly gone.",
                },
                {
                  label: "Items reopen when stock returns",
                  detail: "Use Buka penjualan so customers do not lose a favorite item without reason.",
                },
                {
                  label: "Photos stay relevant",
                  detail: "Photos come from the outlet's private bucket and are served only via signed URLs.",
                },
              ],
            },
          ],
        },
      ],
    },
    "team-roles": {
      slug: "team-roles",
      track: "owner-manager",
      locale: "en",
      title: "Team, Roles & Access Matrix",
      summary:
        "Invite team members and understand the access matrix: who may view and do what in each role.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-07",
      leadVisual: "interactive-role-matrix",
      sections: [
        {
          id: "role-hierarchy",
          heading: "The Role Hierarchy",
          eyebrow: "For Owners & Managers",
          blocks: [
            {
              type: "paragraph",
              text: "Every account carries one role with a clear level of trust. The higher the role, the wider its control over the outlet — and the larger the impact of a mistake or misuse.",
            },
            {
              type: "visual",
              visualId: "interactive-role-matrix",
              title: "Role & access matrix",
              caption:
                "Owner > admin > manager > cashier = kitchen > staff > viewer. Use this matrix when requesting a new invitation via onboarding support.",
            },
            {
              type: "table",
              caption: "Roles from highest to lowest",
              headers: ["Role", "Label", "Typical scope"],
              rows: [
                ["owner", "Pemilik (Owner)", "Full outlet control, including reports and the ordering switch"],
                ["admin", "Admin", "Broad operational control under the owner"],
                ["manager", "Manajer (Manager)", "Daily operations: ordering switch, menu, and shift oversight"],
                ["cashier", "Kasir (Cashier)", "Register transactions, payments, and shift close"],
                ["kitchen", "Dapur (Kitchen)", "Kitchen queue and unit completion"],
                ["staff", "Staf (Staff)", "Operational support such as attendance and table help"],
                ["viewer", "Pembaca (Viewer)", "View-only access with no changing actions"],
              ],
            },
          ],
        },
        {
          id: "who-can-do-what",
          heading: "Who May Do What",
          blocks: [
            {
              type: "paragraph",
              text: "The matrix below summarizes the separation of duties that is most often misunderstood. The principle is simple: outlet controls belong to owner/admin/manager; shift work belongs to cashier and kitchen.",
            },
            {
              type: "table",
              caption: "Access matrix at a glance",
              headers: ["Capability", "owner / admin / manager", "cashier / kitchen", "staff / viewer"],
              rows: [
                ["Tutup Pesanan / Buka Pesanan", "Yes", "No", "No"],
                ["Tandai habis / Buka penjualan", "Yes", "No", "No"],
                ["Cashier transactions & payments", "Yes (oversight)", "Cashier: yes", "No"],
                ["Kitchen unit queue", "Yes (oversight)", "Kitchen: yes", "No"],
                ["Staff attendance & table help", "Yes", "Yes (uses it)", "Staff: yes; Viewer: view"],
                ["Reading Rekap Shift", "Yes", "Limited to shift needs", "Viewer: view if permitted"],
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Cashier and kitchen are peers, not ranks",
              body: "The cashier (Kasir) and kitchen (Dapur) roles sit at the same level in the hierarchy — both senior operational staff, only with different work surfaces. Promotion to manager or admin is a new assignment via invitation, not a promote button in the Portal.",
            },
          ],
        },
        {
          id: "adding-members",
          heading: "Adding Team Members",
          blocks: [
            {
              type: "paragraph",
              text: "The Portal currently offers no create-staff form. Adding members and assigning roles are created via Identity / Tampiloka onboarding support, after which the member verifies their email and signs in for the first time.",
            },
            {
              type: "steps",
              title: "Request an invitation for a new member",
              steps: [
                {
                  title: "Prepare name, email, and desired role",
                  description:
                    "Pick one role from the hierarchy: owner, admin, manager, cashier, kitchen, staff, or viewer.",
                },
                {
                  title: "Contact Tampiloka onboarding support",
                  description:
                    "Support creates the invitation via Identity with that role for your outlet.",
                  badge: "Identity / onboarding",
                },
                {
                  title: "The member verifies their email",
                  description:
                    "The member opens the invitation email, verifies at auth.tampiloka.site, then signs in for the first time.",
                },
                {
                  title: "Verify tabs and actions after sign-in",
                  description:
                    "Confirm the role shows correctly: for example, only owner/admin/manager see the Tutup Pesanan and Tandai habis actions.",
                },
              ],
            },
            {
              type: "visual",
              visualId: "role-picker-cards",
              title: "Pick the narrowest role that still works",
              caption:
                "Give cashiers the Cashier role and kitchen crew the Kitchen role. Reserve higher roles for people whose daily work truly requires them.",
            },
          ],
        },
        {
          id: "least-privilege",
          heading: "The Least-Privilege Principle",
          blocks: [
            {
              type: "checklist",
              title: "Before requesting a new role",
              items: [
                {
                  label: "Does this job truly need outlet controls?",
                  detail: "Tutup Pesanan and Tandai habis are owner/admin/manager only.",
                },
                {
                  label: "Would a cashier/kitchen role suffice?",
                  detail: "Cashier and kitchen are peers — choose by the person's daily work surface.",
                },
                {
                  label: "Would Viewer be enough?",
                  detail: "For report watchers with no changing actions, viewer is the safest choice.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Review roles when responsibilities change",
              body: "Roles follow responsibility. If a cashier is promoted to manager, the new role is assigned via a fresh invitation from onboarding support — it is not changed from inside the currently read-only Portal.",
            },
          ],
        },
      ],
    },
    "shift-reports": {
      slug: "shift-reports",
      track: "owner-manager",
      locale: "en",
      title: "Shift Summaries & Daily Reports",
      summary:
        "Read shift summaries and daily reports: sales, payments, cancellations, and cash differences from the owner's view.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-07",
      leadVisual: "pos-anatomy-rekap",
      sections: [
        {
          id: "shift-summary",
          heading: "Rekap Shift / Daily Summary",
          eyebrow: "For Owners & Managers",
          blocks: [
            {
              type: "paragraph",
              text: "At shift end, the Portal condenses your day into Rekap Shift / Ringkasan Harian. Owners and managers read it to answer one question: how much money truly came in, and what is still outstanding?",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-rekap",
              title: "Anatomy of the shift-summary screen",
              caption:
                "Tagihan lunas (paid bills), total revenue received, cash, cashless, open bills, and active kitchen units — the six numbers an owner reads at every close.",
            },
            {
              type: "table",
              caption: "The six key Rekap Shift numbers",
              headers: ["Metric", "Meaning", "Fast read"],
              rows: [
                ["Tagihan lunas (paid bills)", "Count of bills already paid in full", "Compare with open bills so nothing is confused"],
                ["Total pendapatan diterima (total received)", "Money actually received this shift", "The owner's headline number for the day"],
                ["Tunai (cash)", "Share of received revenue paid in cash", "Reconcile with physical cash at shift close"],
                ["Non-tunai (cashless)", "Share of received revenue paid cashless", "The cash partner toward total received"],
                ["Tagihan terbuka (open bills)", "Bills not yet paid", "Not revenue yet — chase or finish tomorrow"],
                ["Unit dapur aktif (active kitchen units)", "Kitchen units still being worked", "A signal of unfinished queue"],
              ],
            },
          ],
        },
        {
          id: "how-to-read",
          heading: "Reading the Summary in 2 Minutes",
          blocks: [
            {
              type: "paragraph",
              text: "A good summary is read from money that has actually arrived, not from every bill ever created. This order keeps half-finished numbers from misleading you.",
            },
            {
              type: "steps",
              title: "Three steps to read the summary",
              steps: [
                {
                  title: "Start with Total pendapatan diterima",
                  description:
                    "That is this shift's money. Mentally split it into Tunai and Non-tunai to reconcile against cash.",
                },
                {
                  title: "Check Tagihan terbuka",
                  description:
                    "Open bills are unfinished work, not revenue. Note the amount for follow-up.",
                  badge: "Not yet received",
                },
                {
                  title: "Look at Unit dapur aktif",
                  description:
                    "If kitchen units are still active while the cashier closes, the kitchen is not truly done — hand it over clearly to the next shift.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Cash + cashless explains total received",
              body: "Those two payment components are the fastest lens for sanity-checking a summary. If physical cash and the Tunai figure disagree, investigate the difference before calling the day done — the full reconciliation guide lives in the Cashier & Kitchen track.",
            },
          ],
        },
        {
          id: "owner-questions",
          heading: "Questions the Summary Answers",
          blocks: [
            {
              type: "checklist",
              title: "End-of-day owner & manager checklist",
              items: [
                {
                  label: "Does Total pendapatan diterima make sense?",
                  detail: "Compare with Tagihan lunas — revenue is money received, not promised bills.",
                },
                {
                  label: "Does Tunai match physical cash?",
                  detail: "A cash difference is the first thing to explain before the shift counts as closed.",
                },
                {
                  label: "Which open bills are still outstanding?",
                  detail: "Tomorrow's follow-up list; never count them as today's revenue.",
                },
                {
                  label: "Has Unit dapur aktif been handed over?",
                  detail: "A hanging queue must have a clear next-shift owner.",
                },
              ],
            },
            {
              type: "comparison",
              leftTitle: "Already revenue",
              rightTitle: "Not revenue yet",
              rows: [
                {
                  topic: "Evidence in the summary",
                  left: "Tagihan lunas; Tunai and Non-tunai counted in Total pendapatan diterima",
                  right: "Tagihan terbuka still awaiting payment",
                },
                {
                  topic: "Owner action",
                  left: "Reconcile Tunai with physical cash",
                  right: "Follow up as unfinished work",
                },
                {
                  topic: "Unit dapur aktif",
                  left: "— (not a money figure, but queue load)",
                  right: "Make the handover to the next shift explicit",
                },
              ],
            },
          ],
        },
      ],
    },
  },
};
