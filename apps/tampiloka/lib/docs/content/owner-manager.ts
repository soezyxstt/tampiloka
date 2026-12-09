import type { DocsLocale, DocsPageContent } from "../types";

/**
 * Track 2: Owner & Manager (5 pages, `id` canonical + `en` mirror).
 * Slugs, track, visual ids, and section.id parity are aligned across locales.
 */
export const OWNER_MANAGER_PAGES: Record<DocsLocale, Record<string, DocsPageContent>> = {
  id: {
    "account-activation": {
      slug: "account-activation",
      track: "owner-manager",
      locale: "id",
      title: "Aktivasi Akun & Undangan",
      summary:
        "Langkah mengaktifkan Akun Tampiloka lewat undangan email atau Google, masuk ke Portal, dan memilih cabang Anda.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-08",
      leadVisual: "system-architecture",
      sections: [
        {
          id: "aktivasi-akun",
          heading: "Mengaktifkan Akun Tampiloka",
          blocks: [
            {
              type: "paragraph",
              text: "Untuk menjaga keamanan setiap cabang, Akun Tampiloka dibuat melalui undangan resmi yang sudah terhubung dengan outlet dan peran Anda. Begitu menerima email undangan, Anda cukup mengaktifkan akun lalu langsung bisa mulai mengelola outlet.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "Satu Akun Tampiloka untuk semua perangkat",
              caption:
                "Setelah akun aktif, Anda bisa masuk ke Portal Tampiloka di web, HP Android, maupun komputer kasir menggunakan akun yang sama.",
            },
            {
              type: "steps",
              title: "Langkah aktivasi sampai masuk Portal pertama kali",
              steps: [
                {
                  title: "Buka email undangan dari Tampiloka",
                  description:
                    "Cek kotak masuk (atau folder Spam/Promosi) pada email yang Anda daftarkan. Email ini berisi tautan aktivasi dan keterangan peran Anda di outlet.",
                },
                {
                  title: "Aktifkan akun lewat tautan email atau Google",
                  description:
                    "Klik tautan di dalam email untuk mengaktifkan Akun Tampiloka. Anda bisa membuat kata sandi sendiri atau langsung melanjutkan dengan akun Google yang memakai email yang sama.",
                },
                {
                  title: "Masuk ke app.tampiloka.site",
                  description:
                    "Buka app.tampiloka.site di browser, atau buka aplikasi Tampiloka di Android / komputer Windows, lalu masuk menggunakan Akun Tampiloka Anda.",
                },
                {
                  title: "Pilih cabang atau outlet Anda",
                  description:
                    "Di layar awal Portal, pilih nama bisnis dan cabang/outlet yang ingin Anda kelola. Setelah dipilih, seluruh menu operasional langsung siap digunakan.",
                },
              ],
            },
          ],
        },
        {
          id: "menambah-akses-tim",
          heading: "Menambah Akses untuk Anggota Tim",
          blocks: [
            {
              type: "paragraph",
              text: "Setiap anggota tim sebaiknya memakai akun sendiri, bukan berbagi satu akun kasir bersama. Dengan akun terpisah, setiap orang melihat menu yang sesuai tugasnya dan catatan shift tetap rapi.",
            },
            {
              type: "visual",
              visualId: "role-picker-cards",
              title: "Peran tim langsung terpasang saat diundang",
              caption:
                "Pemilik, Admin, Manajer, Kasir, Dapur, Staf, dan Pembaca langsung mendapatkan akses yang sesuai begitu undangan diaktifkan.",
            },
            {
              type: "callout",
              tone: "info",
              title: "Ingin menambah atau mengganti anggota tim?",
              body: "Saat ini pendaftaran dan perubahan akses tim dibantu langsung oleh tim dukungan Tampiloka agar keamanan outlet tetap terjaga.",
              items: [
                "Siapkan nama lengkap, email aktif, nama cabang/outlet, dan peran yang diinginkan.",
                "Kirim permintaan tersebut ke tim dukungan Tampiloka.",
                "Ingatkan anggota tim baru untuk membuka email undangan dan menyelesaikan aktivasi sebelum shift pertamanya.",
              ],
            },
          ],
        },
        {
          id: "setelah-masuk-pertama",
          heading: "Pemeriksaan Setelah Masuk Pertama Kali",
          blocks: [
            {
              type: "paragraph",
              text: "Satu Akun Tampiloka berlaku di browser web, aplikasi Android, dan aplikasi desktop Windows. Anda tidak perlu membuat akun berbeda untuk setiap perangkat di outlet.",
            },
            {
              type: "checklist",
              title: "Hal yang perlu dicek saat pertama kali masuk",
              items: [
                {
                  label: "Cabang atau outlet Anda sudah tampil",
                  detail:
                    "Pastikan nama bisnis dan cabang yang Anda kelola muncul dan bisa dipilih di layar Portal.",
                },
                {
                  label: "Tombol dan tab sesuai dengan peran Anda",
                  detail:
                    "Sebagai Pemilik, Admin, atau Manajer, Anda bisa melihat kendali outlet seperti Tutup Pesanan dan pengaturan stok menu.",
                },
                {
                  label: "Bisa masuk di perangkat kasir atau HP Anda",
                  detail:
                    "Coba masuk di perangkat yang biasa Anda pakai sehari-hari agar siap digunakan kapan saja.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Lupa kata sandi?",
              body: "Klik pilihan Lupa kata sandi langsung di halaman masuk Tampiloka. Tautan untuk membuat kata sandi baru akan dikirim ke email akun Anda dalam beberapa saat.",
            },
          ],
        },
      ],
    },
    "outlet-controls": {
      slug: "outlet-controls",
      track: "owner-manager",
      locale: "id",
      title: "Kelola Outlet, Pesanan Online & Kebijakan",
      summary:
        "Mengatur jam buka/tutup, menjeda pesanan sementara saat outlet penuh, dan memilih cara pembayaran pelanggan.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-owner",
      sections: [
        {
          id: "jeda-pesanan",
          heading: "Menjeda & Membuka Pesanan Sementara",
          blocks: [
            {
              type: "paragraph",
              text: "Saat outlet sedang sangat ramai, antrean dapur menumpuk, atau Anda perlu tutup lebih awal, Anda bisa menjeda pesanan QR menu dengan satu tombol. Pelanggan akan melihat keterangan bahwa pesanan sementara dijeda sehingga tidak ada pesanan baru yang telantar.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-owner",
              title: "Pusat kendali outlet di Portal Tampiloka",
              caption:
                "Dari app.tampiloka.site, Pemilik, Admin, dan Manajer dapat memantau operasional sekaligus menjeda atau membuka pesanan kapan saja.",
            },
            {
              type: "table",
              caption: "Status pesanan outlet dan pengaruhnya ke pelanggan",
              headers: ["Status", "Yang dilihat pelanggan", "Yang terjadi di outlet"],
              rows: [
                [
                  "Outlet menerima pesanan",
                  "Pelanggan bisa membuka QR menu dan memesan seperti biasa",
                  "Pesanan baru langsung masuk ke layar Kasir dan Dapur",
                ],
                [
                  "Pesanan sementara dijeda",
                  "QR menu tetap bisa dilihat, tetapi tombol kirim pesanan dinonaktifkan sementara",
                  "Tidak ada pesanan baru masuk; tim fokus menyelesaikan antrean yang sudah ada",
                ],
                [
                  "Buka Pesanan kembali",
                  "Pelanggan langsung bisa memesan lagi dari QR menu",
                  "Pesanan baru kembali masuk seperti biasa",
                ],
              ],
            },
          ],
        },
        {
          id: "langkah-jeda-pesanan",
          heading: "Cara Menjeda dan Membuka Pesanan",
          blocks: [
            {
              type: "paragraph",
              text: "Hanya Pemilik, Admin, dan Manajer yang dapat menjeda atau membuka pesanan. Kasir, Dapur, Staf, dan Pembaca tetap bisa melihat statusnya agar seluruh tim selalu satu informasi.",
            },
            {
              type: "steps",
              title: "Menjeda pesanan saat outlet penuh",
              steps: [
                {
                  title: "Buka Portal dan cek cabang yang aktif",
                  description:
                    "Masuk ke app.tampiloka.site dan pastikan Anda sedang memilih cabang/outlet yang tepat, terutama jika Anda mengelola lebih dari satu cabang.",
                },
                {
                  title: "Pilih Tutup Pesanan di Kontrol Pesanan Outlet",
                  description:
                    "Status outlet langsung berubah menjadi Pesanan sementara dijeda. Pelanggan baru tidak dapat mengirim pesanan hingga Anda membukanya lagi.",
                },
                {
                  title: "Selesaikan pesanan yang sudah terlanjur masuk",
                  description:
                    "Menjeda pesanan hanya menahan pesanan baru. Pesanan yang sudah masuk sebelumnya tetap berjalan normal di tab Pesanan dan Dapur.",
                },
                {
                  title: "Pilih Buka Pesanan saat tim sudah siap lagi",
                  description:
                    "Begitu antrean dapur kembali lega, aktifkan lagi Buka Pesanan agar pelanggan bisa memesan seperti biasa.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Beri tahu Kasir dan Dapur sebelum menjeda pesanan",
              body: "Perubahan status langsung berlaku di QR menu pelanggan. Sampaikan ke Kasir dan tim Dapur sebelum menekan Tutup Pesanan agar mereka tahu pesanan memang sengaja dijeda.",
            },
          ],
        },
        {
          id: "jam-operasional",
          heading: "Mengatur Jam Buka & Tutup Outlet",
          blocks: [
            {
              type: "paragraph",
              text: "Profil outlet menampilkan jam operasional (misalnya 07.00 – 22.00 WIB) agar pelanggan tahu kapan outlet Anda buka setiap hari. Perlu diingat, tulisan jam buka ini bersifat informasi untuk pelanggan—bukan penghenti pesanan otomatis.",
            },
            {
              type: "comparison",
              leftTitle: "Jam operasional di profil outlet",
              rightTitle: "Saklar Tutup / Buka Pesanan",
              rows: [
                {
                  topic: "Fungsi utama",
                  left: "Memberi tahu pelanggan jadwal buka-tutup harian Anda",
                  right: "Menghentikan atau membuka kembali pesanan yang masuk",
                },
                {
                  topic: "Dampak saat diubah",
                  left: "Hanya memperbarui informasi jam di halaman outlet",
                  right: "Langsung mengubah status menjadi Pesanan sementara dijeda atau kembali menerima pesanan",
                },
                {
                  topic: "Kapan digunakan",
                  left: "Saat jadwal buka rutin berubah (perbarui lewat tim dukungan Tampiloka)",
                  right: "Kapan saja saat buka shift, tutup lebih awal, atau dapur sedang penuh",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Tutup lebih awal? Selalu pakai Tutup Pesanan",
              body: "Jika outlet tutup lebih awal atau sedang istirahat sejenak, gunakan tombol Tutup Pesanan agar tidak ada pelanggan yang terlanjur memesan.",
            },
          ],
        },
        {
          id: "kebijakan-pembayaran",
          heading: "Mengatur Metode Pembayaran: Bayar di Awal vs Bayar di Akhir",
          blocks: [
            {
              type: "paragraph",
              text: "Setiap outlet punya gaya pelayanan berbeda. Anda dapat menyesuaikan kebijakan pembayaran outlet antara bayar di awal atau bayar di akhir agar selaras dengan alur kasir harian Anda.",
            },
            {
              type: "comparison",
              leftTitle: "Bayar di awal",
              rightTitle: "Bayar di akhir",
              rows: [
                {
                  topic: "Cocok untuk",
                  left: "Kedai kopi, pesan antar/bawa pulang, atau layanan cepat di meja kasir",
                  right: "Restoran dan kafe makan di tempat yang pelanggan sering menambah pesanan",
                },
                {
                  topic: "Pengalaman pelanggan",
                  left: "Pelanggan memesan lalu langsung melunasi sebelum pesanan dibuat",
                  right: "Pelanggan menikmati pesanan dulu, lalu membayar total tagihan sebelum pulang",
                },
                {
                  topic: "Keunggulan harian",
                  left: "Minim risiko pesanan batal dan tidak ada tagihan menggantung di akhir shift",
                  right: "Lebih nyaman untuk meja rombongan dan memudahkan tambah menu di tengah makan",
                },
              ],
            },
            {
              type: "checklist",
              title: "Checklist kendali harian Pemilik & Manajer",
              items: [
                {
                  label: "Status pesanan sesuai kondisi dapur",
                  detail:
                    "Pastikan status menerima pesanan saat buka, dan aktifkan Pesanan sementara dijeda jika antrean atau stok sedang tidak aman.",
                },
                {
                  label: "Cabang yang dipilih sudah benar",
                  detail:
                    "Selalu cek nama cabang di Portal sebelum mengubah status pesanan.",
                },
                {
                  label: "Jam buka dan alur pembayaran sudah sesuai",
                  detail:
                    "Pastikan jadwal buka serta kebijakan bayar di awal atau bayar di akhir dipahami oleh Kasir yang bertugas.",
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
        "Menambah dan mengubah menu, mengatur harga, menandai stok habis dengan cepat, serta mengunggah foto produk yang rapi.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-menu",
      sections: [
        {
          id: "kelola-menu-harga",
          heading: "Menambah, Mengubah Menu & Mengatur Harga",
          blocks: [
            {
              type: "paragraph",
              text: "Daftar menu yang rapi dan harga yang selalu terbaru membuat pelanggan nyaman memesan tanpa perlu banyak bertanya. Semua pengelolaan menu—mulai dari menambah item baru, mengelompokkan kategori, hingga memperbarui harga—bisa Anda atur langsung dari Portal Tampiloka.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-menu",
              title: "Tab Menu di Portal Tampiloka",
              caption:
                "Pemilik, Admin, dan Manajer dapat memeriksa daftar menu, memperbarui harga, dan mengatur ketersediaan stok harian dari satu layar.",
            },
            {
              type: "steps",
              title: "Menjaga daftar menu dan harga tetap akurat",
              steps: [
                {
                  title: "Buka tab Menu di Portal",
                  description:
                    "Masuk ke app.tampiloka.site, pastikan cabang/outlet Anda sudah benar, lalu pilih tab Menu.",
                },
                {
                  title: "Susun kategori, nama menu, dan harga dengan jelas",
                  description:
                    "Kelompokkan menu secara wajar (misalnya Kopi, Non-Kopi, Makanan Utama, Camilan) dan pastikan harga serta catatan porsi mudah dipahami pelanggan.",
                },
                {
                  title: "Simpan dan cek hasilnya di QR menu",
                  description:
                    "Setelah disimpan, perubahan menu dan harga langsung tersinkron dengan QR menu pelanggan dan layar Kasir.",
                },
              ],
            },
          ],
        },
        {
          id: "tandai-stok-habis",
          heading: "Menandai Stok Habis dengan Cepat",
          blocks: [
            {
              type: "paragraph",
              text: "Saat salah satu menu favorit habis di tengah jam ramai, Anda tidak perlu menghapusnya. Cukup tandai stok habis dari Portal agar pelanggan langsung melihat statusnya di QR menu.",
            },
            {
              type: "steps",
              title: "Tandai habis lalu buka penjualan lagi",
              steps: [
                {
                  title: "Cari menu yang stoknya habis di tab Menu",
                  description:
                    "Pemilik, Admin, dan Manajer bisa langsung menemukan item yang perlu dihentikan sementara.",
                },
                {
                  title: "Pilih Tandai habis",
                  description:
                    "Item langsung tidak dapat dipesan lagi oleh pelanggan, sehingga tim dapur tidak menerima pesanan untuk menu yang sudah habis.",
                },
                {
                  title: "Pilih Buka penjualan saat stok tersedia kembali",
                  description:
                    "Begitu bahan baku datang atau dapur sudah menyiapkan batch baru, buka kembali penjualannya agar pelanggan bisa memesan lagi.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Tandai habis segera saat porsi terakhir terjual",
              body: "Kebiasaan menandai habis secara langsung mencegah pesanan batal dan menghemat waktu Kasir agar tidak perlu mengabari pelanggan satu per satu.",
            },
          ],
        },
        {
          id: "unggah-foto-menu",
          heading: "Mengunggah & Mengganti Foto Menu",
          blocks: [
            {
              type: "paragraph",
              text: "Foto makanan dan minuman yang cerah membuat menu Anda jauh lebih menarik dan membantu pelanggan memilih lebih cepat. Anda bisa mengunggah atau mengganti foto produk langsung dari Portal. Begitu diunggah, foto langsung tampil di QR menu dan tersimpan aman khusus untuk outlet Anda.",
            },
            {
              type: "visual",
              visualId: "media-upload-flow",
              title: "Alur unggah foto menu yang praktis",
              caption:
                "Pilih foto dari HP atau komputer Anda (maks. 5 MB; format JPG, PNG, atau WebP). Foto langsung tampil di menu pelanggan dan tersimpan aman khusus untuk outlet Anda.",
            },
            {
              type: "table",
              caption: "Panduan foto menu agar tampil rapi",
              headers: ["Hal yang diperhatikan", "Saran terbaik", "Manfaatnya"],
              rows: [
                ["Ukuran file", "Maksimal 5 MB", "Unggahan cepat dan halaman menu tetap ringan dibuka pelanggan"],
                ["Format gambar", "JPG, PNG, atau WebP", "Langsung didukung tanpa perlu konversi tambahan"],
                ["Rasio & posisi", "Persegi (1:1) atau 4:3, produk di tengah", "Tampilan kartu menu sejajar rapi dan tidak terpotong aneh"],
                ["Pencahayaan", "Terang, fokus dekat, latar bersih", "Warna makanan/minuman terlihat segar dan menggugah selera"],
                ["Privasi foto", "Tersimpan aman khusus untuk outlet Anda", "Foto katalog tidak tercampur dengan outlet lain"],
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Gunakan foto asli produk Anda",
              body: "Pelanggan lebih percaya pada foto asli sajian Anda dengan cahaya alami di dekat jendela. Jika suatu saat tampilan porsi berubah, cukup unggah foto baru untuk mengganti foto lama.",
            },
          ],
        },
        {
          id: "rutinitas-menu-harian",
          heading: "Rutinitas Menu & Stok Harian",
          blocks: [
            {
              type: "paragraph",
              text: "Menu yang selalu sinkron antara dapur, kasir, dan QR menu membuat operasional berjalan mulus bahkan di jam tersibuk.",
            },
            {
              type: "checklist",
              title: "Checklist menu yang rapi setiap hari",
              items: [
                {
                  label: "Cek stok menu sebelum jam ramai",
                  detail:
                    "Pastikan item yang sedang kosong sejak pagi sudah ditandai habis sebelum pelanggan mulai memesan.",
                },
                {
                  label: "Segera buka penjualan saat stok kembali",
                  detail:
                    "Jangan lupa pilih Buka penjualan kembali agar pelanggan tidak melewatkan menu favorit mereka.",
                },
                {
                  label: "Pastikan foto dan harga selalu sesuai",
                  detail:
                    "Perbarui foto atau harga setiap kali ada menu baru, promo musiman, atau penyesuaian resep.",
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
        "Mengenal tujuh peran tim di Tampiloka dan panduan memilih akses yang tepat untuk setiap anggota outlet.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "interactive-role-matrix",
      sections: [
        {
          id: "mengenal-peran-tim",
          heading: "Mengenal Peran Tim di Outlet",
          blocks: [
            {
              type: "paragraph",
              text: "Setiap anggota tim di Tampiloka memiliki satu peran yang sesuai dengan tugas hariannya. Pembagian peran ini membantu tim bekerja fokus sekaligus menjaga pengaturan penting outlet—seperti laporan penjualan dan jeda pesanan—tetap aman.",
            },
            {
              type: "visual",
              visualId: "interactive-role-matrix",
              title: "Susunan peran dan akses tim",
              caption:
                "Pemilik > Admin > Manajer > Kasir = Dapur > Staf > Pembaca. Gunakan panduan ini saat memilih peran untuk anggota tim baru.",
            },
            {
              type: "table",
              caption: "Tujuh peran dari akses tertinggi ke paling terbatas",
              headers: ["Peran", "Tugas utama", "Kapan diberikan"],
              rows: [
                [
                  "Pemilik",
                  "Kendali penuh atas outlet, laporan, jeda pesanan, dan pengaturan menu",
                  "Untuk pemilik usaha utama",
                ],
                [
                  "Admin",
                  "Kendali operasional luas di bawah Pemilik",
                  "Untuk kepala operasional atau partner kepercayaan Pemilik",
                ],
                [
                  "Manajer",
                  "Mengatur operasional harian: jeda pesanan, stok menu, dan memantau shift",
                  "Untuk manajer outlet atau kepala shift senior",
                ],
                [
                  "Kasir",
                  "Menerima pesanan, memproses pembayaran, dan menutup shift kasir",
                  "Untuk petugas meja kasir",
                ],
                [
                  "Dapur",
                  "Memantau antrean pesanan dan menandai makanan/minuman selesai",
                  "Untuk tim dapur, koki, atau barista",
                ],
                [
                  "Staf",
                  "Dukungan operasional seperti presensi dan layanan bantuan meja",
                  "Untuk pramusaji atau kru pendukung harian",
                ],
                [
                  "Pembaca",
                  "Melihat informasi dan laporan tanpa bisa mengubah data apa pun",
                  "Untuk rekan usaha, akuntan, atau pemantau laporan",
                ],
              ],
            },
          ],
        },
        {
          id: "hak-akses-per-peran",
          heading: "Siapa Boleh Melakukan Apa",
          blocks: [
            {
              type: "paragraph",
              text: "Tabel berikut merangkum pembagian akses sehari-hari agar Anda mudah menentukan peran yang pas. Kendali outlet berada di tangan Pemilik, Admin, dan Manajer, sedangkan eksekusi shift dijalankan oleh Kasir dan Dapur.",
            },
            {
              type: "table",
              caption: "Ringkasan akses per peran",
              headers: [
                "Aktivitas harian",
                "Pemilik / Admin / Manajer",
                "Kasir / Dapur",
                "Staf / Pembaca",
              ],
              rows: [
                ["Menjeda & membuka pesanan outlet", "Ya", "Tidak", "Tidak"],
                ["Menandai menu habis & membuka penjualan", "Ya", "Tidak", "Tidak"],
                ["Transaksi & pembayaran di kasir", "Ya (pengawasan)", "Kasir: ya", "Tidak"],
                ["Menyelesaikan antrean pesanan dapur", "Ya (pengawasan)", "Dapur: ya", "Tidak"],
                ["Presensi staf & permintaan bantuan meja", "Ya", "Ya", "Staf: ya; Pembaca: lihat"],
                ["Membaca Rekap Shift", "Ya", "Sesuai kebutuhan shift", "Pembaca: lihat bila diizinkan"],
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Kasir dan Dapur berada pada tingkat yang setara",
              body: "Peran Kasir dan Dapur bukan atasan dan bawahan, melainkan dua peran operasional yang setara dengan area kerja berbeda. Jika seorang Kasir atau anggota Dapur dipromosikan menjadi Manajer, ajukan pembaruan peran ke tim dukungan Tampiloka.",
            },
          ],
        },
        {
          id: "menambah-anggota-tim",
          heading: "Cara Menambah Anggota Tim Baru",
          blocks: [
            {
              type: "paragraph",
              text: "Penambahan anggota tim dilakukan lewat undangan resmi agar setiap orang memiliki akun pribadi dan peran yang tepat sejak hari pertama.",
            },
            {
              type: "steps",
              title: "Langkah mengundang anggota tim baru",
              steps: [
                {
                  title: "Siapkan data anggota tim",
                  description:
                    "Catat nama lengkap, alamat email aktif, cabang/outlet penempatan, dan pilih satu peran: Pemilik, Admin, Manajer, Kasir, Dapur, Staf, atau Pembaca.",
                },
                {
                  title: "Kirim permintaan ke tim dukungan Tampiloka",
                  description:
                    "Tim dukungan akan mengirimkan email undangan yang sudah terpasang dengan outlet dan peran tersebut.",
                },
                {
                  title: "Anggota tim mengaktifkan akunnya",
                  description:
                    "Minta mereka membuka email undangan, mengaktifkan Akun Tampiloka, lalu masuk ke app.tampiloka.site.",
                },
                {
                  title: "Cek tampilan layar bersama sebelum shift dimulai",
                  description:
                    "Pastikan cabang dan tombol kerja mereka sudah sesuai—misalnya Kasir melihat layar kasir, sementara hanya Pemilik, Admin, dan Manajer yang melihat tombol Tutup Pesanan.",
                },
              ],
            },
            {
              type: "visual",
              visualId: "role-picker-cards",
              title: "Pilih peran sesuai tugas harian",
              caption:
                "Berikan peran Kasir untuk penjaga kasir dan peran Dapur untuk tim dapur. Berikan akses Manajer atau Admin hanya bila tugasnya memang mencakup kendali outlet.",
            },
          ],
        },
        {
          id: "tips-memilih-peran",
          heading: "Tips Memilih Peran yang Tepat",
          blocks: [
            {
              type: "checklist",
              title: "Pertanyaan singkat sebelum memilih peran",
              items: [
                {
                  label: "Apakah orang ini perlu menjeda pesanan atau mengatur stok menu?",
                  detail:
                    "Jika ya, pilih Manajer, Admin, atau Pemilik. Jika tidak, peran operasional sudah lebih aman.",
                },
                {
                  label: "Di mana area kerja utamanya setiap shift?",
                  detail:
                    "Pilih Kasir untuk meja pembayaran, Dapur untuk area masak/barista, atau Staf untuk bantuan meja dan presensi.",
                },
                {
                  label: "Apakah hanya perlu memantau laporan?",
                  detail:
                    "Untuk akuntan atau rekan usaha yang tidak ikut mengubah transaksi, Pembaca adalah pilihan paling aman.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Perbarui peran saat tugas tim berubah",
              body: "Tinjau daftar peran secara berkala. Jika ada staf yang naik jabatan atau sudah tidak bekerja di outlet, segera kabari tim dukungan Tampiloka agar aksesnya diperbarui atau dinonaktifkan.",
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
        "Membaca rekap shift harian dengan cepat: penjualan, pembayaran tunai & non-tunai, tagihan terbuka, dan serah terima dapur.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-rekap",
      sections: [
        {
          id: "rekap-shift",
          heading: "Rekap Shift / Ringkasan Harian",
          blocks: [
            {
              type: "paragraph",
              text: "Di akhir shift, Portal merangkum seluruh aktivitas hari Anda dalam Rekap Shift / Ringkasan Harian. Pemilik dan Manajer membacanya untuk menjawab dua hal penting: berapa uang yang benar-benar sudah diterima, dan pekerjaan apa yang masih perlu ditindaklanjuti.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-rekap",
              title: "Anatomi layar Rekap Shift",
              caption:
                "Tagihan lunas, total pendapatan diterima, tunai, non-tunai, tagihan terbuka, dan unit dapur aktif: enam angka utama yang dicek Pemilik dan Manajer setiap tutup shift.",
            },
            {
              type: "table",
              caption: "Enam angka utama Rekap Shift",
              headers: ["Metrik", "Artinya", "Cara membaca cepat"],
              rows: [
                [
                  "Tagihan lunas",
                  "Jumlah tagihan yang sudah dibayar lunas",
                  "Bandingkan dengan tagihan terbuka agar tidak ada yang tertukar",
                ],
                [
                  "Total pendapatan diterima",
                  "Uang yang benar-benar diterima pada shift ini",
                  "Angka utama Pemilik dan Manajer untuk menilai hasil shift",
                ],
                [
                  "Tunai",
                  "Bagian pendapatan yang dibayar secara tunai",
                  "Cocokkan dengan uang kas fisik di laci Kasir saat tutup shift",
                ],
                [
                  "Non-tunai",
                  "Bagian pendapatan yang dibayar non-tunai",
                  "Pelengkap tunai untuk mencocokkan total pendapatan diterima",
                ],
                [
                  "Tagihan terbuka",
                  "Tagihan yang belum dilunasi pelanggan",
                  "Belum masuk pendapatan. Tindak lanjuti atau serahkan ke shift berikutnya",
                ],
                [
                  "Unit dapur aktif",
                  "Pesanan dapur yang masih dalam proses pembuatan",
                  "Penanda antrean yang belum selesai saat pergantian shift",
                ],
              ],
            },
          ],
        },
        {
          id: "cara-membaca-rekap",
          heading: "Cara Membaca Rekap dalam 2 Menit",
          blocks: [
            {
              type: "paragraph",
              text: "Biasakan membaca rekap mulai dari uang yang benar-benar sudah masuk, bukan dari seluruh tagihan yang pernah dibuka. Urutan singkat berikut membantu Anda mengecek angka harian tanpa ada yang terlewat.",
            },
            {
              type: "steps",
              title: "Tiga langkah membaca rekap bersama Kasir",
              steps: [
                {
                  title: "Mulai dari Total pendapatan diterima",
                  description:
                    "Angka ini menunjukkan uang masuk pada shift berjalan. Lihat rincian Tunai dan Non-tunai untuk dicocokkan dengan laci kas dan mutasi pembayaran.",
                },
                {
                  title: "Periksa Tagihan terbuka",
                  description:
                    "Tagihan terbuka adalah pesanan yang belum dibayar, jadi belum dihitung sebagai pendapatan. Catat nilainya agar segera diselesaikan.",
                },
                {
                  title: "Lihat Unit dapur aktif",
                  description:
                    "Bila masih ada pesanan yang dikerjakan saat Kasir menutup shift, pastikan serah terima ke shift berikutnya jelas agar tidak ada pesanan pelanggan yang terlewat.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Tunai + Non-tunai membentuk Total pendapatan diterima",
              body: "Cocokkan uang fisik di laci dengan angka Tunai bersama Kasir sebelum menutup hari. Langkah lengkap pencocokan kas tersedia di panduan Kasir & Dapur.",
            },
          ],
        },
        {
          id: "checklist-akhir-hari",
          heading: "Pertanyaan yang Dijawab Rekap",
          blocks: [
            {
              type: "checklist",
              title: "Checklist Pemilik & Manajer di akhir hari",
              items: [
                {
                  label: "Apakah Total pendapatan diterima sudah sesuai?",
                  detail:
                    "Bandingkan dengan jumlah Tagihan lunas. Pendapatan adalah uang yang benar-benar diterima, bukan tagihan yang masih menunggu bayar.",
                },
                {
                  label: "Apakah angka Tunai cocok dengan kas fisik?",
                  detail:
                    "Jika ada selisih kas, segera periksa bersama Kasir sebelum shift ditutup.",
                },
                {
                  label: "Tagihan terbuka mana yang masih menggantung?",
                  detail:
                    "Catat untuk ditindaklanjuti dan jangan dimasukkan ke hitungan pendapatan hari ini.",
                },
                {
                  label: "Apakah Unit dapur aktif sudah diserahterimakan?",
                  detail:
                    "Pastikan tim shift berikutnya mengetahui pesanan mana yang masih berjalan.",
                },
              ],
            },
            {
              type: "comparison",
              leftTitle: "Sudah menjadi pendapatan",
              rightTitle: "Belum menjadi pendapatan",
              rows: [
                {
                  topic: "Tampilan di rekap",
                  left: "Tagihan lunas; Tunai dan Non-tunai sudah masuk ke Total pendapatan diterima",
                  right: "Tagihan terbuka masih menunggu pembayaran pelanggan",
                },
                {
                  topic: "Tindakan Pemilik & Manajer",
                  left: "Cocokkan Tunai dengan kas fisik bersama Kasir",
                  right: "Catat dan tindak lanjuti sebagai tagihan yang belum selesai",
                },
                {
                  topic: "Unit dapur aktif",
                  left: "Bukan angka uang, melainkan sisa antrean pesanan",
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
        "Step-by-step guide to activating your Tampiloka Account via email invitation or Google, signing in to the Portal, and selecting your outlet.",
      readingTimeMinutes: 5,
      lastUpdated: "2026-12-08",
      leadVisual: "system-architecture",
      sections: [
        {
          id: "aktivasi-akun",
          heading: "Activating Your Tampiloka Account",
          blocks: [
            {
              type: "paragraph",
              text: "To keep every branch secure, Tampiloka Accounts are created through an official invitation already linked to your outlet and role. Once you receive the invitation email, simply activate your account and you are ready to run your outlet.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "One Tampiloka Account across every device",
              caption:
                "Once activated, you can sign in to the Tampiloka Portal on the web, Android devices, and Windows computers with the same account.",
            },
            {
              type: "steps",
              title: "From invitation to your first Portal sign-in",
              steps: [
                {
                  title: "Open your invitation email from Tampiloka",
                  description:
                    "Check your inbox (or Spam/Promotions folder) for the email you registered. It contains your activation link and your assigned role at the outlet.",
                },
                {
                  title: "Activate via the email link or Google",
                  description:
                    "Click the link in the email to activate your Tampiloka Account. You can set a password or continue directly with the Google account tied to that email.",
                },
                {
                  title: "Sign in at app.tampiloka.site",
                  description:
                    "Open app.tampiloka.site in your browser, or launch the Tampiloka Android / Windows app, and sign in with your Tampiloka Account.",
                },
                {
                  title: "Select your branch or outlet",
                  description:
                    "On the Portal home screen, pick the business and branch/outlet you want to manage. Your daily tools will load right away.",
                },
              ],
            },
          ],
        },
        {
          id: "menambah-akses-tim",
          heading: "Adding Access for Team Members",
          blocks: [
            {
              type: "paragraph",
              text: "Every team member should have their own account rather than sharing a single cashier login. Separate accounts ensure each person sees the right tools for their job and keep shift records clear.",
            },
            {
              type: "visual",
              visualId: "role-picker-cards",
              title: "Team roles are ready from the moment of invitation",
              caption:
                "Owner, Admin, Manager, Cashier, Kitchen, Staff, and Viewer each receive the right access as soon as their invitation is activated.",
            },
            {
              type: "callout",
              tone: "info",
              title: "Need to add or update a team member?",
              body: "Tampiloka support currently assists with sending new staff invitations and updating roles so outlet access stays safe and organized.",
              items: [
                "Prepare the person's full name, active email address, branch/outlet, and desired role.",
                "Send the request to Tampiloka support.",
                "Remind the new team member to open their invitation email and finish activation before their first shift.",
              ],
            },
          ],
        },
        {
          id: "setelah-masuk-pertama",
          heading: "First Sign-In Checklist",
          blocks: [
            {
              type: "paragraph",
              text: "One Tampiloka Account works across the web browser, Android app, and Windows desktop app. You never need separate accounts for different devices at your outlet.",
            },
            {
              type: "checklist",
              title: "Quick checks after your first sign-in",
              items: [
                {
                  label: "Your branch or outlet appears",
                  detail:
                    "Confirm that your business name and outlet are listed and selectable in the Portal.",
                },
                {
                  label: "Tabs and controls match your role",
                  detail:
                    "As an Owner, Admin, or Manager, you can see outlet controls such as pausing orders and updating menu stock.",
                },
                {
                  label: "You can sign in on your daily devices",
                  detail:
                    "Test signing in on your phone, tablet, or cashier computer so everything is ready before service begins.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Forgot your password?",
              body: "Click Forgot password right on the Tampiloka sign-in page. A reset link will be sent to your email address within moments.",
            },
          ],
        },
      ],
    },
    "outlet-controls": {
      slug: "outlet-controls",
      track: "owner-manager",
      locale: "en",
      title: "Manage Outlets, Online Ordering & Policies",
      summary:
        "Set opening hours, pause incoming orders during peak rush, and configure customer payment policies.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-owner",
      sections: [
        {
          id: "jeda-pesanan",
          heading: "Pausing & Reopening Orders",
          blocks: [
            {
              type: "paragraph",
              text: "When your outlet is at full capacity, the kitchen queue is packed, or you need to close early, you can pause QR menu orders with a single switch. Customers will see that ordering is temporarily paused so no new orders are left waiting.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-owner",
              title: "Outlet controls in the Tampiloka Portal",
              caption:
                "From app.tampiloka.site, Owners, Admins, and Managers can oversee operations and pause or reopen orders anytime.",
            },
            {
              type: "table",
              caption: "Outlet ordering states and what customers see",
              headers: ["Status", "What customers see", "What happens at the outlet"],
              rows: [
                [
                  "Accepting orders",
                  "Customers can browse the QR menu and place orders as usual",
                  "New orders flow straight into the Cashier and Kitchen screens",
                ],
                [
                  "Ordering temporarily paused",
                  "Customers can still browse the menu, but submitting new orders is paused",
                  "No new orders arrive; the team focuses on finishing existing ones",
                ],
                [
                  "Reopen ordering",
                  "Customers can place orders from the QR menu again right away",
                  "New orders resume flowing into the outlet queue",
                ],
              ],
            },
          ],
        },
        {
          id: "langkah-jeda-pesanan",
          heading: "How to Pause and Reopen Ordering",
          blocks: [
            {
              type: "paragraph",
              text: "Only Owners, Admins, and Managers can pause or reopen orders. Cashiers, Kitchen staff, Staff, and Viewers can still see the current status so the whole team stays on the same page.",
            },
            {
              type: "steps",
              title: "Pause incoming orders during a rush",
              steps: [
                {
                  title: "Open the Portal and confirm the active branch",
                  description:
                    "Sign in at app.tampiloka.site and verify you have the right branch/outlet selected, especially if you manage multiple locations.",
                },
                {
                  title: "Choose Tutup Pesanan in Outlet Ordering Controls",
                  description:
                    "The status immediately switches to Ordering temporarily paused. Customers cannot submit new orders until you reopen it.",
                },
                {
                  title: "Finish orders already in progress",
                  description:
                    "Pausing only holds back new orders. Orders already received stay active in the Orders and Kitchen tabs for your team to complete.",
                },
                {
                  title: "Choose Buka Pesanan when ready to serve again",
                  description:
                    "Once the kitchen catches up, turn ordering back on so customers can order as usual.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Give Cashiers and Kitchen a heads-up first",
              body: "Pausing orders takes effect immediately on the customer QR menu. Let your Cashier and Kitchen team know before flipping the switch so they are not surprised when new orders stop.",
            },
          ],
        },
        {
          id: "jam-operasional",
          heading: "Setting Outlet Opening & Closing Hours",
          blocks: [
            {
              type: "paragraph",
              text: "Your outlet profile displays your regular opening hours (for example, 07:00 – 22:00) so customers know when you are open each day. Keep in mind that opening hours are displayed for customer guidance—they do not automatically pause or resume orders.",
            },
            {
              type: "comparison",
              leftTitle: "Opening hours on outlet profile",
              rightTitle: "Pause / Reopen ordering switch",
              rows: [
                {
                  topic: "Main purpose",
                  left: "Shows customers your daily operating schedule",
                  right: "Actively stops or resumes incoming QR orders",
                },
                {
                  topic: "Effect when changed",
                  left: "Updates the schedule shown on your outlet page",
                  right: "Immediately sets Ordering temporarily paused or resumes accepting orders",
                },
                {
                  topic: "When to use",
                  left: "When your regular hours change (update via Tampiloka support)",
                  right: "Whenever opening a shift, closing early, or managing a kitchen rush",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Closing early? Always pause ordering",
              body: "If you close ahead of schedule or take a short break, use Tutup Pesanan so customers cannot place orders after the kitchen has wrapped up.",
            },
          ],
        },
        {
          id: "kebijakan-pembayaran",
          heading: "Payment Policy: Pay Upfront vs Pay Later",
          blocks: [
            {
              type: "paragraph",
              text: "Different outlets serve guests in different ways. You can align your outlet's payment flow with either pay upfront or pay later to match how your team handles tables and queues.",
            },
            {
              type: "comparison",
              leftTitle: "Pay upfront",
              rightTitle: "Pay later",
              rows: [
                {
                  topic: "Best for",
                  left: "Coffee shops, takeaway counters, and fast counter service",
                  right: "Dine-in restaurants and cafes where guests often add items during their meal",
                },
                {
                  topic: "Customer flow",
                  left: "Guests order and pay right away before preparation starts",
                  right: "Guests enjoy their food and drinks first, then settle the full bill before leaving",
                },
                {
                  topic: "Daily benefit",
                  left: "Fewer cancelled orders and no unpaid open bills left at shift close",
                  right: "More relaxed experience for groups and easier mid-meal add-ons",
                },
              ],
            },
            {
              type: "checklist",
              title: "Daily Owner & Manager checklist",
              items: [
                {
                  label: "Ordering status matches kitchen capacity",
                  detail:
                    "Keep orders open during normal service, and pause ordering as soon as the queue or stock gets tight.",
                },
                {
                  label: "Correct branch is selected",
                  detail:
                    "Always double-check the active outlet name in the Portal before changing controls.",
                },
                {
                  label: "Opening hours and payment flow are clear to the team",
                  detail:
                    "Make sure the Cashier on duty knows your current hours and whether guests pay upfront or pay later.",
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
        "Add and edit menu items, update prices, mark sold-out items quickly, and upload clean product photos.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-menu",
      sections: [
        {
          id: "kelola-menu-harga",
          heading: "Adding, Editing Menu Items & Prices",
          blocks: [
            {
              type: "paragraph",
              text: "A clean, up-to-date menu helps customers order with confidence. You can organize categories, add or edit menu items, and update prices directly from the Tampiloka Portal so everything stays accurate.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-menu",
              title: "The Menu tab in the Tampiloka Portal",
              caption:
                "Owners, Admins, and Managers can review items, update prices, and manage daily stock availability from one screen.",
            },
            {
              type: "steps",
              title: "Keeping your menu and prices up to date",
              steps: [
                {
                  title: "Open the Menu tab in the Portal",
                  description:
                    "Sign in at app.tampiloka.site, confirm your active outlet, and open the Menu tab.",
                },
                {
                  title: "Organize categories, names, and prices clearly",
                  description:
                    "Group items naturally (such as Coffee, Non-Coffee, Mains, Snacks) and keep prices and portion notes easy to scan.",
                },
                {
                  title: "Save and see updates live",
                  description:
                    "Once saved, your latest menu items and prices stay in sync across the customer QR menu and the Cashier screen.",
                },
              ],
            },
          ],
        },
        {
          id: "tandai-stok-habis",
          heading: "Marking Sold-Out Items Quickly",
          blocks: [
            {
              type: "paragraph",
              text: "When a popular item sells out mid-shift, there is no need to delete it. Simply mark it sold out in the Portal so customers immediately see it is unavailable on the QR menu.",
            },
            {
              type: "steps",
              title: "Mark sold out, then reopen sales",
              steps: [
                {
                  title: "Find the out-of-stock item in the Menu tab",
                  description:
                    "Owners, Admins, and Managers can quickly locate any item that needs a temporary pause.",
                },
                {
                  title: "Choose Tandai habis (Mark sold out)",
                  description:
                    "Customers can no longer order the item, keeping your kitchen free from orders you cannot fulfill.",
                },
                {
                  title: "Choose Buka penjualan (Reopen sales) when restocked",
                  description:
                    "As soon as fresh ingredients or a new batch are ready, reopen the item so customers can order it again.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Mark items sold out as soon as the last portion goes",
              body: "Updating stock right away prevents order cancellations and saves your Cashier from having to ask guests for substitutions.",
            },
          ],
        },
        {
          id: "unggah-foto-menu",
          heading: "Uploading & Updating Menu Photos",
          blocks: [
            {
              type: "paragraph",
              text: "Bright, appetizing photos help customers decide faster and make your menu stand out. You can upload or replace product photos directly from the Portal. Uploaded photos appear immediately on your QR menu and are stored securely exclusively for your outlet.",
            },
            {
              type: "visual",
              visualId: "media-upload-flow",
              title: "Simple menu photo upload",
              caption:
                "Pick a photo from your phone or computer (up to 5 MB; JPG, PNG, or WebP). It appears right away on your menu and is kept safely for your outlet alone.",
            },
            {
              type: "table",
              caption: "Tips for clean, fast-loading menu photos",
              headers: ["Guideline", "Recommended", "Why it helps"],
              rows: [
                ["File size", "Up to 5 MB", "Uploads quickly and keeps the QR menu snappy for customers"],
                ["Image format", "JPG, PNG, or WebP", "Ready to use straight from your phone or camera"],
                ["Aspect ratio & framing", "Square (1:1) or 4:3, dish centered", "Menu cards line up neatly without awkward cropping"],
                ["Lighting", "Bright, close-up, tidy background", "Shows true colors and makes food and drinks look inviting"],
                ["Privacy", "Stored safely for your outlet only", "Your menu photos stay separate from other outlets"],
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Use real photos of your own dishes",
              body: "Natural daylight near a window works wonders. Whenever you refresh a recipe or presentation, just upload a new photo to replace the old one.",
            },
          ],
        },
        {
          id: "rutinitas-menu-harian",
          heading: "Daily Menu & Stock Routine",
          blocks: [
            {
              type: "paragraph",
              text: "Keeping your kitchen, cashier, and QR menu aligned makes even your busiest rush feel calm and organized.",
            },
            {
              type: "checklist",
              title: "A healthy daily menu routine",
              items: [
                {
                  label: "Check availability before peak hours",
                  detail:
                    "Mark any missing items sold out before breakfast, lunch, or evening rush begins.",
                },
                {
                  label: "Reopen items as soon as stock returns",
                  detail:
                    "Remember to turn sales back on so regulars can order their favorites again.",
                },
                {
                  label: "Keep photos and prices current",
                  detail:
                    "Refresh photos and prices whenever seasonal specials or portion changes roll out.",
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
        "Understand the seven team roles in Tampiloka and how to choose the right access for every outlet member.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "interactive-role-matrix",
      sections: [
        {
          id: "mengenal-peran-tim",
          heading: "Understanding Outlet Team Roles",
          blocks: [
            {
              type: "paragraph",
              text: "Each team member in Tampiloka receives one clear role tailored to their daily job. This keeps everyone focused on their work while protecting key outlet controls such as sales reports and order pausing.",
            },
            {
              type: "visual",
              visualId: "interactive-role-matrix",
              title: "Team role & access overview",
              caption:
                "Owner > Admin > Manager > Cashier = Kitchen > Staff > Viewer. Use this guide when selecting a role for a new team member.",
            },
            {
              type: "table",
              caption: "Seven roles from broadest to most focused access",
              headers: ["Role", "Main responsibilities", "When to assign"],
              rows: [
                [
                  "Owner",
                  "Full outlet control, including reports, order pausing, and menu management",
                  "For the primary business owner",
                ],
                [
                  "Admin",
                  "Broad operational control right under the Owner",
                  "For an operations lead or trusted business partner",
                ],
                [
                  "Manager",
                  "Daily operations: pausing orders, menu stock, and shift oversight",
                  "For an outlet manager or senior shift lead",
                ],
                [
                  "Cashier",
                  "Taking orders, processing payments, and closing cashier shifts",
                  "For front-counter cashier staff",
                ],
                [
                  "Kitchen",
                  "Tracking the order queue and marking dishes or drinks ready",
                  "For kitchen crew, cooks, or baristas",
                ],
                [
                  "Staff",
                  "Daily floor support such as attendance and table assistance",
                  "For servers or general outlet support crew",
                ],
                [
                  "Viewer",
                  "View-only access with no ability to change data",
                  "For accountants, partners, or report watchers",
                ],
              ],
            },
          ],
        },
        {
          id: "hak-akses-per-peran",
          heading: "Who Can Do What",
          blocks: [
            {
              type: "paragraph",
              text: "The table below summarizes everyday permissions so it is easy to match each person to the right role. Outlet controls belong to Owners, Admins, and Managers, while shift execution belongs to Cashiers and Kitchen staff.",
            },
            {
              type: "table",
              caption: "Access summary by role",
              headers: [
                "Daily activity",
                "Owner / Admin / Manager",
                "Cashier / Kitchen",
                "Staff / Viewer",
              ],
              rows: [
                ["Pause & reopen outlet ordering", "Yes", "No", "No"],
                ["Mark menu items sold out / reopen sales", "Yes", "No", "No"],
                ["Cashier transactions & payments", "Yes (oversight)", "Cashier: yes", "No"],
                ["Complete kitchen order queue", "Yes (oversight)", "Kitchen: yes", "No"],
                ["Staff attendance & table help", "Yes", "Yes", "Staff: yes; Viewer: view"],
                ["Read Shift Summaries", "Yes", "Limited to shift needs", "Viewer: view if permitted"],
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Cashier and Kitchen are peer roles",
              body: "Cashier and Kitchen sit at the same level—they simply focus on different work areas. If a Cashier or Kitchen member is promoted to Manager, request a role update from Tampiloka support.",
            },
          ],
        },
        {
          id: "menambah-anggota-tim",
          heading: "How to Add a New Team Member",
          blocks: [
            {
              type: "paragraph",
              text: "New team members join through an official invitation so every person starts with their own account and the right permissions from day one.",
            },
            {
              type: "steps",
              title: "Steps to invite a new team member",
              steps: [
                {
                  title: "Gather their details",
                  description:
                    "Note their full name, active email address, assigned branch/outlet, and choose one role: Owner, Admin, Manager, Cashier, Kitchen, Staff, or Viewer.",
                },
                {
                  title: "Send the request to Tampiloka support",
                  description:
                    "Tampiloka support will send an invitation email already linked to your outlet and the selected role.",
                },
                {
                  title: "Have them activate their account",
                  description:
                    "Ask your team member to open the invitation email, activate their Tampiloka Account, and sign in at app.tampiloka.site.",
                },
                {
                  title: "Check their screen together before their first shift",
                  description:
                    "Verify the branch and buttons match their role—for example, Cashiers see the register tools, while only Owners, Admins, and Managers see Tutup Pesanan.",
                },
              ],
            },
            {
              type: "visual",
              visualId: "role-picker-cards",
              title: "Choose the role that fits daily work",
              caption:
                "Assign Cashier to counter staff and Kitchen to cooks or baristas. Reserve Manager or Admin for team members who oversee outlet controls.",
            },
          ],
        },
        {
          id: "tips-memilih-peran",
          heading: "Tips for Choosing the Right Role",
          blocks: [
            {
              type: "checklist",
              title: "Quick questions before assigning a role",
              items: [
                {
                  label: "Does this person need to pause orders or manage menu stock?",
                  detail:
                    "If yes, choose Manager, Admin, or Owner. Otherwise, an operational role is safer and cleaner.",
                },
                {
                  label: "Where do they spend most of their shift?",
                  detail:
                    "Pick Cashier for the payment counter, Kitchen for food and drink prep, or Staff for floor support and attendance.",
                },
                {
                  label: "Do they only need to review reports?",
                  detail:
                    "For accountants or partners who do not modify orders, Viewer is the safest choice.",
                },
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Keep roles updated as your team grows",
              body: "Review your team list regularly. Whenever someone changes responsibilities or leaves the outlet, let Tampiloka support know so their access stays accurate and secure.",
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
        "Read daily shift summaries quickly: sales, cash and cashless payments, open bills, and kitchen handovers.",
      readingTimeMinutes: 6,
      lastUpdated: "2026-12-08",
      leadVisual: "pos-anatomy-rekap",
      sections: [
        {
          id: "rekap-shift",
          heading: "Shift Summary / Daily Overview",
          blocks: [
            {
              type: "paragraph",
              text: "At the end of every shift, the Portal summarizes your day in Rekap Shift / Ringkasan Harian. Owners and Managers read it to answer two key questions: how much money truly came in, and what still needs follow-up.",
            },
            {
              type: "visual",
              visualId: "pos-anatomy-rekap",
              title: "Anatomy of the Shift Summary screen",
              caption:
                "Paid bills, total revenue received, cash, cashless, open bills, and active kitchen units: the six numbers Owners and Managers check at every shift close.",
            },
            {
              type: "table",
              caption: "The six key Shift Summary numbers",
              headers: ["Metric", "Meaning", "Fast read"],
              rows: [
                [
                  "Tagihan lunas (paid bills)",
                  "Count of bills already paid in full",
                  "Compare with open bills so nothing is mixed up",
                ],
                [
                  "Total pendapatan diterima (total received)",
                  "Money actually received during this shift",
                  "The headline number for Owners and Managers",
                ],
                [
                  "Tunai (cash)",
                  "Share of received revenue paid in cash",
                  "Match against physical cash in the Cashier drawer at close",
                ],
                [
                  "Non-tunai (cashless)",
                  "Share of received revenue paid cashless",
                  "Pairs with cash to make up total revenue received",
                ],
                [
                  "Tagihan terbuka (open bills)",
                  "Bills not yet paid by customers",
                  "Not revenue yet. Follow up or hand over to the next shift",
                ],
                [
                  "Unit dapur aktif (active kitchen units)",
                  "Kitchen items still being prepared",
                  "Shows any remaining queue during shift handover",
                ],
              ],
            },
          ],
        },
        {
          id: "cara-membaca-rekap",
          heading: "Reading the Summary in 2 Minutes",
          blocks: [
            {
              type: "paragraph",
              text: "Always start from money that has actually arrived, not from every bill opened during the day. Following this short order keeps your daily check quick and accurate.",
            },
            {
              type: "steps",
              title: "Three steps to review the summary with your Cashier",
              steps: [
                {
                  title: "Start with Total pendapatan diterima",
                  description:
                    "This shows all money collected in the shift. Review the Tunai and Non-tunai breakdown to verify your cash drawer and digital payments.",
                },
                {
                  title: "Check Tagihan terbuka",
                  description:
                    "Open bills are unpaid orders, so they are not counted as revenue yet. Note them for follow-up.",
                },
                {
                  title: "Look at Unit dapur aktif",
                  description:
                    "If kitchen items are still active when the Cashier closes, make sure the handover to the next shift is clear so no guest order is missed.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Cash + cashless equals total revenue received",
              body: "Match physical cash in the drawer against the Tunai figure with your Cashier before closing the day. See the Cashiers & Kitchen guide for full reconciliation steps.",
            },
          ],
        },
        {
          id: "checklist-akhir-hari",
          heading: "Questions the Summary Answers",
          blocks: [
            {
              type: "checklist",
              title: "End-of-day Owner & Manager checklist",
              items: [
                {
                  label: "Does Total pendapatan diterima match expectations?",
                  detail:
                    "Compare it with Tagihan lunas. Revenue is money received, not unpaid bills.",
                },
                {
                  label: "Does Tunai match physical cash?",
                  detail:
                    "Check any cash variance with the Cashier before marking the shift closed.",
                },
                {
                  label: "Which open bills still need follow-up?",
                  detail:
                    "Note them for the next shift and keep them separate from today's revenue.",
                },
                {
                  label: "Have active kitchen units been handed over?",
                  detail:
                    "Make sure the incoming shift knows which orders are still in progress.",
                },
              ],
            },
            {
              type: "comparison",
              leftTitle: "Already revenue",
              rightTitle: "Not revenue yet",
              rows: [
                {
                  topic: "Shown in the summary",
                  left: "Tagihan lunas; Tunai and Non-tunai counted in Total pendapatan diterima",
                  right: "Tagihan terbuka still awaiting customer payment",
                },
                {
                  topic: "Owner & Manager action",
                  left: "Reconcile Tunai with physical cash alongside the Cashier",
                  right: "Track and follow up as unfinished bills",
                },
                {
                  topic: "Unit dapur aktif",
                  left: "Not a money figure, but remaining order workload",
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
