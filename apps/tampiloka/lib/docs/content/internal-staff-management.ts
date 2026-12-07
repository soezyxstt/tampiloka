/**
 * Internal track content — `staff-cms-admin` & `management-operations` (admin-gated):
 * `id` canonical, `en` mirror.
 *
 * SECURITY: key NAMES only (e.g. `ADMIN_EMAIL_ALLOWLIST`, `CLOUDFLARE_API_TOKEN`,
 * `RESEND_API_KEY`), never values. Placeholders only: `<client-slug>`, `<outlet-slug>`,
 * `<verified-email>`.
 */

import type { DocsLocale, DocsPageContent } from "../types";

/** Satu halaman `DocPage` = konten lengkap dalam dua locale (id kanonis, en cermin). */
export type DocPage = Record<DocsLocale, DocsPageContent>;

/* ========================================================================== */
/* 1. staff-cms-admin                                                          */
/* ========================================================================== */

export const staffCmsAdminPage: DocPage = {
  id: {
    slug: "staff-cms-admin",
    track: "internal",
    locale: "id",
    title: "Panduan Admin Situs `tampiloka.site`: CMS, Form Builder, SEO & Harga",
    summary:
      "Akses /admin lewat Identity tunggal, kelola konten & portofolio, Form Builder, SEO, dan SOP pembaruan harga untuk staff non-developer.",
    readingTimeMinutes: 12,
    lastUpdated: "2026-12-07",
    leadVisual: "admin-capabilities",
    sections: [
      {
        id: "akses-admin-identitas",
        heading: "Akses `/admin` lewat Identity Tunggal (`auth.tampiloka.site`)",
        blocks: [
          {
            type: "visual",
            visualId: "admin-capabilities",
            title: "Permukaan admin internal Tampiloka",
            caption:
              "Staff masuk satu kali lewat Identity di auth.tampiloka.site, lalu diarahkan ke /admin. Akses CMS berbeda dari grant Identity Internal Admin (/v1/admin/*) dan dari peran Portal klien.",
          },
          {
            type: "paragraph",
            text: "Semua staff memakai satu identitas: akun yang terdaftar dan terverifikasi emailnya di Identity (auth.tampiloka.site). Dari identitas yang sama, sesi diteruskan ke permukaan situs tampiloka.site/admin. Tidak ada akun admin terpisah per halaman — jangan membuat login khusus, meminjam akun rekan, atau membagikan sesi yang sedang masuk. Alamat email staff juga harus terdaftar pada allowlist admin situs (nama key: ADMIN_EMAIL_ALLOWLIST) agar gerbang CMS/docs terbuka; allowlist adalah daftar email di konfigurasi Cloudflare, bukan kata sandi, dan isinya tidak pernah ditulis di repo, tiket, atau chat.",
          },
          {
            type: "steps",
            title: "Masuk dan keluar dari /admin",
            steps: [
              {
                title: "Buka alamat admin resmi",
                description:
                  "Buka https://tampiloka.site/admin dari browser kerja. Bila belum masuk, browser diarahkan ke halaman login admin (tampiloka.site/admin/login).",
                code: `# Alamat resmi (bukan domain staging, bukan demo):
https://tampiloka.site/admin
https://tampiloka.site/admin/forms`,
              },
              {
                title: "Masuk lewat Identity (auth.tampiloka.site)",
                description:
                  "Pilih Masuk dengan Google dan selesaikan persetujuan di auth.tampiloka.site dengan akun staff yang emailnya terverifikasi. Setelah berhasil, Anda kembali ke /admin sebagai sesi yang sama.",
              },
              {
                title: "Pastikan masuk ke ruang kerja yang benar",
                description:
                  "Sidebar menampilkan Ringkasan (/admin) dan Formulir (/admin/forms). Bila Anda terlempar kembali ke login berulang kali, berhenti — minta operator memeriksa status allowlist dan kesehatan Identity, jangan coba berulang dengan akun berbeda.",
              },
              {
                title: "Keluar setiap selesai",
                description:
                  "Gunakan tombol Keluar pada sidebar, terutama pada perangkat bersama. Menutup tab saja bukan pengganti keluar bila sesi masih aktif di browser.",
              },
            ],
          },
          {
            type: "table",
            caption: "Peta route admin yang dipakai staff",
            headers: ["Alamat", "Isi", "Siapa yang memakai"],
            rows: [
              ["tampiloka.site/admin", "Ringkasan: daftar formulir ringkas", "Staff harian"],
              ["tampiloka.site/admin/forms", "Daftar semua formulir, cari & saring status", "Staff harian"],
              ["tampiloka.site/admin/forms/new", "Buat formulir baru", "Staff terlatih"],
              ["tampiloka.site/admin/forms/<id>/edit", "Editor formulir (pertanyaan, validasi, logo)", "Staff terlatih"],
              ["tampiloka.site/admin/forms/<id>/responses", "Jawaban & berkas prospek", "Staff tindak lanjut prospek"],
              ["tampiloka.site/admin/forms/<id>/settings", "Pengaturan & siklus hidup formulir", "Staff terlatih"],
              ["tampiloka.site/admin/login", "Masuk lewat Identity/Google", "Semua staff"],
              ["tampiloka.site/admin/oauth/consent", "Persetujuan klien MCP untuk akses formulir", "Hanya bila operator meminta"],
            ],
          },
          {
            type: "callout",
            tone: "security",
            title: "Satu identitas, beberapa gerbang — jangan dicampur",
            body: "Masuk ke /admin membuka CMS situs dan dokumentasi internal. Itu tidak otomatis membuka Identity Internal Admin di auth.tampiloka.site/v1/admin/* (berbasis grant database internal_admin_grants lewat provision:admin) dan tidak memberi peran apa pun di Portal klien (app.tampiloka.site). Bila pekerjaan Anda butuh salah satunya, minta lewat SOP akses staf pada halaman Tata Kelola Manajemen — jangan minta rekan membukakan layarnya.",
            items: [
              "Identity (auth.tampiloka.site) = siapa Anda; email terverifikasi",
              "ADMIN_EMAIL_ALLOWLIST = gerbang tambahan CMS/docs (nama key saja di dokumen)",
              "Grant provision:admin = gerbang terpisah /v1/admin/*, bukan env var",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Bila login berputar atau ditolak",
            body: "Catat waktu, alamat yang dibuka, dan pesan yang tampil (tanpa nilai secret), lalu eskalasikan ke operator. Jangan menonaktifkan pemeriksaan masuk, jangan memakai VPN/akun pribadi sebagai jalan pintas, dan jangan menguji perbaikan pada demo cafe.tampiloka.site — demo bukan cermin status produksi.",
          },
        ],
      },
      {
        id: "konten-cms-portofolio",
        heading: "Kelola Konten CMS & Portofolio/Karya",
        blocks: [
          {
            type: "paragraph",
            text: "Konten publik tampiloka.site (dan situs saudaranya temura.tampiloka.site) diperbarui sebagai paket perubahan yang utuh, bukan edit teks lepas di halaman yang sedang tayang. Staff non-developer menyiapkan materi yang sudah diperiksa — teks Indonesia dan Inggris, gambar beserta izinnya, dan tautan tujuan — lalu perubahan diterapkan lewat jalur CMS/operator yang berlaku, diperiksa pratinjaunya, baru diterbitkan. Harga tidak pernah diketik ulang bebas di halaman; harga hanya mengikuti SOP pembaruan harga pada bagian terakhir halaman ini.",
          },
          {
            type: "steps",
            title: "Alur perubahan konten untuk staff non-developer",
            steps: [
              {
                title: "Siapkan paket perubahan",
                description:
                  "Kumpulkan: judul dan ringkasan dalam dua bahasa, teks alternatif gambar, berkas gambar final, bukti izin klien untuk karya, serta tautan/CTA tujuan. Tandai kalimat yang memuat klaim harga atau janji layanan — kalimat itu wajib cocok dengan sumber harga resmi.",
              },
              {
                title: "Periksa dwi-bahasa sebelum serah",
                description:
                  "Pastikan versi Indonesia (tanpa prefix bahasa) dan Inggris (/en/...) sama-sama lengkap. Judul, deskripsi, FAQ, teks alternatif, dan data terstruktur harus diterjemahkan bersama isi, bukan ditinggalkan kosong.",
              },
              {
                title: "Serahkan ke operator/CMS dan minta pratinjau",
                description:
                  "Kirim paketnya untuk diterapkan. Perubahan pada halaman publik menyentuh kode/sumber konten situs, jadi staff tidak mengedit berkas TypeScript atau angka harga secara langsung. Periksa pratinjau pada lebar ponsel dan desktop.",
              },
              {
                title: "Terbitkan, lalu periksa halaman publik",
                description:
                  "Setelah terbit, buka halaman Indonesia dan Inggrisnya langsung di tampiloka.site, ikuti tautan CTA-nya, dan pastikan gambar serta harga yang tampil sama dengan paket yang disetujui.",
              },
            ],
          },
          {
            type: "table",
            caption: "Jenis konten publik dan yang wajib disiapkan",
            headers: ["Jenis konten", "Contoh halaman", "Wajib disiapkan staff"],
            rows: [
              ["Halaman layanan & paket", "/layanan, /paket dan /en/services, /en/pricing", "Teks ID+EN, daftar fitur, CTA konsultasi; harga mengikuti sumber tunggal"],
              ["Portofolio / karya", "/produk dan /en/work (label karya: Website, Demo calon klien, Konsep)", "Judul, ringkasan, gambar final + izin klien, jenis label yang benar"],
              ["Industri & tentang", "/industri, /tentang dan /en/industries, /en/about", "Teks ID+EN yang konsisten dengan layanan yang benar-benar ditawarkan"],
              ["Kontak & ajakan", "/contact dan /en/contact", "Tujuan tautan yang aktif; jangan ubah alamat surel publik tanpa persetujuan"],
              ["Gambar media", "Gambar halaman, OG 1200×630, teks alternatif", "Berkas final, izin, teks alternatif ID+EN; unggah lewat jalur resmi saja"],
            ],
          },
          {
            type: "checklist",
            title: "Checklist sebelum konten dinyatakan siap terbit",
            items: [
              { label: "Teks ID dan EN lengkap dan saling berkebalikan", detail: "Tidak ada halaman kembar yang kosong atau tertukar bahasa" },
              { label: "Seluruh klaim harga sama dengan sumber harga resmi", detail: "Tidak ada angka yang diketik ulang manual dari ingatan/chat" },
              { label: "Gambar final, izin klien, dan teks alternatif siap", detail: "Label karya (Website/Demo calon klien/Konsep) sesuai fakta" },
              { label: "Tautan CTA dan kontak diuji hidup", detail: "Cek pada ponsel dan desktop" },
              { label: "Meta SEO ikut diperbarui bila isi berubah besar", detail: "Lihat bagian Panduan SEO halaman ini" },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Hal yang tidak boleh dilakukan pada konten publik",
            body: "Jangan menghapus karya klien tanpa konfirmasi izin, jangan mengubah alamat publik (slug) tanpa rencana pengalihan, jangan menaikkan gambar mentah dari ponsel ke situs, dan jangan menjanjikan dukungan bahasa atau harga kunci yang belum disetujui operasional. Untuk perubahan kode, harga, dan struktur halaman, staff menyiapkan brief — operator/developer yang mengeksekusi dan memverifikasinya.",
          },
        ],
      },
      {
        id: "form-builder-prospek",
        heading: "Kelola Form Builder & Submission Prospek",
        blocks: [
          {
            type: "paragraph",
            text: "Form Builder adalah jalur resmi prospek menghubungi Tampiloka lewat formulir publik, dan /admin/forms adalah tempat staff mengelolanya. Sistem mendukung banyak tipe pertanyaan, validasi sisi server, revisi yang tidak berubah setelah terkirim, serta siklus hidup formulir: terbit, tutup, buka kembali, arsipkan, dan duplikasi. Setiap perubahan pengaturan dikirim bersama nomor versi draf — bila versi berubah oleh orang lain, sistem menolak menimpa dan menunjukkan konflik, bukan menimpa diam-diam.",
          },
          {
            type: "steps",
            title: "Membuat dan menerbitkan formulir",
            steps: [
              {
                title: "Buat formulir baru",
                description:
                  "Dari /admin/forms pilih buat baru, beri nama yang jelas bagi prospek, lalu susun pertanyaan, pilihan jawaban, dan validasi yang masuk akal (mis. wajib isi hanya untuk data yang benar-benar dibutuhkan).",
              },
              {
                title: "Periksa pratinjau terhadap mata prospek",
                description:
                  "Buka pratinjau pada ponsel dan desktop. Pastikan label, tombol, dan pesan kesalahan dapat dipahami orang awam, dan tidak ada pertanyaan yang meminta data berlebihan.",
              },
              {
                title: "Terbitkan, lalu uji satu submission uji",
                description:
                  "Terbitkan formulirnya, buka halaman publiknya, dan kirim satu jawaban uji bertanda jelas. Pastikan jawaban itu masuk ke daftar respons sebelum formulir dibagikan.",
              },
              {
                title: "Tutup atau arsipkan bila tidak dipakai",
                description:
                  "Formulir musiman atau berakhir ditutup/diarsipkan lewat pengaturannya. Pengarsipan dan penghapusan lunak selalu melalui dialog konfirmasi — baca dengan teliti karena berkas dihapus bersama formulirnya.",
              },
            ],
          },
          {
            type: "steps",
            title: "Menindaklanjuti submission prospek",
            steps: [
              {
                title: "Buka daftar respons formulir",
                description:
                  "Di /admin/forms/<id>/responses, cari dan urutkan jawaban. Label jawaban mengikuti skema revisi saat jawaban dikirim, sehingga riwayat pertanyaan lama tetap terbaca apa adanya.",
              },
              {
                title: "Hubungi prospek di luar layar ini",
                description:
                  "Tindak lanjut (telepon, surel, pesan) dilakukan dengan alat komunikasi resmi. Jangan mengubah isi jawaban asli; catat status tindak lanjut pada alat tim yang berlaku.",
              },
              {
                title: "Unduh berkas hanya bila perlu",
                description:
                  "Berkas lampiran dibuka lewat tautan unduhan berumur pendek (60 detik untuk jalur MCP; tautan unduh pada admin dibuat sesaat dan hanya setelah Anda memintanya). Anggap tautan itu rahasia: jangan diteruskan, jangan ditempel ke chat atau tiket.",
              },
              {
                title: "Arsipkan, pulihkan, atau hapus lunak dengan sadar",
                description:
                  "Respons dapat diarsipkan, dipulihkan, atau dihapus lunak. Yang dihapus lunak tidak dapat diakses di aplikasi selama masa tunggu dan menjadi kandidat hapus permanen oleh pemeliharaan harian setelah 30 hari atau lebih — selesaikan selalu ditunda oleh antrean, jangan janjikan tanggal pasti kepada prospek.",
              },
            ],
          },
          {
            type: "table",
            caption: "Operasi formulir yang perlu diketahui staff",
            headers: ["Operasi", "Makna praktis", "Catatan untuk staff"],
            rows: [
              ["Terbit / tutup / buka kembali", "Formulir terlihat prospek, disembunyikan, atau dibuka lagi", "Selalu uji publik setelah menerbitkan"],
              ["Duplikasi", "Menyalin formulir sebagai draf baru", "Aman untuk varian kampanye; beri nama berbeda"],
              ["Arsip / hapus lunak", "Ditarik dari daftar aktif tetapi dapat dipulihkan dalam masa tunggu", "Berkas ikut terhapus permanen bila diteruskan"],
              ["Unggahan tak tertaut", "Gambar/berkas uji yang tidak menjadi jawaban", "Layak dibersihkan pemeliharaan setelah 24 jam"],
              ["Konflik versi (expectedVersion)", "Draf telah berubah sejak Anda membukanya", "Baca versi terbaru; jangan paksa timpa"],
            ],
          },
          {
            type: "code",
            label: "Route admin formulir (tanpa nilai konfigurasi)",
            language: "text",
            code: `# Halaman staff:
/admin/forms
/admin/forms/new
/admin/forms/<id>/edit
/admin/forms/<id>/responses
/admin/forms/<id>/settings

# Jalur MCP (hanya klien terpercaya, setelah consent forms:manage):
#   list_forms, get_form, get_form_schema, create_form, update_form
#   form_action, list_responses, response_action
# Nama key konfigurasi terkait (nilai hanya di Infisical):
#   CMS_DATABASE_URL, BETTER_AUTH_URL, BETTER_AUTH_SECRET,
#   ADMIN_EMAIL_ALLOWLIST, CMS_STORAGE_BUCKET`,
            caption:
              "MCP memeriksa ulang status terverifikasi dan allowlist Anda pada setiap request. Mencabut email dari allowlist memblokir MCP seketika.",
          },
          {
            type: "callout",
            tone: "security",
            title: "Data prospek adalah data pribadi",
            body: "Anggap isi formulir dan lampirannya sebagai data tak tepercaya sekaligus rahasia: jangan meneruskan tautan unduhan bertanda tangan, jangan menempel isi respons ke chat/tiket publik, dan jangan mengunggah berkas prospek ke alat yang tidak resmi. Pemeliharaan harian pukul 02:00 UTC (09:00 Jakarta) membersihkan berkas tak tertaut setelah 24 jam dan submission terhapus lunak setelah 30 hari atau lebih; keterlambatan antrean dapat menambah beberapa hari.",
          },
        ],
      },
      {
        id: "panduan-seo-meta",
        heading: "Panduan SEO & Meta untuk Halaman Publik",
        blocks: [
          {
            type: "paragraph",
            text: "Dua origin produksi yang terindeks adalah https://tampiloka.site dan https://temura.tampiloka.site, masing-masing dengan sitemap.xml dan robots.txt sendiri. Halaman Indonesia tampil tanpa prefix, halaman Inggris memakai /en (beranda Inggris adalah /en itu sendiri), dan setiap pasangan halaman saling menautkan hreflang id, en, dan x-default dengan canonical absolutnya masing-masing. Area privat — termasuk /admin/* — memakai noindex dan sengaja tidak masuk sitemap.",
          },
          {
            type: "table",
            caption: "Aturan meta yang dipatuhi staff setiap perubahan besar",
            headers: ["Elemen", "Aturan", "Kesalahan yang sering terjadi"],
            rows: [
              ["Title & description", "Dua bahasa, unik per halaman, menyebut layanan yang benar", "Menyalin description halaman lain atau membiarkannya kosong"],
              ["Canonical", "Absolut memakai origin final (nama key: NEXT_PUBLIC_SITE_URL), tanpa www", "Memakai domain sementara atau URL www — canonical resmi tanpa www"],
              ["Hreflang id/en/x-default", "Setiap pasangan halaman menautkan satu sama lain", "Hanya satu bahasa yang diperbarui"],
              ["Open Graph / Twitter", "Judul, deskripsi, gambar 1200×630 yang sama untuk pasangan bahasanya", "Gambar kosong, terpotong, atau berbeda antar-bahasa"],
              ["Teks alternatif gambar", "Menggambarkan isi gambar, diterjemahkan bersama halaman", "Dibiarkan kosong atau diisi nama berkas"],
              ["Tanggal lastmod", "Hanya berubah bila isi halaman benar-benar berubah besar", "Berubah setiap deploy — diabaikan Google"],
            ],
          },
          {
            type: "steps",
            title: "Checklist SEO setelah perubahan konten besar",
            steps: [
              {
                title: "Perbarui kedua bahasa dalam satu paket",
                description:
                  "Title, description, FAQ, teks alternatif, dan data terstruktur diterjemahkan bersama isi. Bahasa pada data terstruktur (inLanguage) harus sama dengan bahasa halamannya.",
              },
              {
                title: "Periksa canonical dan hreflang pasangan",
                description:
                  "Buka halaman Indonesia dan Inggrisnya; pastikan canonical masing-masing menunjuk halamannya sendiri dan tautan bahasa timbal-balik benar.",
              },
              {
                title: "Periksa sitemap dan robots.txt",
                description:
                  "Kedua berkas harus dapat dibuka pada kedua origin. Halaman privat (/admin/*, /api/*) tetap tidak diindeks — jangan memasukkannya ke sitemap, dan jangan memblokirnya dengan Disallow karena Google tidak dapat membaca noindex pada URL yang diblokir.",
                code: `https://tampiloka.site/sitemap.xml
https://tampiloka.site/robots.txt
https://temura.tampiloka.site/sitemap.xml
https://temura.tampiloka.site/robots.txt`,
              },
              {
                title: "Uji hasil kaya bila relevan",
                description:
                  "Untuk halaman utama dan halaman kunci, gunakan Rich Results Test dan tab Page indexing di Search Console. Minta operator menjalankan verifikasi situs (verify:marketing / verify:bilingual-browser) bila perubahan menyentuh rute, canonical, atau sitemap.",
              },
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Verifikasi Search Console adalah per-origin",
            body: "Token verifikasi berbeda untuk tampiloka.site dan temura.tampiloka.site — jangan menukar nilainya. Nama variabelnya: NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION (opsional: NEXT_PUBLIC_BING_SITE_VERIFICATION, NEXT_PUBLIC_YANDEX_SITE_VERIFICATION). Staff hanya menyebut nama key-nya; nilai token hanya dipegang operator. Opsi jangka panjang adalah domain property, yang diverifikasi lewat record DNS TXT, bukan kode aplikasi.",
          },
          {
            type: "callout",
            tone: "warning",
            title: "Jangan mengarang klaim SEO",
            body: "Jangan menambahkan klaim bahwa dukungan pelanggan tersedia dalam bahasa Inggris, harga coret, atau skema terstruktur yang tidak sesuai isi halaman, hanya demi terlihat lengkap di hasil pencarian. Isi yang benar dan konsisten lebih penting daripada meta yang berlebihan.",
          },
        ],
      },
      {
        id: "sop-pembaruan-harga",
        heading: "SOP Pembaruan Paket & Harga Tanpa Merusak Halaman Publik",
        blocks: [
          {
            type: "paragraph",
            text: "Harga publik Tampiloka bersumber dari kode, bukan dari teks halaman. Harga normal ditulis sebagai nominal eksplisit dan tidak boleh diturunkan dari satu persentase diskon. Karena satu angka dapat tampil di halaman paket, kalkulator, halaman layanan, Temura, dan materi pemasaran, pembaruan harga selalu mengubah sumbernya sekali lalu diverifikasi di semua permukaan — bukan mengganti angka satu per satu di teks bebas.",
          },
          {
            type: "table",
            caption: "Sumber tunggal harga (nama berkas saja untuk staff)",
            headers: ["Bagian harga", "Sumber di kode", "Dampak bila diubah"],
            rows: [
              ["Essential, Menu/Katalog, Signature, domain, hosting, Care, fitur ekstra", "apps/tampiloka/lib/pricing.ts", "Halaman paket, kalkulator, dan total tahun"],
              ["Website cafe, commerce, booking, school, informasi", "apps/tampiloka/lib/service-pricing.mjs", "Estimasi layanan dan syarat siklus tagihan informasi"],
              ["Layanan gabungan & komponen berulang bersama", "apps/tampiloka/lib/pricing-engine.mjs", "Estimasi gabungan harus membuang komponen bersama dulu"],
              ["Identitas visual & paket fitur Temura", "packages/brand-system/src/lib/creative-pricing.mjs", "Kategori desain Temura independen dari paket fiturnya"],
            ],
          },
          {
            type: "table",
            caption: "Aturan tagihan yang tidak boleh dilanggar saat memperbarui harga",
            headers: ["Aspek", "Aturannya"],
            rows: [
              ["Siklus paket operasional", "Monthly, quarterly (bawaan saat ini), enam bulan, tahunan"],
              ["Tagihan tahunan", "10 kali tarif bulanan untuk 12 bulan layanan; diterapkan sekali setelah komponen bersama dibuang dari estimasi gabungan"],
              ["Website informasi", "Wajib enam bulan atau tahunan; invoice enam bulannya eksplisit Rp290.000 dan Rp470.000 — jangan mengalikan tarif bulanan bulat dengan enam"],
              ["Harga yang tidak ada", "Brief tidak menyediakan harga berulang normal untuk website informasi — jangan mengarang atau mencoret harga apa pun"],
              ["Care dan Care Plus", "Tetap quarterly: Rp237.000 dan Rp507.000"],
              ["Total tahun pertama vs kedua", "Tahun pertama termasuk setup + 12 bulan layanan; tahun kedua tanpa setup memakai tarif berlaku — bukan janji mengunci tarif perpanjangan"],
              ["Yang tetap di luar harga", "Domain, pajak yang berlaku, perangkat keras, biaya transaksi, dan pekerjaan kustom sesuai keterangan masing-masing"],
            ],
          },
          {
            type: "steps",
            title: "SOP pembaruan harga (staff menyiapkan, operator mengeksekusi)",
            steps: [
              {
                title: "Terima brief harga yang disetujui",
                description:
                  "Perubahan berangkat dari brief harga yang disetujui tertulis (mis. pembaruan November 2026), bukan dari pesan chat lepas. Catat nominal normalnya per paket, bukan persen diskonnya.",
              },
              {
                title: "Operator mengubah sumber tunggalnya",
                description:
                  "Hanya berkas sumber pada tabel di atas yang diubah. Alias publik family=toko dan family=pendidikan tetap terhubung ke commerce dan school; identitas paket yang sudah ada (termasuk tier admin Temura) tidak diganti namanya.",
              },
              {
                title: "Verifikasi angka di kedua bahasa",
                description:
                  "Periksa nominal tampil, invoice aktual, total tahun pertama dan kedua, tautan tersimpan (schema v2 dengan billingCycle; tautan v1 tetap terbaca), pada kedua bahasa dan layar sempit. Pemilihan paket tetap mengarah ke konsultasi.",
                code: `# Verifikasi yang dijalankan operator sebelum rilis:
pnpm --filter @tampiloka/web typecheck
pnpm --filter @tampiloka/web lint
pnpm --filter @tampiloka/web build
# Dengan situs berjalan:
pnpm --filter @tampiloka/web verify:pricing`,
              },
              {
                title: "Terbitkan terpantau dan periksa permukaan publik",
                description:
                  "Setelah deploy, buka /paket dan /en/pricing, kalkulatornya, serta halaman Temura terkait. Pemasaran, SEO, dan gambaran paket Tampiloka berbagi harga yang sama — bila satu permukaan berbeda, anggap rilis belum selesai.",
              },
              {
                title: "Bila salah, kembalikan lewat jalur rilis",
                description:
                  "Jangan menambal angka langsung di teks halaman sebagai perbaikan cepat. Kembalikan perubahan sumbernya lewat proses rilis yang sama dan verifikasi ulang, agar semua permukaan kembali konsisten.",
              },
            ],
          },
          {
            type: "checklist",
            title: "Go / no-go sebelum harga baru dinyatakan berlaku",
            items: [
              { label: "Brief harga disetujui tertulis menjadi dasar perubahan", detail: "Bukan dari ingatan atau satu pesan chat" },
              { label: "Hanya sumber tunggal yang diubah", detail: "pricing.ts / service-pricing.mjs / pricing-engine.mjs / creative-pricing.mjs" },
              { label: "Nominal normal eksplisit, tanpa harga coret karangan", detail: "Khususnya untuk website informasi" },
              { label: "Total tahun 1 dan tahun 2 diperiksa di kedua bahasa", detail: "Termasuk kalkulator dan estimasi gabungan" },
              { label: "Permukaan publik diperiksa pasca-deploy", detail: "/paket, /en/pricing, dan halaman Temura terkait" },
            ],
          },
          {
            type: "cards",
            columns: 2,
            items: [
              {
                title: "Provisioning Operator",
                description: "Dua sistem admin yang berbeda dan cara memberi/mencabut akses CMS serta Identity.",
                href: "/docs/internal/operator-provisioning",
                icon: "shield-check",
              },
              {
                title: "Manajemen Secret Infisical & GitHub Sync",
                description: "Struktur folder Infisical dan aturan nama key tanpa nilai.",
                href: "/docs/internal/infisical-github-sync",
                icon: "key-round",
              },
            ],
          },
        ],
      },
    ],
  },
  en: {
    slug: "staff-cms-admin",
    track: "internal",
    locale: "en",
    title: "Site Admin Guide for `tampiloka.site`: CMS, Form Builder, SEO & Pricing",
    summary:
      "Access /admin through single Identity, manage content & portfolio, Form Builder, SEO, and the pricing update SOP for non-developer staff.",
    readingTimeMinutes: 12,
    lastUpdated: "2026-12-07",
    leadVisual: "admin-capabilities",
    sections: [
      {
        id: "akses-admin-identitas",
        heading: "Accessing `/admin` Through Single Identity (`auth.tampiloka.site`)",
        blocks: [
          {
            type: "visual",
            visualId: "admin-capabilities",
            title: "Tampiloka's internal admin surfaces",
            caption:
              "Staff sign in once through Identity at auth.tampiloka.site, then land in /admin. CMS access differs from Identity Internal Admin grants (/v1/admin/*) and from client Portal roles.",
          },
          {
            type: "paragraph",
            text: "Every staff member uses one identity: an account registered at Identity (auth.tampiloka.site) with a verified email. From that same identity, the session carries over to the tampiloka.site/admin surface. There is no separate admin account per page — never create a special login, borrow a colleague's account, or share a signed-in session. The staff email must also be on the site admin allowlist (key name: ADMIN_EMAIL_ALLOWLIST) for the CMS/docs gate to open; the allowlist is an email list in Cloudflare configuration, not a password, and its contents are never written into repos, tickets, or chat.",
          },
          {
            type: "steps",
            title: "Signing in to and out of /admin",
            steps: [
              {
                title: "Open the official admin address",
                description:
                  "Open https://tampiloka.site/admin from your work browser. If you are not signed in, the browser redirects to the admin login page (tampiloka.site/admin/login).",
                code: `# Official addresses (not staging, not the demo):
https://tampiloka.site/admin
https://tampiloka.site/admin/forms`,
              },
              {
                title: "Sign in through Identity (auth.tampiloka.site)",
                description:
                  "Choose Sign in with Google and complete consent at auth.tampiloka.site with your staff account whose email is verified. On success you return to /admin under the same session.",
              },
              {
                title: "Confirm you landed in the right workspace",
                description:
                  "The sidebar shows Overview (/admin) and Forms (/admin/forms). If you keep being bounced back to login, stop — ask an operator to check allowlist status and Identity health instead of retrying with different accounts.",
              },
              {
                title: "Sign out when finished",
                description:
                  "Use the Sign out button in the sidebar, especially on shared devices. Closing the tab alone is not a substitute while the browser session is still active.",
              },
            ],
          },
          {
            type: "table",
            caption: "Admin routes staff use",
            headers: ["Address", "Contents", "Who uses it"],
            rows: [
              ["tampiloka.site/admin", "Overview: summary form list", "Daily staff"],
              ["tampiloka.site/admin/forms", "All forms; search & status filter", "Daily staff"],
              ["tampiloka.site/admin/forms/new", "Create a new form", "Trained staff"],
              ["tampiloka.site/admin/forms/<id>/edit", "Form editor (questions, validation, logo)", "Trained staff"],
              ["tampiloka.site/admin/forms/<id>/responses", "Prospect answers & files", "Prospect follow-up staff"],
              ["tampiloka.site/admin/forms/<id>/settings", "Form settings & lifecycle", "Trained staff"],
              ["tampiloka.site/admin/login", "Sign in through Identity/Google", "All staff"],
              ["tampiloka.site/admin/oauth/consent", "MCP client consent for form access", "Only when an operator asks"],
            ],
          },
          {
            type: "callout",
            tone: "security",
            title: "One identity, several gates — don't mix them up",
            body: "Signing in to /admin opens the site CMS and internal documentation. It does not automatically open the Identity Internal Admin at auth.tampiloka.site/v1/admin/* (database-backed internal_admin_grants via provision:admin) and grants no role at all in the client Portal (app.tampiloka.site). If your work needs either, request it through the staff-access SOP on the Management Governance page — never ask a colleague to open their screen for you.",
            items: [
              "Identity (auth.tampiloka.site) = who you are; verified email",
              "ADMIN_EMAIL_ALLOWLIST = extra CMS/docs gate (key name only in docs)",
              "provision:admin grants = separate gate for /v1/admin/*, not an env var",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "If sign-in loops or is rejected",
            body: "Record the time, the address you opened, and the message shown (no secret values), then escalate to an operator. Never disable sign-in checks, never use a personal account or VPN as a shortcut, and never test fixes on the cafe.tampiloka.site demo — the demo does not mirror production status.",
          },
        ],
      },
      {
        id: "konten-cms-portofolio",
        heading: "Managing CMS Content & Portfolio/Work",
        blocks: [
          {
            type: "paragraph",
            text: "Public content on tampiloka.site (and its sibling temura.tampiloka.site) is updated as one complete change package, not as loose text edits on the live page. Non-developer staff prepare reviewed material — Indonesian and English text, images with their permissions, and destination links — then the change is applied through the applicable CMS/operator path, previewed, and only then published. Prices are never retyped freely into pages; pricing always follows the pricing-update SOP in the last section of this page.",
          },
          {
            type: "steps",
            title: "Content change workflow for non-developer staff",
            steps: [
              {
                title: "Prepare the change package",
                description:
                  "Gather: titles and summaries in both languages, image alt text, final image files, client permission evidence for work items, and CTA/destination links. Flag any sentence carrying a price claim or service promise — it must match the official pricing source.",
              },
              {
                title: "Check both languages before submitting",
                description:
                  "Make sure the Indonesian version (no language prefix) and the English version (/en/...) are both complete. Titles, descriptions, FAQs, alt text, and structured data are translated together with the content, never left blank.",
              },
              {
                title: "Hand it to the operator/CMS and request a preview",
                description:
                  "Submit the package for application. Public-page changes touch site code/content sources, so staff do not edit TypeScript files or price figures directly. Review the preview at mobile and desktop widths.",
              },
              {
                title: "Publish, then inspect the public page",
                description:
                  "After publishing, open the Indonesian and English pages directly on tampiloka.site, follow their CTAs, and confirm the displayed images and prices match the approved package.",
              },
            ],
          },
          {
            type: "table",
            caption: "Public content types and what staff must prepare",
            headers: ["Content type", "Example pages", "Staff must prepare"],
            rows: [
              ["Services & packages pages", "/layanan, /paket and /en/services, /en/pricing", "ID+EN text, feature lists, consultation CTA; prices from the single source"],
              ["Portfolio / work", "/produk and /en/work (work labels: Website, Prospect demo, Concept)", "Title, summary, final images + client permission, correct label"],
              ["Industries & about", "/industri, /tentang and /en/industries, /en/about", "ID+EN text consistent with services actually offered"],
              ["Contact & calls to action", "/contact and /en/contact", "Working destination links; never change the public email without approval"],
              ["Media images", "Page images, OG 1200×630, alt text", "Final files, permission, ID+EN alt text; official upload path only"],
            ],
          },
          {
            type: "checklist",
            title: "Checklist before content is ready to publish",
            items: [
              { label: "ID and EN text complete and reciprocal", detail: "No empty or language-swapped twin page" },
              { label: "Every price claim matches the official pricing source", detail: "No figure retyped from memory/chat" },
              { label: "Final images, client permission, and alt text ready", detail: "Work label (Website/Prospect demo/Concept) is factual" },
              { label: "CTA and contact links tested live", detail: "Check on mobile and desktop" },
              { label: "SEO meta updated when content changed materially", detail: "See the SEO guide section of this page" },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Never do these to public content",
            body: "Never delete a client's work without permission confirmation, change a public address (slug) without a redirect plan, upload raw phone photos to the site, or promise language support or locked-in prices that operations has not approved. For code, pricing, and page-structure changes, staff prepare the brief — an operator/developer executes and verifies it.",
          },
        ],
      },
      {
        id: "form-builder-prospek",
        heading: "Managing the Form Builder & Prospect Submissions",
        blocks: [
          {
            type: "paragraph",
            text: "The Form Builder is the official path for prospects to contact Tampiloka through public forms, and /admin/forms is where staff manage them. The system supports many question types, server-side validation, immutable revisions after submission, and a form lifecycle: publish, close, reopen, archive, and duplicate. Every settings change is sent with the draft version number — if someone else changed the draft meanwhile, the system refuses to overwrite and shows the conflict instead of silently overwriting.",
          },
          {
            type: "steps",
            title: "Creating and publishing a form",
            steps: [
              {
                title: "Create a new form",
                description:
                  "From /admin/forms create a new form, give it a prospect-clear name, then arrange questions, answer choices, and sensible validation (e.g. required fields only for data genuinely needed).",
              },
              {
                title: "Preview it through a prospect's eyes",
                description:
                  "Open the preview on mobile and desktop. Make sure labels, buttons, and error messages are understandable to laypeople, and no question asks for excessive data.",
              },
              {
                title: "Publish, then submit one test response",
                description:
                  "Publish the form, open its public page, and submit one clearly marked test answer. Confirm it appears in the responses list before sharing the form.",
              },
              {
                title: "Close or archive when no longer used",
                description:
                  "Seasonal or finished forms are closed/archived from their settings. Archiving and soft deletion always go through a confirmation dialog — read carefully, because files are deleted together with their form.",
              },
            ],
          },
          {
            type: "steps",
            title: "Following up prospect submissions",
            steps: [
              {
                title: "Open the form's responses list",
                description:
                  "At /admin/forms/<id>/responses, search and sort answers. Answer labels follow the revision schema at submission time, so historical questions stay readable exactly as they were.",
              },
              {
                title: "Contact the prospect outside this screen",
                description:
                  "Follow-up (phone, email, message) happens with official communication tools. Never edit the original answer content; record follow-up status in the applicable team tool.",
              },
              {
                title: "Download attachments only when needed",
                description:
                  "Attachments open through short-lived download links (60 seconds on the MCP path; admin download links are minted on request only). Treat such links as secrets: never forward them or paste them into chat or tickets.",
              },
              {
                title: "Archive, restore, or soft-delete deliberately",
                description:
                  "Responses can be archived, restored, or soft-deleted. Soft-deleted responses are inaccessible in the app during the waiting period and become eligible for permanent deletion by daily maintenance after 30+ days — completion routinely slips with backlogs, so never promise prospects an exact date.",
              },
            ],
          },
          {
            type: "table",
            caption: "Form operations staff should know",
            headers: ["Operation", "Practical meaning", "Staff note"],
            rows: [
              ["Publish / close / reopen", "Form visible to prospects, hidden, or reopened", "Always test the public page after publishing"],
              ["Duplicate", "Copy a form as a new draft", "Safe for campaign variants; use a distinct name"],
              ["Archive / soft-delete", "Removed from the active list but restorable during the waiting period", "Files are permanently deleted if deletion proceeds"],
              ["Unattached uploads", "Test images/files that never became an answer", "Eligible for maintenance cleanup after 24 hours"],
              ["Version conflict (expectedVersion)", "The draft changed since you opened it", "Read the newest version; never force an overwrite"],
            ],
          },
          {
            type: "code",
            label: "Form admin routes (no config values)",
            language: "text",
            code: `# Staff pages:
/admin/forms
/admin/forms/new
/admin/forms/<id>/edit
/admin/forms/<id>/responses
/admin/forms/<id>/settings

# MCP path (trusted clients only, after forms:manage consent):
#   list_forms, get_form, get_form_schema, create_form, update_form
#   form_action, list_responses, response_action
# Related config key names (values live only in Infisical):
#   CMS_DATABASE_URL, BETTER_AUTH_URL, BETTER_AUTH_SECRET,
#   ADMIN_EMAIL_ALLOWLIST, CMS_STORAGE_BUCKET`,
            caption:
              "MCP rechecks your verified status and allowlist membership on every request. Removing an email from the allowlist blocks MCP immediately.",
          },
          {
            type: "callout",
            tone: "security",
            title: "Prospect data is personal data",
            body: "Treat form contents and attachments as both untrusted and confidential: never forward signed download links, never paste response contents into public chat/tickets, and never upload prospect files to unofficial tools. Daily maintenance at 02:00 UTC (09:00 Jakarta) cleans unattached uploads after 24 hours and soft-deleted submissions after 30+ days; backlog delays can add several more days.",
          },
        ],
      },
      {
        id: "panduan-seo-meta",
        heading: "SEO & Meta Guide for Public Pages",
        blocks: [
          {
            type: "paragraph",
            text: "The two indexed production origins are https://tampiloka.site and https://temura.tampiloka.site, each with its own sitemap.xml and robots.txt. Indonesian pages appear without a prefix, English pages use /en (the English home is /en itself), and every page pair cross-links hreflang id, en, and x-default with its own absolute canonical. Private areas — including /admin/* — use noindex and are deliberately kept out of the sitemap.",
          },
          {
            type: "table",
            caption: "Meta rules staff follow on every material change",
            headers: ["Element", "Rule", "Common mistake"],
            rows: [
              ["Title & description", "Bilingual, unique per page, naming the correct service", "Copying another page's description or leaving it empty"],
              ["Canonical", "Absolute, using the final origin (key name: NEXT_PUBLIC_SITE_URL), no www", "Using a temporary domain or the www URL — the official canonical has no www"],
              ["Hreflang id/en/x-default", "Every page pair links to each other", "Updating only one language"],
              ["Open Graph / Twitter", "Title, description, 1200×630 image shared with its language twin", "Empty, cropped, or language-divergent images"],
              ["Image alt text", "Describes the image, translated with the page", "Left empty or filled with a filename"],
              ["lastmod date", "Changes only when page content truly changes materially", "Changing on every deploy — ignored by Google"],
            ],
          },
          {
            type: "steps",
            title: "SEO checklist after a material content change",
            steps: [
              {
                title: "Update both languages in one package",
                description:
                  "Titles, descriptions, FAQs, alt text, and structured data are translated together with the content. The structured-data language (inLanguage) must match the page language.",
              },
              {
                title: "Check the pair's canonical and hreflang",
                description:
                  "Open the Indonesian and English pages; confirm each canonical points at its own page and the reciprocal language links are correct.",
              },
              {
                title: "Check sitemap and robots.txt",
                description:
                  "Both files must open on both origins. Private pages (/admin/*, /api/*) stay unindexed — never add them to the sitemap, and never block them with Disallow because Google cannot read noindex on a blocked URL.",
                code: `https://tampiloka.site/sitemap.xml
https://tampiloka.site/robots.txt
https://temura.tampiloka.site/sitemap.xml
https://temura.tampiloka.site/robots.txt`,
              },
              {
                title: "Use rich-results testing where relevant",
                description:
                  "For the home page and key pages, use the Rich Results Test and the Page indexing tab in Search Console. Ask an operator to run site verification (verify:marketing / verify:bilingual-browser) when a change touches routes, canonicals, or the sitemap.",
              },
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Search Console verification is per-origin",
            body: "Verification tokens differ for tampiloka.site and temura.tampiloka.site — never swap their values. Variable names: NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION (optional: NEXT_PUBLIC_BING_SITE_VERIFICATION, NEXT_PUBLIC_YANDEX_SITE_VERIFICATION). Staff mention key names only; token values stay with operators. The long-term option is a domain property, verified via a DNS TXT record rather than app code.",
          },
          {
            type: "callout",
            tone: "warning",
            title: "Never invent SEO claims",
            body: "Never add claims that customer support is available in English, strikethrough prices, or structured data that does not match page content, just to look complete in search results. Correct, consistent content beats excessive meta.",
          },
        ],
      },
      {
        id: "sop-pembaruan-harga",
        heading: "Pricing & Package Update SOP Without Breaking Public Pages",
        blocks: [
          {
            type: "paragraph",
            text: "Tampiloka's public prices live in code, not in page text. Normal prices are explicit amounts and must never be derived from a single discount percentage. Because one figure can appear on the packages page, the calculator, service pages, Temura, and marketing material, a price update changes its source once and is then verified on every surface — never by patching figures one by one into free text.",
          },
          {
            type: "table",
            caption: "Single pricing sources (filenames only, for staff)",
            headers: ["Price area", "Code source", "Impact when changed"],
            rows: [
              ["Essential, Menu/Catalog, Signature, domains, hosting, Care, extra features", "apps/tampiloka/lib/pricing.ts", "Packages page, calculator, and yearly totals"],
              ["Cafe, commerce, booking, school, information websites", "apps/tampiloka/lib/service-pricing.mjs", "Service estimates and information-site billing-cycle rules"],
              ["Combined services & shared recurring components", "apps/tampiloka/lib/pricing-engine.mjs", "Combined estimates must remove shared components first"],
              ["Visual identity & Temura feature packages", "packages/brand-system/src/lib/creative-pricing.mjs", "Temura design categories are independent of its feature packages"],
            ],
          },
          {
            type: "table",
            caption: "Billing rules that price updates must never break",
            headers: ["Aspect", "Rule"],
            rows: [
              ["Operational plan cycles", "Monthly, quarterly (current default), six-month, and annual"],
              ["Annual billing", "10 monthly rates for 12 months of service; applied once, after shared recurring components are removed from a combined estimate"],
              ["Information websites", "Six-month or annual billing required; their six-month invoices are explicitly Rp290,000 and Rp470,000 — never multiply a rounded monthly reference by six"],
              ["Prices that do not exist", "The brief provides no normal recurring price for information websites — never invent or strikethrough one"],
              ["Care and Care Plus", "Remain quarterly: Rp237,000 and Rp507,000"],
              ["First-year vs second-year totals", "Year one includes setup + 12 months of service; year two excludes setup and uses current rates — not a promise to lock renewal rates"],
              ["Always excluded as stated", "Domains, applicable taxes, hardware, transaction fees, and custom work retain their stated exclusions"],
            ],
          },
          {
            type: "steps",
            title: "Price update SOP (staff prepares, operators execute)",
            steps: [
              {
                title: "Receive an approved pricing brief",
                description:
                  "Changes start from an approved written pricing brief (e.g. the November 2026 update), not from a stray chat message. Record normal amounts per package, not discount percentages.",
              },
              {
                title: "An operator changes the single source",
                description:
                  "Only the source files in the table above change. Public aliases family=toko and family=pendidikan keep resolving to commerce and school; existing package identifiers (including Temura admin tiers) are never renamed.",
              },
              {
                title: "Verify figures in both languages",
                description:
                  "Check displayed amounts, actual invoices, first- and second-year totals, and saved links (schema v2 with billingCycle; v1 links stay readable), in both languages and on narrow screens. Package selection still leads to consultation.",
                code: `# Verification an operator runs before release:
pnpm --filter @tampiloka/web typecheck
pnpm --filter @tampiloka/web lint
pnpm --filter @tampiloka/web build
# With the site running:
pnpm --filter @tampiloka/web verify:pricing`,
              },
              {
                title: "Release monitored, then inspect public surfaces",
                description:
                  "After deploy, open /paket and /en/pricing, its calculator, and the related Temura pages. Marketing, SEO, and Tampiloka's package overview share the same prices — if one surface differs, the release is not finished.",
              },
              {
                title: "If wrong, roll back through the release path",
                description:
                  "Never patch figures directly into page text as a quick fix. Revert the source change through the same release process and re-verify, so every surface is consistent again.",
              },
            ],
          },
          {
            type: "checklist",
            title: "Go / no-go before new prices take effect",
            items: [
              { label: "Approved written pricing brief is the basis", detail: "Not from memory or a single chat message" },
              { label: "Only the single sources changed", detail: "pricing.ts / service-pricing.mjs / pricing-engine.mjs / creative-pricing.mjs" },
              { label: "Explicit normal amounts, no invented strikethroughs", detail: "Especially for information websites" },
              { label: "Year-1 and year-2 totals checked in both languages", detail: "Including the calculator and combined estimates" },
              { label: "Public surfaces inspected after deploy", detail: "/paket, /en/pricing, and related Temura pages" },
            ],
          },
          {
            type: "cards",
            columns: 2,
            items: [
              {
                title: "Operator Provisioning",
                description: "The two separate admin systems and how to grant/revoke CMS and Identity access.",
                href: "/docs/internal/operator-provisioning",
                icon: "shield-check",
              },
              {
                title: "Infisical Secrets & GitHub Sync",
                description: "The Infisical folder structure and the key-names-only rule.",
                href: "/docs/internal/infisical-github-sync",
                icon: "key-round",
              },
            ],
          },
        ],
      },
    ],
  },
};

/* ========================================================================== */
/* 2. management-operations                                                    */
/* ========================================================================== */

export const managementOperationsPage: DocPage = {
  id: {
    slug: "management-operations",
    track: "internal",
    locale: "id",
    title: "Tata Kelola Manajemen, Approval Go-Live, Biaya, Support SLA & Akses Staf",
    summary:
      "Inventaris vendor, ambang upgrade Cloudflare Workers, sign-off go-live klien, SLA support, dan SOP Joiner/Mover/Leaver keamanan akun.",
    readingTimeMinutes: 13,
    lastUpdated: "2026-12-07",
    leadVisual: "incident-decision-tree",
    sections: [
      {
        id: "inventaris-vendor",
        heading: "Inventaris Vendor & Tanggung Jawab Akun",
        blocks: [
          {
            type: "paragraph",
            text: "Akun vendor adalah akun perusahaan, dijaga dengan MFA dan dimiliki peran — bukan atas nama pribadi yang bisa dibawa keluar. Setiap baris di bawah menyebut untuk apa vendor dipakai, siapa peran pemilik akunnya, dan apa yang tidak boleh dibagikan. Nilai secret tidak pernah disebut di dokumen ini: hanya nama key (mis. CLOUDFLARE_API_TOKEN, RESEND_API_KEY, GOOGLE_CLIENT_SECRET) yang boleh muncul di tiket dan chat.",
          },
          {
            type: "table",
            caption: "Inventaris vendor produksi dan tanggung jawab akun",
            headers: ["Vendor", "Dipakai untuk", "Pemilik akun (peran)", "Batas keras"],
            rows: [
              [
                "Cloudflare",
                "Workers di tampiloka.site, temura.tampiloka.site, auth.tampiloka.site, app.tampiloka.site, dan per-klien; DNS zona tampiloka.site; R2 & KV",
                "Pemilik billing akun + operator deploy",
                "Token per permukaan (nama: CLOUDFLARE_API_TOKEN), ter-scope zona tampiloka.site; jangan satu token untuk semua permukaan",
              ],
              [
                "Turso",
                "DB identitas tampiloka-prd-identity; satu DB POS per outlet (tl-pos-prd-<client>-<outlet>) grup prod",
                "Operator provisioning + pemilik billing",
                "Token per database (nama: DATABASE_AUTH_TOKEN, TAMPILOKA_TURSO_DATABASE_CREDENTIALS); group prod bukan org ZYX Academy",
              ],
              [
                "Infisical",
                "Sumber kebenaran semua secret: folder /platform, /identity, /portal, /native, /clients/<client>/<outlet> ({vars,secrets})",
                "Security/operator yang ditunjuk",
                "Nilai hanya di Infisical; dua key operator-only (TAMPILOKA_TURSO_PLATFORM_TOKEN, TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN) tidak pernah ke GitHub",
              ],
              [
                "Resend",
                "Email transaksional: verifikasi email & reset password Identity",
                "Operator Identity + pemilik billing",
                "Domain tampiloka.site wajib Verified (SPF/DKIM/DMARC, DNS-only); API key Sending only (nama: RESEND_API_KEY)",
              ],
              [
                "Google Cloud",
                "OAuth sign-in Google (project tampiloka): consent External, client web prod terpisah dari staging",
                "Operator Identity + pemilik proyek GCP",
                "Scope minimal openid/profile/email; redirect https://auth.tampiloka.site/api/auth/callback/google; client secret hanya nama key-nya (GOOGLE_CLIENT_SECRET)",
              ],
            ],
          },
          {
            type: "callout",
            tone: "security",
            title: "Aturan akun vendor untuk manajemen",
            body: "Setiap akun vendor produksi wajib memiliki MFA, minimal dua pemegang akses pemulihan, dan pemilik peran yang bernama. Token deploy dibuat per permukaan dengan scope sesedikit mungkin, disimpan hanya di environment GitHub produksi dan salinan operator di Infisical, lalu dicabut bila pemiliknya berganti peran. Akun demo (mis. token TURSO_BOOKING_AUTH_TOKEN untuk demo) tidak pernah disalin ke produksi klien.",
            items: [
              "Cloudflare: token per permukaan, zona tampiloka.site saja",
              "Turso: satu token per database outlet; receipt provisioning tidak diedit manual",
              "Infisical: sumber kebenaran; GitHub hanya salinan deploy",
              "Resend: tanpa domain Verified, email verifikasi/reset tidak terkirim",
              "Google: publish hanya setelah halaman privacy & terms benar-benar live",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Nama key yang sering disalahartikan manajemen",
            body: "GOOGLE_SIGN_IN_ENABLED=false mematikan sign-in Google sepenuhnya walau kredensial lama masih ada — jangan menyalakannya untuk menguji tanpa persetujuan. EMAIL_FROM (var di /identity/vars) harus memakai domain yang sudah terverifikasi Resend. Bila manajemen membutuhkan bukti, yang dibagikan adalah status (Verified, tanggal rotasi, nama key), bukan nilai secret.",
          },
        ],
      },
      {
        id: "ambang-kapasitas-biaya",
        heading: "Ambang Kapasitas & Biaya per Outlet: Kapan Upgrade Workers Free ke Paid",
        blocks: [
          {
            type: "paragraph",
            text: "Benchmark staging 6 Desember 2026 menunjukkan staging stabil pada beban berbatas yang diuji: 206 request, tanpa 5xx/429/timeout, seluruh tier GET berhasil, dan median datar hingga konkurensi 15. Artinya, konkurensi bukan alasan upgrade. Pemicu upgrade yang sesungguhnya adalah volume request harian, waktu CPU per invocation, dan jumlah subrequest — bukan latensi Turso yang lambat, yang tidak diperbaiki oleh paket berbayar.",
          },
          {
            type: "table",
            caption: "Batas Workers Free vs Paid dan posisi outlet pada benchmark",
            headers: ["Batas", "Workers Free", "Workers Paid", "Makna untuk outlet"],
            rows: [
              ["CPU per invocation", "10 ms", "Hingga 30 detik", "Error 1102 / CPU p95 memandu keputusan; latensi dinding bukan CPU"],
              ["Subrequest per invocation", "50", "1.000", "Termasuk panggilan Identity, Turso, R2; audit pola kueri per baris (N+1)"],
              ["Request per hari", "100.000", "10 juta+", "Pemicu utama: kehabisan kuota = semua request gagal sampai reset UTC"],
              ["Benchmark 2026-12-06", "206 request staging, 0 gagal", "Tidak diperlukan pada skala itu", "Deployment p50 ~370–400 ms, p95 ~1 detik — ekor Turso, bukan saturasi CPU"],
            ],
          },
          {
            type: "table",
            caption: "Pemicu upgrade ke Paid (salah satu cukup)",
            headers: ["Pemicu", "Ambang", "Perhitungan kasar per outlet"],
            rows: [
              ["Volume harian", "Forecast >60.000 request/hari (rata-rata 7 hari) atau satu hari puncak >80.000", "Polling snapshot tiap 5 detik selama 12 jam = 8.640/terminal/hari; 10 terminal ≈ 86.000 — kuota habis hanya dari polling"],
              ["CPU", "Error 1102 muncul, atau CPU p95 dashboard >8 ms/invocation pada worker produksi mana pun", "Runbook: >70% batas Free = alarm P2; >85% saat jam puncak = upgrade"],
              ["Subrequest", "Invokasi rutin >40 subrequest, atau desain membutuhkan >50", "Rantai deployment saat ini kecil (binding + beberapa kueri Turso) dan nyaman di bawah 50"],
              ["Fitur", "Realtime (Durable Objects/Queues), pekerjaan panjang, atau volume cron di luar cakupan Free", "Paid adalah wilayah fitur ini tanpa memandang angka volume"],
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Yang BUKAN pemicu upgrade: ekor Turso ~1 detik",
            body: "Pada benchmark, median API lewat rantai deployment ~370–400 ms (p50 auth /ready ~200 ms) dengan p95 ~1 detik yang sudah ada sejak konkurensi 1 — itu biaya I/O berurutan (region Turso jauh, koneksi baru, kueri berurutan), dan Workers Paid tidak mempersingkatnya. Perbaiki langsung: dekatkan region DB dengan colo Worker, gabungkan kueri kesiapan menjadi satu batch, pakai ulang koneksi, dan cache respons /deployment dan /ready 5–30 detik. Ulangi pengukuran sebelum menyimpulkan paket penyebabnya.",
          },
          {
            type: "steps",
            title: "Cara manajemen memutuskan biaya per outlet",
            steps: [
              {
                title: "Hitung request per outlet per hari",
                description:
                  "Terminal × interval polling + pesanan × ±30 panggilan + auth/statis. Outlet transaksional murni (±1.000 pesanan/hari ≈ 30.000 request) masih muat di Free; terminal polling dan jumlah cabang yang menentukan.",
              },
              {
                title: "Pasang alarm sebelum kuota habis",
                description:
                  "Alarm volume harian pada 50.000 / 75.000 / 90.000 request, CPU-ms persentil, dan jumlah subrequest per Worker. Kekurangan kuota bersifat gagal total, bukan throttling halus.",
              },
              {
                title: "Kumpulkan bukti 7–30 hari",
                description:
                  "Ambil CPU p95, subrequest, dan error rate per hostname dari Workers Analytics. Angka CPU tidak dapat dibuktikan dari latensi black-box — jangan memutuskan dari rasa lambat di layar.",
              },
              {
                title: "Persetujuan pemilik billing, lalu verifikasi",
                description:
                  "Perubahan paket adalah perubahan akun yang butuh persetujuan pemilik billing (biaya paket dibagikan lintas worker akun; catat outlet pemicunya di tiket). Setelah upgrade: verifikasi /health, /api/v1/deployment, /ready, dan satu transaksi uji; pantau 24 jam. Bila tidak membaik, masalahnya bukan paket.",
              },
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Catatan biaya untuk manajemen",
            body: "Strukturnya per outlet: satu DB Turso POS dan satu bucket R2 privat per outlet, jadi biaya infrastruktur tumbuh mengikuti jumlah outlet aktif. Verifikasi harga paket di dashboard Cloudflare saat pembelian — dokumen ini hanya menetapkan ambang teknis pemicunya. Outlet berbayar dengan SLA, banyak cabang, atau jam operasional panjang dievaluasi proaktif, bukan menunggu insiden jam makan.",
          },
        ],
      },
      {
        id: "approval-go-live",
        heading: "Checklist Approval & Sign-Off Go-Live Klien",
        blocks: [
          {
            type: "visual",
            visualId: "onboarding-pipeline",
            title: "Pipeline onboarding menuju go-live",
            caption:
              "Dari dry-run provisioning sampai verified: true. Tanpa sign-off pada gerbangnya, tidak ada yang menyentuh produksi.",
          },
          {
            type: "paragraph",
            text: "Go-live klien bukan satu tombol melainkan rangkaian gerbang keputusan. Manajemen menyetujui gerbangnya, operator mengeksekusinya, dan klien menandatangani hasil akhirnya. Urutan yang disarankan blueprint produksi: putuskan pola hostname, kunci gerbang review dulu, baru provisioning dan deploy — agar tidak ada deploy yang lolos tanpa persetujuan di tengah jalan.",
          },
          {
            type: "table",
            caption: "Gerbang persetujuan sebelum produksi",
            headers: ["Gerbang", "Keputusan yang disetujui", "Bukti lolos"],
            rows: [
              ["D1 — Pola hostname klien", "<client>.clients.tampiloka.site (disarankan) atau <client>.tampiloka.site dengan denylist label terlarang", "Suffix domain Identity terkonfirmasi tertulis"],
              ["G2 — Governance GitHub", "Reviewer wajib + kebijakan branch main-only pada environment produksi; proteksi main di semua repo", "Tidak ada lagi deploy produksi tanpa reviewer"],
              ["G0 — Akses Infisical prod", "Menyentuh environment prod (baca/tulis) termasuk membuat folder & key baru", "Persetujuan eksplisit tercatat sebelum akses"],
              ["G3 — Turso prod", "Membuat group prod, DB identitas prod, dan DB per-klien (bukan org ZYX Academy)", "Org/group terverifikasi; DB terisolasi per outlet"],
              ["G4 — Token Cloudflare & R2", "Menerbitkan token ter-scope per permukaan dan bucket privat per outlet", "Token ter-scope zona tampiloka.site; bucket privat"],
              ["G5 — Publish Google OAuth", "Consent screen Testing ke Production + GOOGLE_SIGN_IN_ENABLED=true", "Halaman privacy & terms live; scope minimal; diterbitkan"],
              ["G6 — Deploy live pertama", "Deploy pertama tiap permukaan dan deploy pertama tiap klien (DNS/custom domain)", "verified: true, /health sehat, callback OAuth benar, snapshot staf benar"],
            ],
          },
          {
            type: "checklist",
            title: "Sign-off akhir go-live klien (ditandatangani sebelum serah terima)",
            items: [
              { label: "Domain benar dan bukan demo/staging", detail: "<client>.clients.tampiloka.site; cafe.tampiloka.site tidak tersentuh" },
              { label: "Owner klien dapat masuk Portal dan membuka workspace outletnya", detail: "Diuji dengan akun owner klien yang sebenarnya" },
              { label: "Snapshot staf, katalog, dan meja adalah milik outlet yang benar", detail: "Bukan data demo atau outlet lain" },
              { label: "Satu transaksi uji end-to-end berhasil", detail: "Buka shift sampai pesanan terlihat di dapur" },
              { label: "Jalur balik siap", detail: "Versi worker sebelumnya / generasi DB lama masih tersedia" },
              { label: "Jam layanan support dan kontak eskalasi disepakati", detail: "Tercatat di tiket go-live" },
            ],
          },
          {
            type: "steps",
            title: "Urutan eksekusi yang disarankan",
            steps: [
              {
                title: "D1 lalu G2",
                description:
                  "Putuskan pola hostname, lalu pasang gerbang reviewer agar tidak ada yang auto-deploy ke produksi sebelum langkah lain berjalan.",
              },
              {
                title: "G0 + G4 lalu G3",
                description:
                  "Baru masuk Infisical prod, terbitkan token Cloudflare ter-scope dan bucket R2, kemudian buat resource Turso prod.",
              },
              {
                title: "Persiapan Google (G5) menyusul",
                description:
                  "Consent screen dan client OAuth prod disiapkan; halaman privacy & terms harus live lebih dulu sebelum pengajuan diterbitkan.",
              },
              {
                title: "G6 per permukaan, verifikasi tiap langkah",
                description:
                  "Identity lebih dulu, lalu Portal, web, dan klien pertama — masing-masing diverifikasi (health, deployment verified, sign-in) sebelum dinyatakan live.",
              },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Tanpa approval, tidak ada deploy produksi",
            body: "Audit 6 Desember 2026 menemukan environment produksi di GitHub deployments tanpa aturan reviewer dan workflow yang auto-deploy saat push ke main. Sampai G2 terpasang, manajemen memperlakukan setiap merge ke main sebagai tindakan produksi: tidak ada merge tanpa membaca isi perubahan dan memastikan gerbangnya disetujui.",
          },
        ],
      },
      {
        id: "support-sla-insiden",
        heading: "SOP Support: Triage, Eskalasi, SLA & Pasca-Insiden",
        blocks: [
          {
            type: "visual",
            visualId: "incident-decision-tree",
            title: "Pohon keputusan insiden",
            caption:
              "Periksa berurutan: identitas, portal, outlet, deployment, database. Jangan melompat ke database sebelum lapisan publik terbukti sehat.",
          },
          {
            type: "paragraph",
            text: "Support tidak menebak dari keluhan pertama. Setiap laporan gangguan ditriase dengan urutan probe yang sama, cakupan masalah ditentukan (satu outlet, satu hostname, atau semua), lalu dieskalasikan berdasarkan sinyalnya. Angka SLA di bawah adalah titik awal operasional internal — angka final yang mengikat hanya ada di kontrak klien, dan ditinjau mingguan pada bulan pertama.",
          },
          {
            type: "steps",
            title: "Triage berurutan pada setiap laporan",
            steps: [
              {
                title: "Pastikan sinyal dari probe eksternal",
                description:
                  "Bukan hanya dashboard. Tentukan cakupan: satu outlet, satu hostname, atau semua, dan catat waktu mulai serta outlet yang terdampak.",
              },
              {
                title: "Cocokkan dengan rilis terakhir",
                description:
                  "Periksa build/versionId dari /api/v1/deployment dan catatan rilis. Deploy terakhir yang sehat adalah kandidat rollback landing.",
              },
              {
                title: "Jalankan probe berurutan",
                description:
                  "Identity /ready, lalu Portal, lalu /health outlet, lalu /api/v1/deployment (verified: true), baru database Turso outlet. Urutan ini menunjukkan lapisan mana yang rusak.",
                code: `curl -s https://auth.tampiloka.site/ready
curl -s https://<client-slug>.clients.tampiloka.site/health
curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
              },
              {
                title: "Akui, mutakhirkan, eskalasikan",
                description:
                  "Insiden P1 diakui maksimal 15 menit, status diperbarui tiap 30 menit selama insiden, dengan timeline dan versi yang terlibat dicatat di tiket. Eskalasikan ke pemilik layanan terkait, bukan ke seluruh grup.",
              },
            ],
          },
          {
            type: "table",
            caption: "Klasifikasi insiden, sinyal pemicu, dan respons pertama",
            headers: ["Kelas", "Contoh sinyal", "Respons pertama"],
            rows: [
              ["P1 — layanan inti gagal", "Identity tidak ready 2× berturut; Portal 5xx/timeout 2×; landing /health gagal 2×; error 5xx >5% (1 mnt) atau >2% (5 mnt); bocor secret di log", "Akui ≤15 menit, update tiap 30 menit, eskalasi ke pemilik layanan; hentikan deploy lain"],
              ["P2 — terdegradasi", "Error 5xx >1% (5 mnt); CPU/subrequest mendekati batas; deployment mismatch pada satu outlet", "Triage per hostname/outlet; siapkan kandidat rollback; pantau jam puncak"],
              ["P3 — pertanyaan & konten", "Pertanyaan penggunaan, perubahan konten, tindak lanjut prospek formulir", "Masuk antrean jam layanan; jawab dari panduan yang berlaku"],
            ],
          },
          {
            type: "steps",
            title: "Pasca-insiden",
            steps: [
              {
                title: "Stabilkan tanpa merusak bukti",
                description:
                  "Jangan rollback Turso/R2 bersamaan dengan rollback landing tanpa keputusan disaster recovery. Bila ada dugaan kebocoran secret pada log, hentikan dataset terkait dan rotasi secret yang terpapar.",
              },
              {
                title: "Pulihkan data hanya ke generasi baru",
                description:
                  "Restore PITR selalu ke database generasi baru, lalu adopsi dan redeploy — tidak pernah menimpa database aktif. Generasi lama dikunci sampai verifikasi dan jendela forensik selesai.",
              },
              {
                title: "Tulis laporan tanpa menyalahkan orang",
                description:
                  "Timeline, versi yang terlibat, outlet terdampak, penyebab, waktu deteksi, serta tindakan pencegahan dengan pemilik dan tanggal. Catat hanya nama key bila menyangkut secret.",
              },
              {
                title: "Tutup loop operasional",
                description:
                  "Perbarui runbook dan ambang alert dari pelajaran insiden; tinjau ulang mingguan pada bulan pertama, lalu sesuaikan dengan kontrak SLA tiap outlet.",
              },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Demo tidak pernah menjadi bukti status",
            body: "cafe.tampiloka.site adalah demo publik. Probe yang sehat di sana tidak membuktikan apa pun tentang outlet klien, dan perbaikan tidak pernah diuji atau diterapkan di demo atas nama produksi. Catat domain klien secara persis pada tiket.",
          },
        ],
      },
      {
        id: "akses-staf-joiner-mover-leaver",
        heading: "SOP Akses Staf: Joiner / Mover / Leaver",
        blocks: [
          {
            type: "visual",
            visualId: "interactive-role-matrix",
            title: "Akses mengikuti peran, sekecil mungkin",
            caption:
              "Joiner menerima capability sesedikit mungkin untuk pekerjaannya, Mover kehilangan yang lama sebelum menerima yang baru, dan Leaver dicabut pada hari yang sama.",
          },
          {
            type: "paragraph",
            text: "Akses staf berjalan pada dua jalur yang terpisah: (1) Identity Internal Admin berbasis database — grant internal_admin_grants(user_id, capability) dengan empat capability (directory, staff, entitlements, feedback) yang diberikan lewat provision:admin; (2) Web CMS & Internal Docs lewat allowlist ADMIN_EMAIL_ALLOWLIST. Akun vendor (Cloudflare, Turso, Infisical, Resend, Google Cloud) dan peran Portal klien adalah gerbang tambahan yang masing-masing harus diminta sendiri. Satu jalur tidak membuka jalur lain.",
          },
          {
            type: "table",
            caption: "Ringkasan Joiner / Mover / Leaver per sistem",
            headers: ["Sistem", "Joiner", "Mover", "Leaver"],
            rows: [
              ["Akun Identity (app.tampiloka.site)", "Register + verifikasi email mandiri", "Perbarui data peran bila berubah", "Nonaktifkan dari penggunaan aktif"],
              ["Grant /v1/admin/*", "provision:admin dengan capability minimum", "Cabut capability lama, lalu beri yang baru", "provision:admin --revoke, hari yang sama"],
              ["CMS / docs (allowlist)", "Tambahkan email ke ADMIN_EMAIL_ALLOWLIST bila perlu", "Sesuaikan keanggotaan allowlist", "Hapus dari allowlist, hari yang sama"],
              ["Konsol vendor", "MFA + akun peran perusahaan, scope minimal", "Turunkan scope ke peran baru", "Hapus keanggotaan & cabut token miliknya"],
              ["Portal klien", "Undang sesuai peran outlet (owner/manager/dll.)", "Ubah peran mengikuti mutasi", "Cabut keanggotaan outlet"],
            ],
          },
          {
            type: "steps",
            title: "SOP Joiner (orientasi)",
            steps: [
              {
                title: "Tiket permintaan dari manajer",
                description:
                  "Nama, peran, sistem yang dibutuhkan, capability minimum, dan tanggal review akses pertama ditulis pada tiket. Tanpa tiket, tidak ada grant.",
              },
              {
                title: "Verifikasi email secara mandiri",
                description:
                  "Calon staf mendaftar sendiri di app.tampiloka.site dan memverifikasi emailnya; grant hanya dapat diberikan berdasarkan <verified-email> itu.",
              },
              {
                title: "Berikan akses minimum lalu uji",
                description:
                  "Operator berwenang menjalankan provision:admin dan/atau menambahkan email ke ADMIN_EMAIL_ALLOWLIST (nama key saja di tiket). Uji hanya permukaan yang diberikan bila berfungsi.",
              },
              {
                title: "Orientasi keamanan",
                description:
                  "Staf baru membaca panduan internal ini: larangan menyentuh demo, aturan nama key tanpa nilai, cara keluar sesi, dan kapan harus eskalasi. Catat tanggal orientasi pada tiket.",
              },
            ],
          },
          {
            type: "steps",
            title: "SOP Mover dan Leaver",
            steps: [
              {
                title: "Mover: cabut dulu, baru tambah",
                description:
                  "Capability lama dicabut (atau diturunkan) sebelum yang baru diberikan, agar tidak ada jendela akses berlebih. Perbarui tanggal review pada tiket.",
              },
              {
                title: "Leaver: cabut pada hari yang sama",
                description:
                  "Revoke grant Identity, hapus dari ADMIN_EMAIL_ALLOWLIST, cabut keanggotaan konsol vendor dan GitHub environment, cabut peran Portal klien, dan kembalikan aset. Konfirmasi tertulis dari manajer menutup tiketnya.",
              },
              {
                title: "Rotasi bila Leaver memegang secret operator",
                description:
                  "Bila yang keluar adalah operator yang mengetahui key operator-only atau token deploy, putar nilai terkait di Infisical menurut SOP rotasi (terbitkan baru, sinkronkan, redeploy, baru cabut lama) — jangan hanya menghapus namanya dari daftar.",
              },
              {
                title: "Review akses berkala",
                description:
                  "Tiap kuartal, manajer meninjau daftar grant, isi allowlist (dilihat hanya oleh operator berwenang), keanggotaan vendor, dan akun yatim (orphan) yang pemiliknya sudah tidak ada. Temuan dicabut atau diberi pemilik dan tanggal review baru.",
              },
            ],
          },
          {
            type: "code",
            label: "Bentuk perintah akses (placeholder & nama key saja)",
            language: "bash",
            code: `# Beri grant (akun wajib sudah terverifikasi di app.tampiloka.site):
pnpm --filter @tampiloka/identity run provision:admin -- <verified-email> directory staff

# Cabut seluruh grant saat Leaver / pindah peran:
pnpm --filter @tampiloka/identity run provision:admin -- <verified-email> --revoke

# CMS/docs: kelola keanggotaan ADMIN_EMAIL_ALLOWLIST di konfigurasi
# Cloudflare oleh operator berwenang. Isinya tidak dicatat di repo/tiket.`,
              caption:
                "Grant bersifat DB-backed di internal_admin_grants. Mengubah env var tidak memberi akses Identity Internal Admin.",
            },
          {
            type: "checklist",
            title: "Checklist offboarding (Leaver) sebelum tiket ditutup",
            items: [
              { label: "Grant provision:admin dicabut", detail: "Tidak ada capability tersisa" },
              { label: "Email dihapus dari ADMIN_EMAIL_ALLOWLIST bila sebelumnya terdaftar" },
              { label: "Keanggotaan konsol vendor & GitHub environment dicabut" },
              { label: "Peran Portal klien dicabut; aset dikembalikan" },
              { label: "Secret operator yang diketahui Leaver dirotasi bila relevan" },
              { label: "Konfirmasi manajer tertulis pada tiket" },
            ],
          },
          {
            type: "cards",
            columns: 2,
            items: [
              {
                title: "Provisioning Operator",
                description: "Detail dua sistem admin dan perintah provision:admin untuk memberi dan mencabut grant.",
                href: "/docs/internal/operator-provisioning",
                icon: "shield-check",
              },
              {
                title: "Runbook Operasional, Backup Turso & Insiden",
                description: "Probe kesehatan berurutan, skala Workers, PITR, dan rotasi secret yang aman.",
                href: "/docs/internal/operations-and-incidents",
                icon: "siren",
              },
            ],
          },
        ],
      },
    ],
  },
  en: {
    slug: "management-operations",
    track: "internal",
    locale: "en",
    title: "Management Governance, Go-Live Approval, Costs, Support SLA & Staff Access",
    summary:
      "Vendor inventory, Cloudflare Workers upgrade thresholds, client go-live sign-off, support SLA, and the Joiner/Mover/Leaver account-access SOP.",
    readingTimeMinutes: 13,
    lastUpdated: "2026-12-07",
    leadVisual: "incident-decision-tree",
    sections: [
      {
        id: "inventaris-vendor",
        heading: "Vendor Inventory & Account Ownership",
        blocks: [
          {
            type: "paragraph",
            text: "Vendor accounts are company accounts, protected by MFA and owned by roles — never held under a personal name that can walk out the door. Each row below states what the vendor is used for, which role owns the account, and what must never be shared. Secret values never appear in this document: only key names (e.g. CLOUDFLARE_API_TOKEN, RESEND_API_KEY, GOOGLE_CLIENT_SECRET) may appear in tickets and chat.",
          },
          {
            type: "table",
            caption: "Production vendor inventory and account ownership",
            headers: ["Vendor", "Used for", "Account owner (role)", "Hard boundary"],
            rows: [
              [
                "Cloudflare",
                "Workers on tampiloka.site, temura.tampiloka.site, auth.tampiloka.site, app.tampiloka.site, and per-client; tampiloka.site zone DNS; R2 & KV",
                "Account billing owner + deploy operator",
                "Per-surface tokens (name: CLOUDFLARE_API_TOKEN), scoped to the tampiloka.site zone; never one token for all surfaces",
              ],
              [
                "Turso",
                "Identity DB tampiloka-prd-identity; one POS DB per outlet (tl-pos-prd-<client>-<outlet>) in the prod group",
                "Provisioning operator + billing owner",
                "Per-database tokens (names: DATABASE_AUTH_TOKEN, TAMPILOKA_TURSO_DATABASE_CREDENTIALS); prod group, never the ZYX Academy org",
              ],
              [
                "Infisical",
                "Source of truth for all secrets: /platform, /identity, /portal, /native, /clients/<client>/<outlet> ({vars,secrets}) folders",
                "Designated security/operator",
                "Values live only in Infisical; the two operator-only keys (TAMPILOKA_TURSO_PLATFORM_TOKEN, TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN) never go to GitHub",
              ],
              [
                "Resend",
                "Transactional email: Identity email verification & password reset",
                "Identity operator + billing owner",
                "The tampiloka.site domain must be Verified (SPF/DKIM/DMARC, DNS-only); sending-only API key (name: RESEND_API_KEY)",
              ],
              [
                "Google Cloud",
                "Google OAuth sign-in (project tampiloka): External consent, a production web client separate from staging",
                "Identity operator + GCP project owner",
                "Minimal openid/profile/email scopes; redirect https://auth.tampiloka.site/api/auth/callback/google; client secret by key name only (GOOGLE_CLIENT_SECRET)",
              ],
            ],
          },
          {
            type: "callout",
            tone: "security",
            title: "Account rules for management",
            body: "Every production vendor account requires MFA, at least two recovery-access holders, and a named role owner. Deploy tokens are created per surface with the least scope possible, stored only in production GitHub environments and operator copies in Infisical, and revoked when their owner changes role. Demo accounts (e.g. TURSO_BOOKING_AUTH_TOKEN for demos) are never copied into client production.",
            items: [
              "Cloudflare: per-surface tokens, tampiloka.site zone only",
              "Turso: one token per outlet database; provisioning receipts are never hand-edited",
              "Infisical: source of truth; GitHub holds only a deploy copy",
              "Resend: without a Verified domain, verification/reset email does not send",
              "Google: publish only after the privacy & terms pages are truly live",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Key names management often misreads",
            body: "GOOGLE_SIGN_IN_ENABLED=false fully disables Google sign-in even if stale credentials exist — never switch it on merely to test without approval. EMAIL_FROM (a var in /identity/vars) must use a domain already verified in Resend. When management needs evidence, share status (Verified, rotation date, key name), never secret values.",
          },
        ],
      },
      {
        id: "ambang-kapasitas-biaya",
        heading: "Capacity & Cost Thresholds per Outlet: When to Upgrade Workers Free to Paid",
        blocks: [
          {
            type: "paragraph",
            text: "The 6 December 2026 staging benchmark showed staging stable under the bounded load tested: 206 requests, no 5xx/429/timeouts, every GET tier successful, and flat medians up to concurrency 15. Concurrency, therefore, is not an upgrade reason. The real upgrade triggers are daily request volume, CPU time per invocation, and subrequest count — not slow Turso latency, which a paid plan does not fix.",
          },
          {
            type: "table",
            caption: "Workers Free vs Paid limits and where the benchmark sat",
            headers: ["Limit", "Workers Free", "Workers Paid", "What it means for an outlet"],
            rows: [
              ["CPU per invocation", "10 ms", "Up to 30 seconds", "Error 1102 / dashboard CPU p95 drives the decision; wall latency is not CPU"],
              ["Subrequests per invocation", "50", "1,000", "Includes Identity, Turso, and R2 calls; audit per-row (N+1) query patterns"],
              ["Requests per day", "100,000", "10M+", "The main trigger: quota exhaustion fails every request until the UTC reset"],
              ["2026-12-06 benchmark", "206 staging requests, 0 failures", "Not needed at that scale", "Deployment p50 ~370–400 ms, p95 ~1 s — a Turso tail, not CPU saturation"],
            ],
          },
          {
            type: "table",
            caption: "Paid upgrade triggers (any one is enough)",
            headers: ["Trigger", "Threshold", "Rough per-outlet arithmetic"],
            rows: [
              ["Daily volume", "Forecast >60,000 requests/day (7-day average) or any peak day >80,000", "Snapshot polling every 5 s over 12 h = 8,640/terminal/day; 10 terminals ≈ 86,000 — quota gone from polling alone"],
              ["CPU", "Error 1102 events, or dashboard CPU p95 >8 ms/invocation on any production worker", "Runbook: >70% of the Free cap = P2 alert; >85% at peak hours = upgrade"],
              ["Subrequests", "Routine invocations >40 subrequests, or a design needing >50", "The current deployment chain is small (binding + a few Turso queries) and comfortably under 50"],
              ["Features", "Realtime (Durable Objects/Queues), long-running work, or cron volume beyond Free scope", "Paid territory regardless of volume numbers"],
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "NOT an upgrade trigger: the ~1 second Turso tail",
            body: "In the benchmark, median API latency through the deployment chain was ~370–400 ms (auth /ready p50 ~200 ms) with a ~1 s p95 present already at concurrency 1 — that is sequential I/O cost (distant Turso region, fresh connections, sequential queries), and Workers Paid does not shorten it. Fix it directly: place the DB region near the Worker colo, batch readiness queries into one, reuse connections, and cache /deployment and /ready for 5–30 seconds. Re-measure before blaming the plan tier.",
          },
          {
            type: "steps",
            title: "How management decides cost per outlet",
            steps: [
              {
                title: "Count requests per outlet per day",
                description:
                  "Terminals × polling interval + orders × ~30 calls + auth/static. A purely transactional outlet (~1,000 orders/day ≈ 30,000 requests) still fits Free; polling terminals and branch count decide it.",
              },
              {
                title: "Alarm before the quota runs out",
                description:
                  "Daily-volume alarms at 50,000 / 75,000 / 90,000 requests, plus CPU-ms percentiles and subrequest counts per Worker. Quota exhaustion is a hard failure, not gentle throttling.",
              },
              {
                title: "Gather 7–30 days of evidence",
                description:
                  "Pull CPU p95, subrequests, and error rate per hostname from Workers Analytics. CPU cannot be proven from black-box latency — never decide from a screen merely feeling slow.",
              },
              {
                title: "Billing-owner approval, then verify",
                description:
                  "A plan change is an account change needing billing-owner approval (the plan cost is shared across the account's workers; log the triggering outlet in the ticket). After upgrading: verify /health, /api/v1/deployment, /ready, and one test transaction; monitor for 24 hours. No improvement means the plan was never the problem.",
              },
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Cost note for management",
            body: "The structure is per outlet: one POS Turso DB and one private R2 bucket per outlet, so infrastructure cost grows with the number of active outlets. Verify plan pricing in the Cloudflare dashboard at purchase time — this document sets only the technical trigger thresholds. Paid outlets with an SLA, many branches, or long trading hours are evaluated proactively, not after a lunchtime incident.",
          },
        ],
      },
      {
        id: "approval-go-live",
        heading: "Client Go-Live Approval & Sign-Off Checklist",
        blocks: [
          {
            type: "visual",
            visualId: "onboarding-pipeline",
            title: "The onboarding pipeline to go-live",
            caption:
              "From provisioning dry run to verified: true. Without sign-off at each gate, nothing touches production.",
          },
          {
            type: "paragraph",
            text: "Client go-live is not one button but a chain of decision gates. Management approves the gates, operators execute them, and the client signs off the result. The production blueprint's suggested order: decide the hostname pattern, lock the review gate first, then provision and deploy — so nothing slips into production without approval midway.",
          },
          {
            type: "table",
            caption: "Approval gates before production",
            headers: ["Gate", "Decision being approved", "Passing evidence"],
            rows: [
              ["D1 — Client hostname pattern", "<client>.clients.tampiloka.site (recommended) or <client>.tampiloka.site with a reserved-label denylist", "Identity domain suffix confirmed in writing"],
              ["G2 — GitHub governance", "Required reviewers + main-only branch policy on production environments; main protected on all repos", "No ungated production deploy remains"],
              ["G0 — Infisical prod access", "Touching the prod environment (read or write), including creating new folders & keys", "Explicit recorded approval before access"],
              ["G3 — Turso prod", "Creating the prod group, production identity DB, and per-client DBs (never the ZYX Academy org)", "Org/group verified; DBs isolated per outlet"],
              ["G4 — Cloudflare tokens & R2", "Issuing per-surface scoped tokens and private per-outlet buckets", "Tokens scoped to the tampiloka.site zone; private buckets"],
              ["G5 — Google OAuth publish", "Consent screen Testing to Production + GOOGLE_SIGN_IN_ENABLED=true", "Privacy & terms pages live; minimal scopes; published"],
              ["G6 — First live deploy", "First deploy of each surface and of each client (DNS/custom domain)", "verified: true, healthy /health, correct OAuth callback, correct staff snapshot"],
            ],
          },
          {
            type: "checklist",
            title: "Final client go-live sign-off (signed before handover)",
            items: [
              { label: "Correct domain, not demo/staging", detail: "<client>.clients.tampiloka.site; cafe.tampiloka.site untouched" },
              { label: "Client owner can sign in to the Portal and open their outlet workspace", detail: "Tested with the client's real owner account" },
              { label: "Staff snapshot, catalog, and tables belong to the correct outlet", detail: "Not demo or another outlet's data" },
              { label: "One end-to-end test transaction succeeds", detail: "Open shift through to an order visible in the kitchen" },
              { label: "Fallback path ready", detail: "Previous worker version / old DB generation still available" },
              { label: "Support hours and escalation contacts agreed", detail: "Recorded in the go-live ticket" },
            ],
          },
          {
            type: "steps",
            title: "Suggested execution order",
            steps: [
              {
                title: "D1, then G2",
                description:
                  "Decide the hostname pattern, then install the reviewer gate so nothing auto-deploys to production before the remaining steps run.",
              },
              {
                title: "G0 + G4, then G3",
                description:
                  "Only then enter Infisical prod, issue scoped Cloudflare tokens and R2 buckets, and create Turso prod resources.",
              },
              {
                title: "Google preparation (G5) follows",
                description:
                  "Prepare the consent screen and production OAuth client; the privacy & terms pages must be live before publishing is submitted.",
              },
              {
                title: "G6 per surface, verified at every step",
                description:
                  "Identity first, then Portal, web, and the first client — each verified (health, deployment verified, sign-in) before being called live.",
              },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "No approval means no production deploy",
            body: "The 6 December 2026 audit found production GitHub deployment environments with no reviewer rules and a workflow that auto-deploys on push to main. Until G2 lands, management treats every merge to main as a production action: no merge without reading the change and confirming its gate is approved.",
          },
        ],
      },
      {
        id: "support-sla-insiden",
        heading: "Support SOP: Triage, Escalation, SLA & Post-Incident",
        blocks: [
          {
            type: "visual",
            visualId: "incident-decision-tree",
            title: "Incident decision tree",
            caption:
              "Check in order: identity, portal, outlet, deployment, database. Never jump to the database before the public layers prove healthy.",
          },
          {
            type: "paragraph",
            text: "Support does not guess from the first complaint. Every outage report is triaged with the same probe order, the blast radius is scoped (one outlet, one hostname, or all), and escalation follows the signals. The SLA figures below are internal operating starting points — binding final numbers exist only in client contracts, and are reviewed weekly during the first month.",
          },
          {
            type: "steps",
            title: "Ordered triage for every report",
            steps: [
              {
                title: "Confirm from an external probe",
                description:
                  "Not the dashboard alone. Scope the impact: one outlet, one hostname, or all, and record start time and affected outlets.",
              },
              {
                title: "Match against the latest release",
                description:
                  "Check build/versionId from /api/v1/deployment and the release record. The last healthy deploy is the landing rollback candidate.",
              },
              {
                title: "Run the ordered probes",
                description:
                  "Identity /ready, then Portal, then outlet /health, then /api/v1/deployment (verified: true), only then the outlet's Turso database. This order shows which layer is broken.",
                code: `curl -s https://auth.tampiloka.site/ready
curl -s https://<client-slug>.clients.tampiloka.site/health
curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
              },
              {
                title: "Acknowledge, update, escalate",
                description:
                  "P1 incidents are acknowledged within 15 minutes, status updated every 30 minutes during the incident, with timeline and involved versions logged in the ticket. Escalate to the owning service, not the whole group.",
              },
            ],
          },
          {
            type: "table",
            caption: "Incident classes, trigger signals, and first response",
            headers: ["Class", "Example signals", "First response"],
            rows: [
              ["P1 — core service down", "Identity not ready 2× in a row; Portal 5xx/timeout 2×; landing /health failing 2×; 5xx >5% (1 min) or >2% (5 min); a secret leaking into logs", "Acknowledge ≤15 min, update every 30 min, escalate to the service owner; stop other deploys"],
              ["P2 — degraded", "5xx >1% (5 min); CPU/subrequests approaching limits; deployment mismatch on one outlet", "Triage per hostname/outlet; ready the rollback candidate; watch peak hours"],
              ["P3 — questions & content", "Usage questions, content changes, form-prospect follow-up", "Service-hours queue; answer from the applicable guides"],
            ],
          },
          {
            type: "steps",
            title: "Post-incident",
            steps: [
              {
                title: "Stabilize without destroying evidence",
                description:
                  "Never roll back Turso/R2 together with a landing rollback without a disaster-recovery decision. If a secret may have leaked into logs, stop the related dataset and rotate the exposed secret.",
              },
              {
                title: "Restore data only into a new generation",
                description:
                  "PITR always restores into a new database generation, then adopt and redeploy — never overwriting the active database. The old generation stays locked until verification and the forensic window close.",
              },
              {
                title: "Write a blameless report",
                description:
                  "Timeline, involved versions, affected outlets, cause, detection time, and preventive actions with owners and dates. If secrets are involved, record key names only.",
              },
              {
                title: "Close the operational loop",
                description:
                  "Update the runbook and alert thresholds from incident lessons; review weekly in the first month, then align to each outlet's SLA contract.",
              },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "The demo is never status evidence",
            body: "cafe.tampiloka.site is a public demo. A healthy probe there proves nothing about a client outlet, and fixes are never tested or applied on the demo in production's name. Record the exact client domain in the ticket.",
          },
        ],
      },
      {
        id: "akses-staf-joiner-mover-leaver",
        heading: "Staff Access SOP: Joiner / Mover / Leaver",
        blocks: [
          {
            type: "visual",
            visualId: "interactive-role-matrix",
            title: "Access follows the role, minimally",
            caption:
              "Joiners receive the fewest capabilities for their job, Movers lose the old before gaining the new, and Leavers are revoked the same day.",
          },
          {
            type: "paragraph",
            text: "Staff access runs on two separate paths: (1) the database-backed Identity Internal Admin — internal_admin_grants(user_id, capability) with four capabilities (directory, staff, entitlements, feedback) issued via provision:admin; (2) the Web CMS & Internal Docs via the ADMIN_EMAIL_ALLOWLIST. Vendor accounts (Cloudflare, Turso, Infisical, Resend, Google Cloud) and client Portal roles are additional gates, each requested separately. One path never opens another.",
          },
          {
            type: "table",
            caption: "Joiner / Mover / Leaver summary per system",
            headers: ["System", "Joiner", "Mover", "Leaver"],
            rows: [
              ["Identity account (app.tampiloka.site)", "Self-register + verify email", "Update role data when it changes", "Deactivate from active use"],
              ["Grants for /v1/admin/*", "provision:admin with minimum capabilities", "Revoke old capabilities, then grant the new", "provision:admin --revoke, same day"],
              ["CMS / docs (allowlist)", "Add the email to ADMIN_EMAIL_ALLOWLIST if needed", "Adjust allowlist membership", "Remove from the allowlist, same day"],
              ["Vendor consoles", "MFA + company role account, minimal scope", "Reduce scope to the new role", "Remove membership & revoke their tokens"],
              ["Client Portal", "Invite per outlet role (owner/manager/etc.)", "Change role with the transfer", "Revoke outlet membership"],
            ],
          },
          {
            type: "steps",
            title: "Joiner SOP (onboarding)",
            steps: [
              {
                title: "Manager request ticket",
                description:
                  "Name, role, systems needed, minimum capabilities, and the first access-review date are written on the ticket. No ticket, no grant.",
              },
              {
                title: "Self-serve email verification",
                description:
                  "The new staffer registers themselves at app.tampiloka.site and verifies their email; grants can only be issued against that <verified-email>.",
              },
              {
                title: "Grant minimum access, then test",
                description:
                  "An authorized operator runs provision:admin and/or adds the email to ADMIN_EMAIL_ALLOWLIST (key name only in the ticket). Test that only the granted surfaces work.",
              },
              {
                title: "Security orientation",
                description:
                  "New staff read this internal guide: the never-touch-the-demo rule, key-names-only rule, how to sign out, and when to escalate. Record the orientation date on the ticket.",
              },
            ],
          },
          {
            type: "steps",
            title: "Mover and Leaver SOP",
            steps: [
              {
                title: "Mover: revoke first, then add",
                description:
                  "Old capabilities are revoked (or reduced) before new ones are granted, leaving no window of excess access. Update the review date on the ticket.",
              },
              {
                title: "Leaver: revoke the same day",
                description:
                  "Revoke Identity grants, remove from ADMIN_EMAIL_ALLOWLIST, remove vendor-console and GitHub-environment membership, revoke client Portal roles, and recover assets. Written manager confirmation closes the ticket.",
              },
              {
                title: "Rotate if the Leaver knew operator secrets",
                description:
                  "If the departing person knew operator-only keys or deploy tokens, rotate the values in Infisical per the rotation SOP (issue new, sync, redeploy, only then revoke old) — never merely delete their name from a list.",
              },
              {
                title: "Periodic access review",
                description:
                  "Quarterly, management reviews the grant list, allowlist contents (seen only by authorized operators), vendor membership, and orphan accounts whose owner no longer exists. Findings are revoked or given a new owner and review date.",
              },
            ],
          },
          {
            type: "code",
            label: "Access command shapes (placeholders & key names only)",
            language: "bash",
            code: `# Grant (account must already be verified at app.tampiloka.site):
pnpm --filter @tampiloka/identity run provision:admin -- <verified-email> directory staff

# Revoke all grants on Leaver / role change:
pnpm --filter @tampiloka/identity run provision:admin -- <verified-email> --revoke

# CMS/docs: manage ADMIN_EMAIL_ALLOWLIST membership in Cloudflare
# configuration via an authorized operator. Contents are never
# recorded in repos or tickets.`,
              caption:
                "Grants are DB-backed in internal_admin_grants. Changing an env var never grants Identity Internal Admin access.",
            },
          {
            type: "checklist",
            title: "Offboarding (Leaver) checklist before the ticket closes",
            items: [
              { label: "provision:admin grants revoked", detail: "No capabilities remain" },
              { label: "Email removed from ADMIN_EMAIL_ALLOWLIST if previously listed" },
              { label: "Vendor-console & GitHub-environment membership removed" },
              { label: "Client Portal roles revoked; assets recovered" },
              { label: "Operator secrets known to the Leaver rotated if relevant" },
              { label: "Written manager confirmation on the ticket" },
            ],
          },
          {
            type: "cards",
            columns: 2,
            items: [
              {
                title: "Operator Provisioning",
                description: "Detail on the two admin systems and the provision:admin commands to grant and revoke.",
                href: "/docs/internal/operator-provisioning",
                icon: "shield-check",
              },
              {
                title: "Operations Runbook, Turso Backup & Incidents",
                description: "Ordered health probes, Workers scaling, PITR, and safe secret rotation.",
                href: "/docs/internal/operations-and-incidents",
                icon: "siren",
              },
            ],
          },
        ],
      },
    ],
  },
};
