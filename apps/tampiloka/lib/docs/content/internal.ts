import type { DocsLocale, DocsPageContent } from "../types";

/**
 * Internal track content (8 pages, admin-gated) — `id` canonical, `en` mirror.
 *
 * SECURITY: key NAMES only (e.g. `CLOUDFLARE_API_TOKEN`), never values.
 * Placeholders only: `<client-slug>`, `<outlet-slug>`, `<verified-email>`.
 */
export const INTERNAL_PAGES: Record<DocsLocale, Record<string, DocsPageContent>> = {
  id: {
    "architecture-and-domains": {
      slug: "architecture-and-domains",
      track: "internal",
      locale: "id",
      title: "Arsitektur Internal & Peta Domain",
      summary:
        "Peta domain internal tim Tampiloka: batas modul, kepemilikan kode, dan bagaimana tenant diisolasi di tingkat data.",
      readingTimeMinutes: 10,
      lastUpdated: "2026-12-07",
      leadVisual: "system-architecture",
      sections: [
        {
          id: "lima-repo-inti",
          heading: "Lima Repo Inti & Kepemilikan",
          eyebrow: "Peta sistem",
          blocks: [
            {
              type: "paragraph",
              text: "Tampiloka dioperasikan dari lima repo inti. Setiap repo memiliki satu tanggung jawab domain yang jelas, satu permukaan publik, dan satu batas data. Operator tidak pernah mencampur deploy antar-repo: perubahan identitas hanya lewat tampiloka-core, perubahan portal hanya lewat tampiloka-app, dan perubahan katalog publik hanya lewat tampiloka.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "Arsitektur sistem Tampiloka",
              caption:
                "Lima repo inti dan domain publiknya. Demo cafe adalah permukaan terpisah dan tidak pernah disentuh saat operasi produksi.",
            },
            {
              type: "table",
              caption: "Kepemilikan repo, domain, dan batas yang tidak boleh dilanggar",
              headers: ["Repo", "Domain / Permukaan", "Tanggung jawab", "Batas keras"],
              rows: [
                [
                  "soezyxstt/tampiloka",
                  "tampiloka.site (marketing + CMS + /docs)",
                  "Situs publik, CMS, dan portal dokumentasi",
                  "Tidak menyimpan data POS per-outlet",
                ],
                [
                  "soezyxstt/tampiloka-core",
                  "auth.tampiloka.site (Identity Worker)",
                  "Identitas, sesi, RBAC, introspeksi akses",
                  "DB Turso tampiloka-prd-identity; bukan env var untuk admin",
                ],
                [
                  "soezyxstt/tampiloka-app",
                  "app.tampiloka.site (Portal)",
                  "Portal pengguna + Android APK + Windows Tauri",
                  "Rilis native hanya dari repo ini",
                ],
                [
                  "soezyxstt/tampiloka-cafe",
                  "@tampiloka/cafe-workspace + Cafe Workers POS",
                  "Runtime POS per-outlet (kasir, dapur, katalog)",
                  "Demo cafe.tampiloka.site TIDAK PERNAH disentuh saat ops produksi",
                ],
                [
                  "soezyxstt/tampiloka-templates",
                  "CLI tampiloka",
                  "Generator proyek, doctor, dan deploy",
                  "Sumber perintah deploy operator",
                ],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Demo bukan target operasi",
              body: "cafe.tampiloka.site adalah demo publik. Jangan pernah deploy, sync secret, atau menjalankan load test produksi ke demo. Semua pekerjaan produksi menyasar domain <client>.clients.tampiloka.site secara eksplisit.",
            },
          ],
        },
        {
          id: "matriks-domain-staging-produksi",
          heading: "Matriks Domain Staging vs Produksi",
          blocks: [
            {
              type: "paragraph",
              text: "Staging dan produksi dipisahkan pada level domain, worker, database Turso, bucket R2, dan folder Infisical. Tidak ada sumber daya staging yang boleh menunjuk ke produksi, dan sebaliknya. Nama resource selalu diawali tl-stg- untuk staging dan tl-prd- untuk produksi agar kesalahan target terlihat sebelum deploy berjalan.",
            },
            {
              type: "table",
              caption: "Matriks domain staging vs produksi",
              headers: ["Permukaan", "Staging", "Produksi"],
              rows: [
                ["Identity Worker", "auth-staging.tampiloka.site", "auth.tampiloka.site"],
                ["Portal", "app-staging.tampiloka.site", "app.tampiloka.site"],
                ["Cafe per-klien", "<client>.staging.tampiloka.site", "<client>.clients.tampiloka.site"],
                ["Database identitas", "Turso staging (tl-stg-*)", "tampiloka-prd-identity"],
                ["Database POS per-outlet", "tl-pos-stg-<client>-<outlet>", "tl-pos-prd-<client>-<outlet>"],
                ["Bucket media R2", "tampiloka-stg-cafe-<client>-<outlet>", "tampiloka-prd-cafe-<client>-<outlet>"],
                ["Lingkungan Infisical", "staging", "prod"],
              ],
            },
            {
              type: "code",
              label: "Pemisahan penamaan resource",
              language: "text",
              code: `# Staging selalu tl-stg-*, produksi selalu tl-prd-*
tl-stg-identity
tl-prd-identity          # tampiloka-prd-identity di Turso
tl-pos-stg-<client-slug>-<outlet-slug>
tl-pos-prd-<client-slug>-<outlet-slug>
tampiloka-stg-cafe-<client-slug>-<outlet-slug>   # R2 staging
tampiloka-prd-cafe-<client-slug>-<outlet-slug>   # R2 produksi (privat)`,
              caption: "Bucket R2 produksi selalu privat. Media publik dilayani lewat worker, bukan bucket terbuka.",
            },
          ],
        },
        {
          id: "isolasi-multi-tenant",
          heading: "Isolasi Multi-Tenant di Tingkat Data",
          blocks: [
            {
              type: "visual",
              visualId: "multi-tenant-isolation",
              title: "Isolasi antar-tenant",
              caption:
                "Satu outlet = satu database Turso POS + satu bucket R2 + satu worker. Kebocoran antar-outlet dicegah secara struktural, bukan hanya lewat filter aplikasi.",
            },
            {
              type: "paragraph",
              text: "Setiap outlet memiliki database Turso POS tersendiri (tl-pos-prd-<client>-<outlet>), bucket R2 privat tersendiri (tampiloka-prd-cafe-<client>-<outlet>), dan worker Cafe tersendiri. Identitas pengguna tetap terpusat di auth.tampiloka.site + Turso tampiloka-prd-identity, dan akses ke data outlet selalu melewati introspeksi RBAC sebelum query dijalankan.",
            },
            {
              type: "callout",
              tone: "security",
              title: "Isolasi adalah batas keamanan, bukan kenyamanan",
              body: "Jangan pernah men-query database POS outlet lain untuk debugging cepat, menukar kredensial antar-outlet, atau memakai satu bucket untuk dua outlet. Jika perlu investigasi, minta akses read-only yang diaudit dan catat di tiket insiden.",
              items: [
                "Satu outlet, satu DB Turso POS, satu bucket R2, satu worker",
                "Identitas terpusat; data operasional terisolasi per-outlet",
                "Semua penamaan staging (tl-stg-*) terpisah penuh dari produksi (tl-prd-*)",
              ],
            },
            {
              type: "steps",
              title: "Cara memeriksa isolasi sebuah outlet",
              steps: [
                {
                  title: "Konfirmasi domain target",
                  description:
                    "Pastikan URL yang diperiksa adalah <client>.clients.tampiloka.site untuk produksi, bukan staging dan bukan demo.",
                },
                {
                  title: "Konfirmasi penamaan resource",
                  description:
                    "Periksa bahwa DB dan bucket memakai prefiks tl-prd- / tampiloka-prd-cafe- untuk produksi.",
                },
                {
                  title: "Konfirmasi identitas",
                  description:
                    "Verifikasi sesi lewat auth.tampiloka.site dan pastikan introspeksi mengembalikan verified: true untuk outlet tersebut.",
                  code: `curl -s https://<client-slug>.clients.tampiloka.site/health
curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
                },
              ],
            },
          ],
        },
      ],
    },
    "client-onboarding": {
      slug: "client-onboarding",
      track: "internal",
      locale: "id",
      title: "Onboarding Klien Baru",
      summary:
        "Pipeline onboarding klien baru dari hari pertama: pembuatan tenant, akun owner, outlet perdana, hingga serah terima akses.",
      readingTimeMinutes: 9,
      lastUpdated: "2026-12-07",
      leadVisual: "onboarding-pipeline",
      sections: [
        {
          id: "pipeline-tujuh-langkah",
          heading: "Pipeline Onboarding: Tujuh Langkah SOP",
          eyebrow: "SOP operator",
          blocks: [
            {
              type: "visual",
              visualId: "onboarding-pipeline",
              title: "Pipeline onboarding klien",
              caption:
                "Dari dry-run provisioning sampai verifikasi workspace Portal. Setiap langkah produksi bersifat fail-closed dan idempoten (missing-only).",
            },
            {
              type: "paragraph",
              text: "Onboarding klien baru selalu dimulai dari dry-run. Langkah provisioning membuat folder Infisical /clients/<slug>/<outlet>/{vars,secrets} dan bucket R2 privat secara idempoten missing-only — menjalankan ulang tidak pernah menimpa nilai yang sudah ada. Deploy produksi hanya boleh terjadi setelah tampiloka doctor lolos dan preflight bersih.",
            },
            {
              type: "steps",
              title: "SOP onboarding end-to-end (7 langkah)",
              steps: [
                {
                  title: "1 — Dry-run provisioning",
                  description:
                    "Jalankan skrip onboarding tanpa --apply. Periksa JSON rencananya: slug, outlet, domain, folder Infisical, dan bucket R2 yang akan dibuat.",
                  code: `node scripts/onboard-cafe-client.mjs --env prod --client <slug> --outlet <outlet> --name "<Name>" --org "<Org>" --domain <slug>.clients.tampiloka.site`,
                },
                {
                  title: "2 — Terapkan provisioning",
                  description:
                    "Ulangi perintah yang sama dengan --apply --confirm-prod. Skrip hanya membuat yang belum ada (missing-only) di Infisical /clients/<slug>/<outlet>/{vars,secrets} dan bucket R2 privat tampiloka-prd-cafe-<slug>-<outlet>.",
                  code: `node scripts/onboard-cafe-client.mjs --env prod --client <slug> --outlet <outlet> --name "<Name>" --org "<Org>" --domain <slug>.clients.tampiloka.site --apply --confirm-prod`,
                },
                {
                  title: "3 — Generate proyek",
                  description:
                    "Buat proyek klien dengan preset menu-order-cashier melalui CLI tampiloka.",
                  code: `tampiloka new-cafe --client <slug> --outlet <outlet> --preset menu-order-cashier`,
                },
                {
                  title: "4 — Validasi doctor",
                  description:
                    "Jalankan tampiloka doctor dan bereskan semua temuan error sebelum menyentuh produksi.",
                  code: `tampiloka doctor`,
                },
                {
                  title: "5 — Dry-run + preflight deploy",
                  description:
                    "Flag --confirm-production wajib ada bahkan untuk dry-run (fail-closed). Baca output dry-run, lalu jalankan preflight.",
                  code: `tampiloka deploy --env production --confirm-production --dry-run
tampiloka deploy --env production --confirm-production --preflight`,
                },
                {
                  title: "6 — Deploy produksi",
                  description:
                    "Eksekusi deploy dengan runtime workers, provisioning Turso, dan POS native sesuai checklist.",
                  code: `tampiloka deploy --env production --confirm-production --cafe-runtime workers --provision-turso --native-pos`,
                },
                {
                  title: "7 — Verifikasi & serah terima",
                  description:
                    "Periksa /health, /api/v1/deployment (verified: true), dan uji akses workspace di Portal dengan akun owner klien sebelum serah terima.",
                  code: `curl -s https://<slug>.clients.tampiloka.site/health
curl -s https://<slug>.clients.tampiloka.site/api/v1/deployment`,
                },
              ],
            },
          ],
        },
        {
          id: "aturan-keamanan-onboarding",
          heading: "Aturan Keamanan Onboarding",
          blocks: [
            {
              type: "callout",
              tone: "security",
              title: "Tanpa --confirm-prod, tidak ada yang berubah",
              body: "Skrip onboarding produksi bersifat fail-closed: tanpa --apply --confirm-prod, tidak ada folder Infisical, bucket, atau database yang dibuat. Jangan pernah menaruh nilai secret di argumen shell, tiket, atau chat — cukup nama key-nya.",
            },
            {
              type: "callout",
              tone: "warning",
              title: "Jangan sentuh demo saat onboarding produksi",
              body: "cafe.tampiloka.site adalah demo publik dan bukan target onboarding. Domain produksi klien selalu berbentuk <slug>.clients.tampiloka.site. Jika salah mengetik domain staging pada langkah produksi, hentikan dan ulangi dari dry-run.",
            },
            {
              type: "table",
              caption: "Artefak yang dibuat per langkah",
              headers: ["Langkah", "Artefak", "Sifat"],
              rows: [
                ["1 Dry-run", "JSON rencana provisioning", "Read-only, tanpa perubahan"],
                ["2 Apply", "/clients/<slug>/<outlet>/{vars,secrets} + bucket R2 privat", "Idempoten missing-only"],
                ["3 Generate", "Proyek @tampiloka/cafe-workspace (preset menu-order-cashier)", "Kode proyek klien"],
                ["5 Preflight", "Laporan kesiapan deploy", "Gate sebelum produksi"],
                ["6 Deploy", "Worker Cafe + DB Turso POS outlet", "Produksi, terkonfirmasi"],
                ["7 Verifikasi", "verified: true di /api/v1/deployment", "Gate serah terima"],
              ],
            },
            {
              type: "code",
              label: "Verifikasi akhir sebelum serah terima",
              language: "bash",
              code: `curl -s https://<slug>.clients.tampiloka.site/health
# Harapkan respons sehat dari worker outlet

curl -s https://<slug>.clients.tampiloka.site/api/v1/deployment
# Harapkan: "verified": true untuk outlet ini

# Terakhir: masuk Portal sebagai owner klien dan buka workspace outlet`,
              caption: "Jangan serahkan akses ke klien sebelum ketiga pemeriksaan ini lolos.",
            },
          ],
        },
      ],
    },
    "cli-reference": {
      slug: "cli-reference",
      track: "internal",
      locale: "id",
      title: "Referensi CLI `tampiloka`",
      summary:
        "Referensi perintah CLI tampiloka untuk operator internal: sintaks, flag, contoh aman, dan perintah yang dilarang.",
      readingTimeMinutes: 8,
      lastUpdated: "2026-12-07",
      leadVisual: "system-architecture",
      sections: [
        {
          id: "daftar-perintah",
          heading: "Daftar Perintah",
          eyebrow: "CLI operator",
          blocks: [
            {
              type: "visual",
              visualId: "system-architecture",
              title: "Posisi CLI dalam sistem",
              caption:
                "CLI tampiloka adalah satu-satunya jalur deploy operator ke Cafe Workers, Turso, dan konfigurasi outlet.",
            },
            {
              type: "paragraph",
              text: "CLI tampiloka (dari soezyxstt/tampiloka-templates) adalah jalur resmi operator untuk membuat, memvalidasi, men-deploy, mengadopsi pemulihan Turso, dan melakukan rollback proyek Cafe. Semua perintah produksi bersifat fail-closed: tanpa konfirmasi eksplisit, CLI berhenti sebelum menyentuh apa pun.",
            },
            {
              type: "table",
              caption: "Perintah CLI tampiloka",
              headers: ["Perintah", "Fungsi", "Kapan dipakai"],
              rows: [
                ["tampiloka list", "Daftar proyek/preset yang dikenal CLI", "Inventaris awal"],
                ["tampiloka presets", "Tampilkan preset yang tersedia", "Memilih preset (mis. menu-order-cashier)"],
                ["tampiloka create", "Buat proyek baru secara umum", "Proyek non-Cafe"],
                ["tampiloka new-cafe", "Generate proyek Cafe klien dari preset", "Onboarding klien (langkah 3)"],
                ["tampiloka doctor", "Diagnosis konfigurasi & lingkungan lokal", "Gate sebelum deploy"],
                ["tampiloka deploy", "Deploy ke staging/produksi", "Rilis & upgrade outlet"],
                ["tampiloka adopt-turso", "Adopsi database Turso hasil restore (PITR)", "Setelah pemulihan backup"],
                ["tampiloka rollback", "Kembalikan ke versi worker sebelumnya", "Insiden pasca-deploy"],
              ],
            },
            {
              type: "code",
              label: "Inventaris & diagnosis",
              language: "bash",
              code: `tampiloka list
tampiloka presets
tampiloka doctor`,
            },
          ],
        },
        {
          id: "flag-kritis",
          heading: "Flag Kritis & Perilaku Fail-Closed",
          blocks: [
            {
              type: "table",
              caption: "Flag kritis CLI tampiloka",
              headers: ["Flag", "Makna", "Catatan keamanan"],
              rows: [
                ["--env staging | production", "Target lingkungan deploy", "Staging tidak pernah memakai flag produksi"],
                ["--confirm-production", "Konfirmasi wajib untuk produksi", "Fail-closed — wajib bahkan untuk --dry-run"],
                ["--dry-run", "Simulasi tanpa perubahan", "Selalu mulai dari sini di produksi"],
                ["--preflight", "Pemeriksaan kesiapan deploy", "Gate sebelum eksekusi produksi"],
                ["--cafe-runtime workers", "Runtime Cafe berbasis Workers", "Produksi Cafe memakai workers"],
                ["--provision-turso", "Buat/konfirmasi DB Turso outlet", "Hanya saat provisioning awal"],
                ["--turso-generation <outlet>:<gen>", "Pin generasi DB Turso outlet", "Untuk PITR & upgrade terkontrol"],
                ["--reuse-cafe-worker-version", "Pakai ulang versi worker yang ada", "Upgrade kode tanpa ganti runtime"],
                ["--native-pos", "Aktifkan permukaan POS native", "Sesuai checklist rilis outlet"],
                ["--landing-only", "Deploy hanya landing publik", "Tanpa menyentuh runtime POS"],
                ["--cafe-runtime-revision", "Pin revisi runtime Cafe tertentu", "Rollback & reproduksi build"],
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "--confirm-production wajib, bahkan untuk dry-run",
              body: "Di lingkungan production, CLI menolak berjalan tanpa --confirm-production — termasuk untuk --dry-run dan --preflight. Ini disengaja (fail-closed): operator harus menyatakan target produksi secara eksplisit pada setiap pemanggilan, bukan mengandalkan flag dari sesi sebelumnya.",
            },
            {
              type: "callout",
              tone: "tip",
              title: "Urutan aman selalu sama",
              body: "doctor → dry-run → preflight → deploy. Jangan pernah melompat ke deploy langsung di produksi, dan jangan mengulang perintah produksi dengan flag berbeda tanpa membaca output dry-run terlebih dahulu.",
            },
          ],
        },
        {
          id: "contoh-operasional",
          heading: "Contoh Operasional yang Dapat Disalin",
          blocks: [
            {
              type: "code",
              label: "Fresh deploy (outlet baru)",
              language: "bash",
              code: `tampiloka doctor
tampiloka deploy --env production --confirm-production --dry-run
tampiloka deploy --env production --confirm-production --preflight
tampiloka deploy --env production --confirm-production --cafe-runtime workers --provision-turso --native-pos`,
              caption: "Fresh deploy membuat worker + DB Turso outlet. Selalu dahului dengan dry-run dan preflight.",
            },
            {
              type: "code",
              label: "Upgrade kode saja (generasi DB sama)",
              language: "bash",
              code: `tampiloka deploy --env production --confirm-production --dry-run --reuse-cafe-worker-version
tampiloka deploy --env production --confirm-production --preflight --reuse-cafe-worker-version
tampiloka deploy --env production --confirm-production --cafe-runtime workers --reuse-cafe-worker-version`,
              caption: "Upgrade kode-only tidak mengganti generasi DB. Data outlet tetap pada generasi yang sama.",
            },
            {
              type: "code",
              label: "Rollback",
              language: "bash",
              code: `tampiloka rollback --env production --confirm-production --client <slug> --outlet <outlet-slug>
# Verifikasi setelah rollback:
curl -s https://<slug>.clients.tampiloka.site/health
curl -s https://<slug>.clients.tampiloka.site/api/v1/deployment`,
              caption: "Rollback mengembalikan worker ke versi sebelumnya. Verifikasi /health segera setelahnya.",
            },
            {
              type: "code",
              label: "Adopsi Turso PITR",
              language: "bash",
              code: `# Setelah restore backup ke database generasi BARU:
tampiloka adopt-turso --env production --confirm-production --turso-generation <outlet-slug>:<gen-baru>
tampiloka deploy --env production --confirm-production --cafe-runtime workers --turso-generation <outlet-slug>:<gen-baru> --native-pos`,
              caption: "PITR selalu mendarat di generasi DB baru, lalu diadopsi dan di-deploy. Jangan adopsi ke generasi lama.",
            },
            {
              type: "steps",
              title: "Checklist sebelum menekan deploy produksi",
              steps: [
                {
                  title: "Doctor bersih",
                  description: "tampiloka doctor tanpa error.",
                },
                {
                  title: "Dry-run dibaca",
                  description:
                    "--dry-run dengan --confirm-production sudah dijalankan dan outputnya diperiksa satu per satu.",
                },
                {
                  title: "Preflight lolos",
                  description: "--preflight tanpa temuan pemblokir.",
                },
                {
                  title: "Target benar",
                  description:
                    "Domain <slug>.clients.tampiloka.site, bukan staging, bukan demo cafe.tampiloka.site.",
                },
              ],
            },
          ],
        },
      ],
    },
    "infisical-github-sync": {
      slug: "infisical-github-sync",
      track: "internal",
      locale: "id",
      title: "Manajemen Secret Infisical & GitHub Sync",
      summary:
        "Struktur folder Infisical, rotasi secret, dan sinkronisasi ke GitHub Actions — tanpa pernah menaruh nilai secret di repo.",
      readingTimeMinutes: 9,
      lastUpdated: "2026-12-07",
      leadVisual: "infisical-folder-map",
      sections: [
        {
          id: "topologi-folder",
          heading: "Topologi Folder Infisical",
          eyebrow: "Sumber kebenaran secret",
          blocks: [
            {
              type: "visual",
              visualId: "infisical-folder-map",
              title: "Peta folder Infisical proyek Tampiloka",
              caption:
                "Satu proyek Tampiloka, dua lingkungan (staging, prod), folder per domain dan per klien-outlet. Nilai tidak pernah masuk repo.",
            },
            {
              type: "paragraph",
              text: "Infisical proyek Tampiloka memiliki lingkungan staging dan prod. Operator masuk dengan Universal Auth; token sesi hanya hidup di memori proses dan tidak pernah ditulis ke repo, berkas, atau chat. Setiap domain punya folder {vars,secrets} sendiri, dan setiap outlet klien punya folder /clients/<client>/<outlet>/{vars,secrets} sendiri.",
            },
            {
              type: "table",
              caption: "Struktur folder Infisical",
              headers: ["Jalur folder", "Isi", "Catatan"],
              rows: [
                ["/platform/{vars,secrets}", "Konfigurasi platform lintas-domain", "Key names saja di dokumentasi"],
                ["/identity/{vars,secrets}", "Secret Identity Worker (auth)", "Mis. BETTER_AUTH_SECRET (nama key)"],
                ["/portal/{vars,secrets}", "Secret Portal (app)", "Dipakai app.tampiloka.site"],
                ["/native/{vars,secrets}", "Secret rilis native (signing)", "Tidak pernah disinkronkan ke demo"],
                ["/clients/<client>/<outlet>/{vars,secrets}", "Secret POS per outlet klien", "Satu outlet, satu folder"],
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Hanya nama key yang boleh muncul di dokumentasi",
              body: "Dokumentasi, tiket, dan chat hanya boleh menyebut nama key seperti CLOUDFLARE_API_TOKEN, BETTER_AUTH_SECRET, atau TAMPILOKA_TURSO_PLATFORM_TOKEN — tidak pernah nilainya. Token Universal Auth Infisical hanya di memori dan tidak pernah ditulis ke repo/chat.",
            },
          ],
        },
        {
          id: "key-operator-saja",
          heading: "Key Operator-Saja (Tidak Pernah ke GitHub)",
          blocks: [
            {
              type: "table",
              caption: "Key yang tetap hanya di Infisical / mesin operator",
              headers: ["Nama key", "Fungsi", "Disinkronkan ke GitHub?"],
              rows: [
                [
                  "TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN",
                  "Token deploy produksi Cafe oleh operator",
                  "Tidak — operator-only",
                ],
                [
                  "TAMPILOKA_TURSO_PLATFORM_TOKEN",
                  "Token platform Turso untuk provisioning DB",
                  "Tidak — operator-only",
                ],
                [
                  "CLOUDFLARE_API_TOKEN",
                  "Token API Cloudflare (deploy & DNS)",
                  "Hanya bila environment memang membutuhkannya",
                ],
                [
                  "BETTER_AUTH_SECRET",
                  "Secret sesi/masuk Better Auth",
                  "Hanya nama key di dokumen; nilai di Infisical",
                ],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Dua key tidak boleh bocor ke GitHub secrets",
              body: "TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN dan TAMPILOKA_TURSO_PLATFORM_TOKEN adalah operator-only dan tidak pernah disinkronkan ke GitHub. Jika keduanya muncul di daftar sinkronisasi, hentikan proses dan periksa kembali konfigurasi sync sebelum --apply.",
            },
          ],
        },
        {
          id: "alur-sinkronisasi",
          heading: "Alur Sinkronisasi ke GitHub",
          blocks: [
            {
              type: "paragraph",
              text: "Sinkronisasi dari Infisical (prod) ke GitHub Environments berjalan dalam dua fase: checklist read-only terlebih dahulu, baru apply. Fase apply menulis 45 key ke tampiloka-core/production, tampiloka-app/production, dan tampiloka/cloudflare-production lewat stdin ke perintah gh secret/variable set — nilai tidak pernah melewati argumen shell yang terlihat di riwayat.",
            },
            {
              type: "steps",
              title: "Sinkronisasi dua fase",
              steps: [
                {
                  title: "Fase 1 — Checklist read-only",
                  description:
                    "Jalankan skrip tanpa flag apply. Periksa daftar key, target environment, dan pastikan tidak ada key operator-only dalam daftar.",
                  code: `node scripts/sync-prod-to-github.mjs`,
                },
                {
                  title: "Fase 2 — Apply terkonfirmasi",
                  description:
                    "Hanya setelah checklist diperiksa, jalankan apply dengan konfirmasi prod. Nilai dikirim lewat stdin ke gh secret/variable set.",
                  code: `node scripts/sync-prod-to-github.mjs --apply --confirm-prod`,
                },
                {
                  title: "Verifikasi target",
                  description:
                    "Konfirmasi 45 key tertulis di tampiloka-core/production, tampiloka-app/production, dan tampiloka/cloudflare-production.",
                },
              ],
            },
            {
              type: "code",
              label: "Catatan API Infisical",
              language: "text",
              code: `# Versi API yang dipakai skrip sync:
#   GET /api/v4/secrets     (baca secret per folder/environment)
#   GET /api/v2/folders     (baca struktur folder)
# Endpoint legacy v1 raw sudah retired — jangan pakai.`,
            },
            {
              type: "callout",
              tone: "tip",
              title: "Rotasi selalu dari Infisical",
              body: "Ubah nilai hanya di Infisical, lalu jalankan sync dua fase, lalu redeploy Worker yang terpengaruh. Mengubah nilai langsung di GitHub akan tertimpa sync berikutnya dan merusak sumber kebenaran tunggal.",
              items: [
                "Infisical = sumber kebenaran",
                "GitHub Environments = salinan deploy",
                "Operator-only keys = tidak pernah disalin",
              ],
            },
          ],
        },
      ],
    },
    "operator-provisioning": {
      slug: "operator-provisioning",
      track: "internal",
      locale: "id",
      title: "Provisioning Operator (`provision:admin`)",
      summary:
        "Prosedur provision:admin untuk membuat akun operator internal dengan aman, termasuk verifikasi dan audit trail.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-07",
      leadVisual: "admin-capabilities",
      sections: [
        {
          id: "dua-sistem-admin",
          heading: "Dua Sistem Admin yang Berbeda",
          eyebrow: "Jangan tertukar",
          blocks: [
            {
              type: "visual",
              visualId: "admin-capabilities",
              title: "Dua sistem admin internal",
              caption:
                "Identity Internal Admin berbasis database (internal_admin_grants) terpisah penuh dari Web CMS & Internal Docs Admin berbasis allowlist Google.",
            },
            {
              type: "paragraph",
              text: "Ada dua sistem admin internal yang sama sekali berbeda dan tidak saling menggantikan. Yang pertama adalah Identity Internal Admin di auth.tampiloka.site (/v1/admin/*) — berbasis database. Yang kedua adalah Web CMS & Internal Docs Admin di tampiloka.site/admin dan /docs/internal — berbasis Better Auth + login Google dengan allowlist Cloudflare. Memberi akses ke salah satunya tidak memberi akses ke yang lain.",
            },
            {
              type: "comparison",
              leftTitle: "Identity Internal Admin",
              rightTitle: "Web CMS & Docs Admin",
              leftBadge: "Database",
              rightBadge: "Allowlist",
              rows: [
                {
                  topic: "Permukaan",
                  left: "auth.tampiloka.site /v1/admin/*",
                  right: "tampiloka.site/admin + /docs/internal",
                },
                {
                  topic: "Sumber otorisasi",
                  left: "Tabel internal_admin_grants(user_id, capability) di Turso identitas",
                  right: "Cloudflare secret ADMIN_EMAIL_ALLOWLIST + login Google Better Auth",
                },
                {
                  topic: "Cara memberi akses",
                  left: "Perintah provision:admin",
                  right: "Tambahkan email ke allowlist (nama key: ADMIN_EMAIL_ALLOWLIST)",
                },
                {
                  topic: "Sifat",
                  left: "DB-backed, BUKAN env var",
                  right: "Allowlist email, BUKAN grant database",
                },
              ],
            },
          ],
        },
        {
          id: "provisioning-identitas",
          heading: "Provisioning Identity Internal Admin",
          blocks: [
            {
              type: "paragraph",
              text: "Identity Internal Admin memakai tabel internal_admin_grants(user_id, capability) — bukan environment variable. Ada empat capability: directory, staff, entitlements, dan feedback. Pengguna harus terlebih dahulu mendaftar dan memverifikasi emailnya di app.tampiloka.site, baru grant dapat diberikan berdasarkan email terverifikasi tersebut.",
            },
            {
              type: "table",
              caption: "Empat capability Identity Internal Admin",
              headers: ["Capability", "Cakupan", "Contoh penggunaan"],
              rows: [
                ["directory", "Direktori pengguna/organisasi", "Melihat & menelusur akun terdaftar"],
                ["staff", "Pengelolaan staf internal", "Meninjau & memperbarui catatan staf"],
                ["entitlements", "Hak akses/plan tenant", "Menyesuaikan entitlement outlet"],
                ["feedback", "Umpan balik pengguna", "Menindaklanjuti laporan dari Portal"],
              ],
            },
            {
              type: "code",
              label: "Beri & cabut grant (nama key & placeholder saja)",
              language: "bash",
              code: `# Pengguna WAJIB sudah register + verifikasi email di app.tampiloka.site
pnpm --filter @tampiloka/identity run provision:admin -- <verified-email> directory staff entitlements feedback

# Cabut:
pnpm --filter @tampiloka/identity run provision:admin -- <verified-email> --revoke`,
              caption:
                "Grant bersifat DB-backed di internal_admin_grants. Mengubah env var tidak akan memberi akses admin identitas.",
            },
            {
              type: "steps",
              title: "Urutan provisioning yang benar",
              steps: [
                {
                  title: "1 — Pengguna register & verifikasi",
                  description:
                    "Calon operator mendaftar di app.tampiloka.site dan memverifikasi emailnya sendiri.",
                },
                {
                  title: "2 — Grant via provision:admin",
                  description:
                    "Operator yang berwenang menjalankan provision:admin dengan <verified-email> dan capability yang dibutuhkan saja (prinsip least-privilege).",
                },
                {
                  title: "3 — Uji akses /v1/admin/*",
                  description:
                    "Masuk kembali dan pastikan hanya capability yang diberikan yang berfungsi.",
                },
                {
                  title: "4 — Cabut bila selesai",
                  description:
                    "Gunakan --revoke saat peran berakhir atau rotasi staf terjadi; jangan biarkan grant yatim.",
                },
              ],
            },
          ],
        },
        {
          id: "akses-cms-docs",
          heading: "Akses Web CMS & Internal Docs",
          blocks: [
            {
              type: "paragraph",
              text: "Permukaan tampiloka.site/admin (CMS) dan /docs/internal (dokumentasi ini) dilindungi Better Auth + login Google, digerbangkan oleh Cloudflare secret ADMIN_EMAIL_ALLOWLIST. Hanya email yang terdaftar dalam allowlist yang dapat masuk — di sini tidak ada tabel grant dan tidak ada perintah provision:admin.",
            },
            {
              type: "callout",
              tone: "security",
              title: "Allowlist bukan grant database",
              body: "Menambahkan email ke ADMIN_EMAIL_ALLOWLIST hanya membuka CMS & docs internal. Itu tidak memberi capability directory/staff/entitlements/feedback. Sebaliknya, grant provision:admin tidak membuka /docs/internal. Periksa kedua-duanya secara terpisah saat onboarding operator.",
            },
            {
              type: "callout",
              tone: "warning",
              title: "Jangan menyimpan isi allowlist di repo",
              body: "ADMIN_EMAIL_ALLOWLIST adalah secret Cloudflare. Dokumentasi hanya menyebut nama key-nya. Jangan pernah menulis daftar email operator ke berkas repo, tiket, atau chat.",
            },
            {
              type: "code",
              label: "Pemeriksaan akhir onboarding operator",
              language: "text",
              code: `# Checklist (tanpa nilai secret apa pun):
[ ] Email operator terverifikasi di app.tampiloka.site
[ ] Grant internal_admin_grants sesuai kebutuhan (provision:admin)
[ ] Email operator ada di ADMIN_EMAIL_ALLOWLIST bila perlu CMS/docs
[ ] Uji masuk auth.tampiloka.site /v1/admin/*
[ ] Uji masuk tampiloka.site/docs/internal`,
            },
          ],
        },
      ],
    },
    "native-direct-release": {
      slug: "native-direct-release",
      track: "internal",
      locale: "id",
      title: "Rilis Aplikasi Native Direct-Distribution",
      summary:
        "Alur rilis aplikasi native direct-distribution: build, penandatanganan, distribusi langsung, dan verifikasi update.",
      readingTimeMinutes: 8,
      lastUpdated: "2026-12-07",
      leadVisual: "install-channels",
      sections: [
        {
          id: "model-distribusi-langsung",
          heading: "Model Distribusi Langsung (Tanpa Store)",
          eyebrow: "Android APK + Windows Tauri",
          blocks: [
            {
              type: "visual",
              visualId: "install-channels",
              title: "Kanal instalasi native",
              caption:
                "Android lewat APK bertanda tangan dengan App Links; Windows lewat installer NSIS bertanda tangan dengan updater Ed25519.",
            },
            {
              type: "paragraph",
              text: "Untuk v1, aplikasi native didistribusikan secara langsung (direct distribution) tanpa biaya Play Store / App Store. Workflow release-direct-apps.yml di soezyxstt/tampiloka-app dijalankan manual (workflow_dispatch) dari branch main. Tidak ada rilis native yang boleh berasal dari branch lain atau dari mesin lokal operator.",
            },
            {
              type: "table",
              caption: "Dua artefak rilis native",
              headers: ["Platform", "Artefak", "Penandatanganan", "Saluran update"],
              rows: [
                [
                  "Android",
                  "Release APK (+ SHA256SUMS)",
                  "Upload keystore PKCS#12 RSA-4096 + FCM (ANDROID_GOOGLE_SERVICES_JSON_BASE64)",
                  "App Links via tampiloka.site/.well-known/assetlinks.json",
                ],
                [
                  "Windows (Tauri)",
                  "Installer NSIS bertanda tangan + .sig",
                  "Ed25519 .sig (TAURI_SIGNING_PRIVATE_KEY)",
                  "Auto-updater (TAMPILOKA_UPDATER_PUBLIC_KEY)",
                ],
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Kunci signing hanya nama key-nya yang didokumentasikan",
              body: "ANDROID_GOOGLE_SERVICES_JSON_BASE64, TAURI_SIGNING_PRIVATE_KEY, dan TAMPILOKA_UPDATER_PUBLIC_KEY adalah nama key di Infisical/GitHub secrets. Jangan pernah mencetak nilainya ke log, tiket, atau chat. TAURI_SIGNING_PRIVATE_KEY adalah pasangan privat Ed25519 untuk .sig updater; kunci publiknya (TAMPILOKA_UPDATER_PUBLIC_KEY) tertanam di aplikasi.",
            },
          ],
        },
        {
          id: "android-apk",
          heading: "Android Release APK",
          blocks: [
            {
              type: "paragraph",
              text: "APK rilis ditandatangani dengan upload keystore PKCS#12 RSA-4096 dan membawa konfigurasi Firebase FCM dari ANDROID_GOOGLE_SERVICES_JSON_BASE64. Integritas artefak dibuktikan dengan berkas SHA256SUMS yang diterbitkan bersama APK. Tautan aplikasi diverifikasi lewat tampiloka.site/.well-known/assetlinks.json.",
            },
            {
              type: "code",
              label: "Verifikasi integritas APK (placeholder nama berkas)",
              language: "bash",
              code: `# Unduh APK rilis + SHA256SUMS dari release GitHub, lalu:
sha256sum -c SHA256SUMS
# Harapkan: OK untuk setiap berkas

# App Links diverifikasi lewat:
curl -s https://tampiloka.site/.well-known/assetlinks.json`,
              caption: "Jika checksum tidak cocok, jangan publikasikan dan jangan terima laporan pengguna atas artefak itu.",
            },
            {
              type: "callout",
              tone: "tip",
              title: "publish_github_release adalah gerbang terakhir",
              body: "Flag publish_github_release menentukan apakah artefak benar-benar diterbitkan sebagai GitHub Release. Biarkan false sampai semua pemeriksaan pra-rilis lolos; nyalakan hanya pada run yang akan dipublikasikan.",
            },
          ],
        },
        {
          id: "windows-tauri",
          heading: "Windows Desktop (Tauri)",
          blocks: [
            {
              type: "paragraph",
              text: "Desktop Windows dibangun dengan Tauri sebagai installer NSIS bertanda tangan, disertai berkas .sig Ed25519 untuk auto-updater. Penandatanganan memakai TAURI_SIGNING_PRIVATE_KEY, dan aplikasi memverifikasi pembaruan dengan TAMPILOKA_UPDATER_PUBLIC_KEY yang tertanam.",
            },
            {
              type: "steps",
              title: "Checklist verifikasi (pra & pasca rilis)",
              steps: [
                {
                  title: "Pra-rilis — hanya dari main",
                  description:
                    "Pastikan workflow release-direct-apps.yml (workflow_dispatch) dijalankan dari branch main di soezyxstt/tampiloka-app.",
                },
                {
                  title: "Pra-rilis — checksum cocok",
                  description:
                    "Unduh artefak dan cocokkan SHA-256 dengan SHA256SUMS sebelum publish_github_release=true.",
                },
                {
                  title: "Pasca-rilis — smoke test instal",
                  description:
                    "Instal APK/NSIS di perangkat bersih, masuk, dan jalankan alur inti (buka shift / lihat pesanan).",
                },
                {
                  title: "Pasca-rilis — jalur update",
                  description:
                    "Android: uji App Link assetlinks.json. Windows: picu pemeriksaan updater dan pastikan .sig Ed25519 terverifikasi.",
                },
              ],
            },
            {
              type: "code",
              label: "Mesin workflow (hanya nama, tanpa nilai)",
              language: "yaml",
              code: `# .github/workflows/release-direct-apps.yml (soezyxstt/tampiloka-app)
# Trigger: workflow_dispatch (manual), ref wajib: main
# Gate publikasi: publish_github_release (boolean)
# Secrets yang dirujuk (nama saja):
#   ANDROID_GOOGLE_SERVICES_JSON_BASE64
#   TAURI_SIGNING_PRIVATE_KEY
#   TAMPILOKA_UPDATER_PUBLIC_KEY`,
              caption: "Tidak ada nilai secret yang boleh ditulis di workflow YAML maupun log.",
            },
          ],
        },
      ],
    },
    "operations-and-incidents": {
      slug: "operations-and-incidents",
      track: "internal",
      locale: "id",
      title: "Runbook Operasional, Backup Turso & Insiden",
      summary:
        "Runbook operasional tim: pemeriksaan harian, backup Turso, dan pohon keputusan saat insiden terjadi.",
      readingTimeMinutes: 12,
      lastUpdated: "2026-12-07",
      leadVisual: "incident-decision-tree",
      sections: [
        {
          id: "urutan-probe-kesehatan",
          heading: "Urutan Probe Kesehatan (Berurutan)",
          eyebrow: "Selalu dari hulu ke hilir",
          blocks: [
            {
              type: "visual",
              visualId: "incident-decision-tree",
              title: "Pohon keputusan insiden",
              caption:
                "Periksa lapisan identitas → portal → outlet → deployment → database. Jangan melompat ke database sebelum lapisan publik terbukti sehat.",
            },
            {
              type: "paragraph",
              text: "Saat ada laporan gangguan, periksa selalu dalam urutan yang sama: auth.tampiloka.site/ready → app.tampiloka.site → <client>.clients.tampiloka.site/health → /api/v1/deployment → Turso SELECT 1. Urutan ini membedakan gangguan identitas, portal, worker outlet, dan database tanpa menebak-nebak.",
            },
            {
              type: "steps",
              title: "Probe berurutan",
              steps: [
                {
                  title: "1 — Kesiapan identitas",
                  description: "GET https://auth.tampiloka.site/ready harus sehat sebelum menyalahkan outlet.",
                  code: `curl -s https://auth.tampiloka.site/ready`,
                },
                {
                  title: "2 — Portal",
                  description: "Buka https://app.tampiloka.site dan masuk dengan akun uji.",
                },
                {
                  title: "3 — Kesehatan outlet",
                  description: "GET /health pada domain outlet yang terdampak.",
                  code: `curl -s https://<client-slug>.clients.tampiloka.site/health`,
                },
                {
                  title: "4 — Bukti deployment",
                  description: "GET /api/v1/deployment harus verified: true untuk outlet tersebut.",
                  code: `curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
                },
                {
                  title: "5 — Database Turso",
                  description: "Terakhir, jalankan SELECT 1 pada DB Turso outlet (tl-pos-prd-<client>-<outlet>) lewat konsol operator.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Demo bukan bukti apa pun",
              body: "cafe.tampiloka.site tidak pernah menjadi bukti kesehatan produksi. Jika probe outlet produksi gagal, catat URL persisnya (domain klien) dan lanjutkan ke lapisan database — jangan menguji atau memperbaiki demo sebagai pengganti.",
            },
          ],
        },
        {
          id: "skala-cloudflare",
          heading: "Skala Cloudflare Workers: Free vs Paid",
          blocks: [
            {
              type: "table",
              caption: "Ambang batas Workers Free vs Paid (ringkasan operator)",
              headers: ["Aspek", "Workers Free", "Workers Paid"],
              rows: [
                ["Cron triggers", "Maksimal 5 cron", "Limit jauh lebih besar; naikkan saat >5 jadwal"],
                ["Ukuran skrip terkompresi", "Maksimal 3 MiB", "Batas lebih besar untuk bundle POS"],
                ["Kuota request", "Kuota harian terbatas", "Kuota request/bulan jauh lebih besar"],
                ["Kapan upgrade", "Masih di bawah semua ambang", "Saat salah satu ambang terlampaui atau mendekati"],
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Upgrade berdasarkan ambang, bukan firasat",
              body: "Naikkan ke Workers Paid saat salah satu hal ini terjadi: kebutuhan cron melebihi 5, bundle mendekati 3 MiB terkompresi, atau request harian menembus kuota free dan mulai gagal. Catat ambang mana yang memicu upgrade di tiket perubahan.",
            },
          ],
        },
        {
          id: "pitr-turso",
          heading: "Backup Per-Outlet & PITR Turso",
          blocks: [
            {
              type: "paragraph",
              text: "Backup Turso bersifat per-outlet: satu database POS (tl-pos-prd-<client>-<outlet>) pulih secara mandiri. Point-in-Time Recovery (PITR) selalu memulihkan ke database generasi BARU — tidak pernah menimpa generasi aktif yang sedang melayani transaksi.",
            },
            {
              type: "steps",
              title: "Prosedur PITR (restore → adopsi → redeploy → verifikasi)",
              steps: [
                {
                  title: "1 — Restore ke generasi baru",
                  description:
                    "Pulihkan backup Turso outlet ke database generasi baru, mis. generasi <new-gen>. Generasi lama tetap utuh selama verifikasi.",
                },
                {
                  title: "2 — Adopsi generasi baru",
                  description:
                    "Adopsi DB hasil restore melalui CLI dengan penanda generasi outlet:<new-gen>.",
                  code: `tampiloka adopt-turso --env production --confirm-production --turso-generation <outlet-slug>:<new-gen>`,
                },
                {
                  title: "3 — Redeploy outlet",
                  description: "Deploy ulang worker outlet menunjuk ke generasi baru, lalu verifikasi.",
                  code: `tampiloka deploy --env production --confirm-production --cafe-runtime workers --turso-generation <outlet-slug>:<new-gen> --native-pos
curl -s https://<client-slug>.clients.tampiloka.site/health
curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
                },
                {
                  title: "4 — Verifikasi & kunci generasi lama",
                  description:
                    "Pastikan verified: true dan data transaksi terakhir masuk. Baru setelah itu generasi lama boleh dikunci/dikomunikasikan sebagai cadangan.",
                },
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Tidak ada restore in-place di produksi",
              body: "Jangan pernah restore PITR menimpa database aktif. Selalu: restore ke generasi baru → adopt-turso dengan --turso-generation <outlet>:<new-gen> → redeploy → verifikasi. Urutan ini menjaga jalan kembali selama proses pemulihan.",
            },
          ],
        },
        {
          id: "rotasi-secret-aman",
          heading: "SOP Rotasi Secret yang Aman",
          blocks: [
            {
              type: "paragraph",
              text: "Rotasi secret memakai pola dual-accept / zero-downtime bila penyedia mendukungnya: terima nilai baru dan lama bersamaan sekejap, pindahkan semua konsumen ke nilai baru, baru cabut nilai lama. Urutan baku: Infisical dahulu → sync-prod-to-github.mjs --apply --confirm-prod → redeploy Worker yang terpengaruh.",
            },
            {
              type: "steps",
              title: "Rotasi zero-downtime",
              steps: [
                {
                  title: "1 — Terbitkan nilai baru di Infisical",
                  description:
                    "Buat nilai baru di folder Infisical yang benar (mis. BETTER_AUTH_SECRET di /identity/secrets). Jangan hapus nilai lama dulu bila dual-accept tersedia.",
                },
                {
                  title: "2 — Sinkronkan ke GitHub",
                  description: "Jalankan checklist, lalu apply terkonfirmasi.",
                  code: `node scripts/sync-prod-to-github.mjs
node scripts/sync-prod-to-github.mjs --apply --confirm-prod`,
                },
                {
                  title: "3 — Redeploy Worker terpengaruh",
                  description:
                    "Deploy ulang hanya worker yang memakai secret tersebut, memakai --confirm-production.",
                },
                {
                  title: "4 — Verifikasi & cabut nilai lama",
                  description:
                    "Probe berurutan (readiness → portal → health outlet → deployment). Setelah verified: true konsisten, cabut nilai lama di penyedia dan di Infisical.",
                },
              ],
            },
            {
              type: "code",
              label: "Probe pasca-rotasi / pasca-insiden",
              language: "bash",
              code: `curl -s https://auth.tampiloka.site/ready
curl -s https://<client-slug>.clients.tampiloka.site/health
curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
              caption: "Nama key yang boleh dicatat di tiket: CLOUDFLARE_API_TOKEN, BETTER_AUTH_SECRET, TAMPILOKA_TURSO_PLATFORM_TOKEN — nilai tidak pernah.",
            },
          ],
        },
      ],
    },
    "rbac-command-matrix": {
      slug: "rbac-command-matrix",
      track: "internal",
      locale: "id",
      title: "Lampiran: Matriks Peran & Perintah",
      summary:
        "Lampiran: matriks lengkap peran terhadap perintah dan kemampuan, sebagai referensi otorisasi internal.",
      readingTimeMinutes: 9,
      lastUpdated: "2026-12-07",
      leadVisual: "interactive-role-matrix",
      sections: [
        {
          id: "bobot-peran",
          heading: "Bobot Peran di identity.ts",
          eyebrow: "Lampiran engineering",
          blocks: [
            {
              type: "visual",
              visualId: "interactive-role-matrix",
              title: "Matriks peran interaktif",
              caption:
                "Peran dan bobotnya di identity.ts menentukan perintah apa yang boleh dijalankan. Owner berbobot tertinggi; viewer terendah.",
            },
            {
              type: "paragraph",
              text: "RBAC Tampiloka didefinisikan di dua tempat: command-rbac.ts (kelompok perintah → peran yang diizinkan) dan identity.ts (bobot numerik peran). Bobot membandingkan keanggotaan seorang pengguna terhadap syarat minimal sebuah perintah: owner=100 menuruni sampai viewer=10. Perintah yang gagal memenuhi bobot minimum ditolak fail-closed.",
            },
            {
              type: "table",
              caption: "Bobot peran (identity.ts)",
              headers: ["Peran", "Bobot", "Keterangan"],
              rows: [
                ["owner", "100", "Pemilik outlet/organisasi; akses penuh"],
                ["manager", "80", "Operasional & pengelolaan tim di bawah owner"],
                ["admin", "60", "Administrasi lanjutan sesuai delegasi"],
                ["cashier", "40", "Transaksi POS & alur kasir"],
                ["kitchen", "30", "Alur dapur & status pesanan"],
                ["staff", "20", "Akses operasional terbatas"],
                ["viewer", "10", "Hanya lihat (read-only)"],
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Bobot lebih tinggi ≠ bypass semua gerbang",
              body: "Bobot menentukan kelayakan minimum sebuah perintah, tetapi gerbang capability modul dan aturan delegasi tetap berlaku. Owner dengan bobot 100 tetap tidak boleh melewati rantai delegasi yang tidak sah atau membuka permukaan tanpa capability yang sesuai.",
            },
          ],
        },
        {
          id: "kelompok-perintah",
          heading: "Kelompok Perintah di command-rbac.ts",
          blocks: [
            {
              type: "paragraph",
              text: "command-rbac.ts mengelompokkan semua perintah POS dan Portal ke dalam grup-grup yang masing-masing dipetakan ke bobot minimum. Menambah perintah baru berarti menempatkannya di grup yang benar — bukan memberi izin ad-hoc per endpoint.",
            },
            {
              type: "table",
              caption: "Grup perintah → bobot minimum (referensi engineering)",
              headers: ["Grup perintah", "Contoh perintah", "Bobot minimum lazim"],
              rows: [
                ["Kasir & shift", "Buka shift, transaksi, tutup shift", "cashier (40) ke atas"],
                ["Dapur", "Terima/tolak, status pesanan, selesai", "kitchen (30) ke atas"],
                ["Katalog & stok", "Ubah menu, ubah stok", "manager (80) ke atas"],
                ["Outlet & kebijakan", "Toggle pesanan, profil outlet", "manager (80) ke atas"],
                ["Tim & peran", "Undang, ubah peran, cabut akses", "owner (100) / admin terdelegasi"],
                ["Laporan & rekap", "Rekap shift, laporan penjualan", "manager (80) ke atas"],
                ["Lihat saja", "Baca katalog, buka laporan ringan", "viewer (10) ke atas"],
              ],
            },
            {
              type: "code",
              label: "Bentuk keputusan otorisasi (tanpa nilai)",
              language: "text",
              code: `# Alur keputusan per request:
#   1. Sesi dari auth.tampiloka.site valid?
#   2. POST /v1/access/introspect -> peran/bobot/capability pengguna
#   3. Bobot pengguna >= bobot minimum grup perintah (command-rbac.ts)?
#   4. Capability modul terpenuhi (identity.ts)?
# Gagal di langkah mana pun -> tolak (fail-closed).`,
            },
          ],
        },
        {
          id: "delegasi-dan-fail-closed",
          heading: "Rantai Delegasi & Perilaku Fail-Closed",
          blocks: [
            {
              type: "steps",
              title: "Aturan delegasi",
              steps: [
                {
                  title: "Delegasi menuruni rantai",
                  description:
                    "Peran yang lebih tinggi boleh mendelegasikan subset haknya ke peran lebih rendah; tidak pernah sebaliknya.",
                },
                {
                  title: "Tidak ada eskalasi ke atas",
                  description:
                    "Pengguna berbobot 40 tidak dapat memberi peran berbobot 80 kepada siapa pun, termasuk dirinya sendiri.",
                },
                {
                  title: "Pencabutan mengikuti rantai yang sama",
                  description:
                    "Grant yang didelegasikan dicabut oleh atau di atas tingkat pendelegasinya.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "503 AUTH_NOT_CONFIGURED — gagal itu disengaja",
              body: "Bila konfigurasi auth/introspeksi tidak tersedia, layanan menjawab 503 AUTH_NOT_CONFIGURED dan menolak request. Ini perilaku fail-closed yang benar: lebih baik kasir melihat pesan konfigurasi daripada sistem menebak izin. Jangan pernah mematikan introspeksi demi membuka operasional.",
            },
            {
              type: "code",
              label: "Introspeksi akses (permukaan internal)",
              language: "bash",
              code: `# Setiap keputusan akses outlet melewati identity worker:
# POST https://auth.tampiloka.site/v1/access/introspect
# Header: sesi pengguna (tanpa nilai secret di dokumen ini)
# Respons menentukan: peran, bobot, capability modul
# Bila auth tidak terkonfigurasi -> 503 AUTH_NOT_CONFIGURED (fail-closed)`,
              caption: "Jangan menulis nilai token/sesi di log atau tiket. Cukup catat status dan bobot hasil introspeksi.",
            },
            {
              type: "table",
              caption: "Gerbang modul & capability",
              headers: ["Gerbang", "Diturunkan dari", "Efek bila gagal"],
              rows: [
                ["Grup perintah (command-rbac.ts)", "Bobot di identity.ts", "Perintah ditolak (403)"],
                ["Capability modul", "Keanggotaan & delegation chain", "Fitur modul disembunyikan/ditolak"],
                ["Introspeksi /v1/access/introspect", "auth.tampiloka.site", "503 AUTH_NOT_CONFIGURED (fail-closed)"],
                ["Verifikasi deployment outlet", "/api/v1/deployment verified: true", "Outlet ditandai belum terverifikasi"],
              ],
            },
          ],
        },
      ],
    },
  },
  en: {
    "architecture-and-domains": {
      slug: "architecture-and-domains",
      track: "internal",
      locale: "en",
      title: "Internal Architecture & Domain Map",
      summary:
        "The Tampiloka team's internal domain map: module boundaries, code ownership, and how tenants are isolated at the data layer.",
      readingTimeMinutes: 10,
      lastUpdated: "2026-12-07",
      leadVisual: "system-architecture",
      sections: [
        {
          id: "lima-repo-inti",
          heading: "The 5 Core Repos & Ownership",
          eyebrow: "System map",
          blocks: [
            {
              type: "paragraph",
              text: "Tampiloka is operated from five core repos. Each repo owns one clear domain responsibility, one public surface, and one data boundary. Operators never mix deploys across repos: identity changes only flow through tampiloka-core, portal changes only through tampiloka-app, and public-catalog changes only through tampiloka.",
            },
            {
              type: "visual",
              visualId: "system-architecture",
              title: "Tampiloka system architecture",
              caption:
                "The five core repos and their public domains. The cafe demo is a separate surface and is never touched during production operations.",
            },
            {
              type: "table",
              caption: "Repo ownership, domain, and hard boundaries",
              headers: ["Repo", "Domain / surface", "Responsibility", "Hard boundary"],
              rows: [
                [
                  "soezyxstt/tampiloka",
                  "tampiloka.site (marketing + CMS + /docs)",
                  "Public site, CMS, and documentation portal",
                  "Stores no per-outlet POS data",
                ],
                [
                  "soezyxstt/tampiloka-core",
                  "auth.tampiloka.site (Identity Worker)",
                  "Identity, sessions, RBAC, access introspection",
                  "Turso tampiloka-prd-identity; admin is NOT an env var",
                ],
                [
                  "soezyxstt/tampiloka-app",
                  "app.tampiloka.site (Portal)",
                  "User portal + Android APK + Windows Tauri",
                  "Native releases only from this repo",
                ],
                [
                  "soezyxstt/tampiloka-cafe",
                  "@tampiloka/cafe-workspace + Cafe Workers POS",
                  "Per-outlet POS runtime (cashier, kitchen, catalog)",
                  "NEVER touch the cafe.tampiloka.site demo during prod ops",
                ],
                [
                  "soezyxstt/tampiloka-templates",
                  "tampiloka CLI",
                  "Project generator, doctor, and deploy",
                  "Source of operator deploy commands",
                ],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "The demo is never an operations target",
              body: "cafe.tampiloka.site is a public demo. Never deploy, sync secrets, or load-test production against the demo. All production work explicitly targets <client>.clients.tampiloka.site.",
            },
          ],
        },
        {
          id: "matriks-domain-staging-produksi",
          heading: "Staging vs Production Domain Matrix",
          blocks: [
            {
              type: "paragraph",
              text: "Staging and production are separated at the domain, worker, Turso database, R2 bucket, and Infisical folder levels. No staging resource may point at production, or vice versa. Resource names always start with tl-stg- for staging and tl-prd- for production so a wrong target is visible before any deploy runs.",
            },
            {
              type: "table",
              caption: "Staging vs production domain matrix",
              headers: ["Surface", "Staging", "Production"],
              rows: [
                ["Identity Worker", "auth-staging.tampiloka.site", "auth.tampiloka.site"],
                ["Portal", "app-staging.tampiloka.site", "app.tampiloka.site"],
                ["Per-client Cafe", "<client>.staging.tampiloka.site", "<client>.clients.tampiloka.site"],
                ["Identity database", "Staging Turso (tl-stg-*)", "tampiloka-prd-identity"],
                ["Per-outlet POS database", "tl-pos-stg-<client>-<outlet>", "tl-pos-prd-<client>-<outlet>"],
                ["R2 media bucket", "tampiloka-stg-cafe-<client>-<outlet>", "tampiloka-prd-cafe-<client>-<outlet>"],
                ["Infisical environment", "staging", "prod"],
              ],
            },
            {
              type: "code",
              label: "Resource naming separation",
              language: "text",
              code: `# Staging is always tl-stg-*, production is always tl-prd-*
tl-stg-identity
tl-prd-identity          # tampiloka-prd-identity on Turso
tl-pos-stg-<client-slug>-<outlet-slug>
tl-pos-prd-<client-slug>-<outlet-slug>
tampiloka-stg-cafe-<client-slug>-<outlet-slug>   # R2 staging
tampiloka-prd-cafe-<client-slug>-<outlet-slug>   # R2 production (private)`,
              caption: "Production R2 buckets are always private. Public media is served through the worker, never an open bucket.",
            },
          ],
        },
        {
          id: "isolasi-multi-tenant",
          heading: "Multi-Tenant Isolation at the Data Layer",
          blocks: [
            {
              type: "visual",
              visualId: "multi-tenant-isolation",
              title: "Tenant isolation",
              caption:
                "One outlet = one POS Turso database + one R2 bucket + one worker. Cross-outlet leaks are prevented structurally, not only by application filters.",
            },
            {
              type: "paragraph",
              text: "Every outlet has its own POS Turso database (tl-pos-prd-<client>-<outlet>), its own private R2 bucket (tampiloka-prd-cafe-<client>-<outlet>), and its own Cafe worker. User identity stays centralized at auth.tampiloka.site + Turso tampiloka-prd-identity, and access to outlet data always passes RBAC introspection before any query runs.",
            },
            {
              type: "callout",
              tone: "security",
              title: "Isolation is a security boundary, not a convenience",
              body: "Never query another outlet's POS database for quick debugging, swap credentials between outlets, or share one bucket across two outlets. If an investigation is needed, request audited read-only access and record it in the incident ticket.",
              items: [
                "One outlet, one POS Turso DB, one R2 bucket, one worker",
                "Centralized identity; operational data isolated per outlet",
                "Staging naming (tl-stg-*) fully separated from production (tl-prd-*)",
              ],
            },
            {
              type: "steps",
              title: "How to check an outlet's isolation",
              steps: [
                {
                  title: "Confirm the target domain",
                  description:
                    "Make sure the URL under inspection is <client>.clients.tampiloka.site for production — not staging, not the demo.",
                },
                {
                  title: "Confirm resource naming",
                  description:
                    "Verify the DB and bucket use the tl-prd- / tampiloka-prd-cafe- prefixes for production.",
                },
                {
                  title: "Confirm identity",
                  description:
                    "Verify the session via auth.tampiloka.site and that introspection returns verified: true for this outlet.",
                  code: `curl -s https://<client-slug>.clients.tampiloka.site/health
curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
                },
              ],
            },
          ],
        },
      ],
    },
    "client-onboarding": {
      slug: "client-onboarding",
      track: "internal",
      locale: "en",
      title: "New Client Onboarding",
      summary:
        "The new-client onboarding pipeline from day one: tenant creation, owner account, first outlet, and access handover.",
      readingTimeMinutes: 9,
      lastUpdated: "2026-12-07",
      leadVisual: "onboarding-pipeline",
      sections: [
        {
          id: "pipeline-tujuh-langkah",
          heading: "Onboarding Pipeline: The 7-Step SOP",
          eyebrow: "Operator SOP",
          blocks: [
            {
              type: "visual",
              visualId: "onboarding-pipeline",
              title: "Client onboarding pipeline",
              caption:
                "From provisioning dry-run to Portal workspace verification. Every production step is fail-closed and idempotent (missing-only).",
            },
            {
              type: "paragraph",
              text: "New-client onboarding always starts with a dry run. The provisioning step creates Infisical folders /clients/<slug>/<outlet>/{vars,secrets} and the private R2 bucket idempotently, missing-only — re-running never overwrites existing values. A production deploy may only happen after tampiloka doctor passes and preflight is clean.",
            },
            {
              type: "steps",
              title: "End-to-end onboarding SOP (7 steps)",
              steps: [
                {
                  title: "1 — Provisioning dry run",
                  description:
                    "Run the onboarding script without --apply. Review the JSON plan: slug, outlet, domain, Infisical folders, and the R2 bucket that will be created.",
                  code: `node scripts/onboard-cafe-client.mjs --env prod --client <slug> --outlet <outlet> --name "<Name>" --org "<Org>" --domain <slug>.clients.tampiloka.site`,
                },
                {
                  title: "2 — Apply provisioning",
                  description:
                    "Re-run the same command with --apply --confirm-prod. The script creates only what is missing (missing-only) in Infisical /clients/<slug>/<outlet>/{vars,secrets} and the private R2 bucket tampiloka-prd-cafe-<slug>-<outlet>.",
                  code: `node scripts/onboard-cafe-client.mjs --env prod --client <slug> --outlet <outlet> --name "<Name>" --org "<Org>" --domain <slug>.clients.tampiloka.site --apply --confirm-prod`,
                },
                {
                  title: "3 — Generate the project",
                  description:
                    "Create the client project with the menu-order-cashier preset via the tampiloka CLI.",
                  code: `tampiloka new-cafe --client <slug> --outlet <outlet> --preset menu-order-cashier`,
                },
                {
                  title: "4 — Validate with doctor",
                  description:
                    "Run tampiloka doctor and clear every error finding before touching production.",
                  code: `tampiloka doctor`,
                },
                {
                  title: "5 — Deploy dry run + preflight",
                  description:
                    "The --confirm-production flag is mandatory even for a dry run (fail-closed). Read the dry-run output, then run preflight.",
                  code: `tampiloka deploy --env production --confirm-production --dry-run
tampiloka deploy --env production --confirm-production --preflight`,
                },
                {
                  title: "6 — Production deploy",
                  description:
                    "Execute the deploy with the workers runtime, Turso provisioning, and native POS per the checklist.",
                  code: `tampiloka deploy --env production --confirm-production --cafe-runtime workers --provision-turso --native-pos`,
                },
                {
                  title: "7 — Verify & hand over",
                  description:
                    "Check /health, /api/v1/deployment (verified: true), and test Portal workspace access with the client owner account before handover.",
                  code: `curl -s https://<slug>.clients.tampiloka.site/health
curl -s https://<slug>.clients.tampiloka.site/api/v1/deployment`,
                },
              ],
            },
          ],
        },
        {
          id: "aturan-keamanan-onboarding",
          heading: "Onboarding Security Rules",
          blocks: [
            {
              type: "callout",
              tone: "security",
              title: "Without --confirm-prod, nothing changes",
              body: "The production onboarding script is fail-closed: without --apply --confirm-prod, no Infisical folder, bucket, or database is created. Never put secret values in shell arguments, tickets, or chat — key names only.",
            },
            {
              type: "callout",
              tone: "warning",
              title: "Never touch the demo during production onboarding",
              body: "cafe.tampiloka.site is a public demo and never an onboarding target. The client production domain is always <slug>.clients.tampiloka.site. If you typed a staging domain in a production step, stop and restart from the dry run.",
            },
            {
              type: "table",
              caption: "Artifacts created per step",
              headers: ["Step", "Artifact", "Nature"],
              rows: [
                ["1 Dry run", "Provisioning plan JSON", "Read-only, no changes"],
                ["2 Apply", "/clients/<slug>/<outlet>/{vars,secrets} + private R2 bucket", "Idempotent, missing-only"],
                ["3 Generate", "@tampiloka/cafe-workspace project (menu-order-cashier preset)", "Client project code"],
                ["5 Preflight", "Deploy readiness report", "Gate before production"],
                ["6 Deploy", "Cafe Worker + outlet Turso POS DB", "Production, confirmed"],
                ["7 Verify", "verified: true at /api/v1/deployment", "Handover gate"],
              ],
            },
            {
              type: "code",
              label: "Final verification before handover",
              language: "bash",
              code: `curl -s https://<slug>.clients.tampiloka.site/health
# Expect a healthy response from the outlet worker

curl -s https://<slug>.clients.tampiloka.site/api/v1/deployment
# Expect: "verified": true for this outlet

# Finally: sign in to the Portal as the client owner and open the outlet workspace`,
              caption: "Do not hand access to the client until all three checks pass.",
            },
          ],
        },
      ],
    },
    "cli-reference": {
      slug: "cli-reference",
      track: "internal",
      locale: "en",
      title: "`tampiloka` CLI Reference",
      summary:
        "Reference for the internal tampiloka CLI: syntax, flags, safe examples, and prohibited commands.",
      readingTimeMinutes: 8,
      lastUpdated: "2026-12-07",
      leadVisual: "system-architecture",
      sections: [
        {
          id: "daftar-perintah",
          heading: "Command List",
          eyebrow: "Operator CLI",
          blocks: [
            {
              type: "visual",
              visualId: "system-architecture",
              title: "CLI's place in the system",
              caption:
                "The tampiloka CLI is the only operator path to Cafe Workers, Turso, and outlet configuration.",
            },
            {
              type: "paragraph",
              text: "The tampiloka CLI (from soezyxstt/tampiloka-templates) is the official operator path to create, validate, deploy, adopt Turso recoveries, and roll back Cafe projects. Every production command is fail-closed: without explicit confirmation the CLI stops before touching anything.",
            },
            {
              type: "table",
              caption: "tampiloka CLI commands",
              headers: ["Command", "Purpose", "When to use"],
              rows: [
                ["tampiloka list", "List projects/presets known to the CLI", "Initial inventory"],
                ["tampiloka presets", "Show available presets", "Choosing a preset (e.g. menu-order-cashier)"],
                ["tampiloka create", "Create a general new project", "Non-Cafe projects"],
                ["tampiloka new-cafe", "Generate a client Cafe project from a preset", "Client onboarding (step 3)"],
                ["tampiloka doctor", "Diagnose configuration & local environment", "Gate before deploy"],
                ["tampiloka deploy", "Deploy to staging/production", "Outlet releases & upgrades"],
                ["tampiloka adopt-turso", "Adopt a restored Turso database (PITR)", "After backup recovery"],
                ["tampiloka rollback", "Return to the previous worker version", "Post-deploy incidents"],
              ],
            },
            {
              type: "code",
              label: "Inventory & diagnosis",
              language: "bash",
              code: `tampiloka list
tampiloka presets
tampiloka doctor`,
            },
          ],
        },
        {
          id: "flag-kritis",
          heading: "Critical Flags & Fail-Closed Behavior",
          blocks: [
            {
              type: "table",
              caption: "Critical tampiloka CLI flags",
              headers: ["Flag", "Meaning", "Security note"],
              rows: [
                ["--env staging | production", "Deploy target environment", "Staging never uses production flags"],
                ["--confirm-production", "Mandatory confirmation for production", "Fail-closed — required even for --dry-run"],
                ["--dry-run", "Simulation with no changes", "Always start here in production"],
                ["--preflight", "Deploy readiness checks", "Gate before production execution"],
                ["--cafe-runtime workers", "Workers-based Cafe runtime", "Cafe production uses workers"],
                ["--provision-turso", "Create/confirm the outlet Turso DB", "Initial provisioning only"],
                ["--turso-generation <outlet>:<gen>", "Pin the outlet Turso DB generation", "For PITR & controlled upgrades"],
                ["--reuse-cafe-worker-version", "Reuse the existing worker version", "Code upgrade without runtime change"],
                ["--native-pos", "Enable the native POS surface", "Per outlet release checklist"],
                ["--landing-only", "Deploy only the public landing", "Without touching the POS runtime"],
                ["--cafe-runtime-revision", "Pin a specific Cafe runtime revision", "Rollback & build reproduction"],
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "--confirm-production is mandatory, even for dry runs",
              body: "In the production environment the CLI refuses to run without --confirm-production — including --dry-run and --preflight. This is deliberate (fail-closed): the operator must state the production target explicitly on every invocation rather than relying on a flag from a previous session.",
            },
            {
              type: "callout",
              tone: "tip",
              title: "The safe order is always the same",
              body: "doctor → dry-run → preflight → deploy. Never jump straight to deploy in production, and never re-run a production command with different flags without reading the dry-run output first.",
            },
          ],
        },
        {
          id: "contoh-operasional",
          heading: "Copyable Operational Examples",
          blocks: [
            {
              type: "code",
              label: "Fresh deploy (new outlet)",
              language: "bash",
              code: `tampiloka doctor
tampiloka deploy --env production --confirm-production --dry-run
tampiloka deploy --env production --confirm-production --preflight
tampiloka deploy --env production --confirm-production --cafe-runtime workers --provision-turso --native-pos`,
              caption: "A fresh deploy creates the worker + outlet Turso DB. Always precede it with dry-run and preflight.",
            },
            {
              type: "code",
              label: "Code-only upgrade (same DB generation)",
              language: "bash",
              code: `tampiloka deploy --env production --confirm-production --dry-run --reuse-cafe-worker-version
tampiloka deploy --env production --confirm-production --preflight --reuse-cafe-worker-version
tampiloka deploy --env production --confirm-production --cafe-runtime workers --reuse-cafe-worker-version`,
              caption: "A code-only upgrade does not change the DB generation. Outlet data stays on the same generation.",
            },
            {
              type: "code",
              label: "Rollback",
              language: "bash",
              code: `tampiloka rollback --env production --confirm-production --client <slug> --outlet <outlet-slug>
# Verify after rollback:
curl -s https://<slug>.clients.tampiloka.site/health
curl -s https://<slug>.clients.tampiloka.site/api/v1/deployment`,
              caption: "Rollback returns the worker to its previous version. Verify /health immediately after.",
            },
            {
              type: "code",
              label: "Turso PITR adoption",
              language: "bash",
              code: `# After restoring a backup into a NEW database generation:
tampiloka adopt-turso --env production --confirm-production --turso-generation <outlet-slug>:<new-gen>
tampiloka deploy --env production --confirm-production --cafe-runtime workers --turso-generation <outlet-slug>:<new-gen> --native-pos`,
              caption: "PITR always lands on a new DB generation, then is adopted and deployed. Never adopt into the old generation.",
            },
            {
              type: "steps",
              title: "Checklist before pressing production deploy",
              steps: [
                {
                  title: "Doctor is clean",
                  description: "tampiloka doctor with no errors.",
                },
                {
                  title: "Dry run has been read",
                  description:
                    "--dry-run with --confirm-production has run and its output reviewed line by line.",
                },
                {
                  title: "Preflight passes",
                  description: "--preflight with no blocking findings.",
                },
                {
                  title: "Target is correct",
                  description:
                    "Domain <slug>.clients.tampiloka.site — not staging, not the cafe.tampiloka.site demo.",
                },
              ],
            },
          ],
        },
      ],
    },
    "infisical-github-sync": {
      slug: "infisical-github-sync",
      track: "internal",
      locale: "en",
      title: "Infisical Secrets & GitHub Sync",
      summary:
        "Infisical folder structure, secret rotation, and sync to GitHub Actions — without ever putting secret values in the repo.",
      readingTimeMinutes: 9,
      lastUpdated: "2026-12-07",
      leadVisual: "infisical-folder-map",
      sections: [
        {
          id: "topologi-folder",
          heading: "Infisical Folder Topology",
          eyebrow: "Secrets source of truth",
          blocks: [
            {
              type: "visual",
              visualId: "infisical-folder-map",
              title: "Infisical folder map for the Tampiloka project",
              caption:
                "One Tampiloka project, two environments (staging, prod), folders per domain and per client-outlet. Values never enter the repo.",
            },
            {
              type: "paragraph",
              text: "The Tampiloka Infisical project has staging and prod environments. Operators sign in with Universal Auth; the session token lives only in process memory and is never written to a repo, file, or chat. Each domain has its own {vars,secrets} folder, and each client outlet has its own /clients/<client>/<outlet>/{vars,secrets} folder.",
            },
            {
              type: "table",
              caption: "Infisical folder structure",
              headers: ["Folder path", "Contents", "Notes"],
              rows: [
                ["/platform/{vars,secrets}", "Cross-domain platform configuration", "Key names only in documentation"],
                ["/identity/{vars,secrets}", "Identity Worker secrets (auth)", "E.g. BETTER_AUTH_SECRET (key name)"],
                ["/portal/{vars,secrets}", "Portal secrets (app)", "Used by app.tampiloka.site"],
                ["/native/{vars,secrets}", "Native release signing secrets", "Never synced to the demo"],
                ["/clients/<client>/<outlet>/{vars,secrets}", "Per-outlet client POS secrets", "One outlet, one folder"],
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Only key names may appear in documentation",
              body: "Documentation, tickets, and chat may only mention key names such as CLOUDFLARE_API_TOKEN, BETTER_AUTH_SECRET, or TAMPILOKA_TURSO_PLATFORM_TOKEN — never values. The Infisical Universal Auth token lives in memory only and is never written to a repo or chat.",
            },
          ],
        },
        {
          id: "key-operator-saja",
          heading: "Operator-Only Keys (Never Synced to GitHub)",
          blocks: [
            {
              type: "table",
              caption: "Keys that stay only in Infisical / on the operator machine",
              headers: ["Key name", "Purpose", "Synced to GitHub?"],
              rows: [
                [
                  "TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN",
                  "Operator Cafe production deploy token",
                  "No — operator-only",
                ],
                [
                  "TAMPILOKA_TURSO_PLATFORM_TOKEN",
                  "Turso platform token for DB provisioning",
                  "No — operator-only",
                ],
                [
                  "CLOUDFLARE_API_TOKEN",
                  "Cloudflare API token (deploy & DNS)",
                  "Only where an environment requires it",
                ],
                [
                  "BETTER_AUTH_SECRET",
                  "Better Auth session/sign-in secret",
                  "Key name only in docs; value in Infisical",
                ],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Two keys must never leak into GitHub secrets",
              body: "TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN and TAMPILOKA_TURSO_PLATFORM_TOKEN are operator-only and never synced to GitHub. If either appears in the sync list, stop the process and re-check the sync configuration before --apply.",
            },
          ],
        },
        {
          id: "alur-sinkronisasi",
          heading: "GitHub Sync Workflow",
          blocks: [
            {
              type: "paragraph",
              text: "Syncing from Infisical (prod) to GitHub Environments runs in two phases: a read-only checklist first, then apply. The apply phase writes 45 keys to tampiloka-core/production, tampiloka-app/production, and tampiloka/cloudflare-production via stdin to gh secret/variable set — values never pass through shell arguments visible in history.",
            },
            {
              type: "steps",
              title: "Two-phase sync",
              steps: [
                {
                  title: "Phase 1 — Read-only checklist",
                  description:
                    "Run the script without any apply flag. Review the key list and targets, and confirm no operator-only key is present.",
                  code: `node scripts/sync-prod-to-github.mjs`,
                },
                {
                  title: "Phase 2 — Confirmed apply",
                  description:
                    "Only after reviewing the checklist, run apply with prod confirmation. Values are piped via stdin to gh secret/variable set.",
                  code: `node scripts/sync-prod-to-github.mjs --apply --confirm-prod`,
                },
                {
                  title: "Verify targets",
                  description:
                    "Confirm the 45 keys landed in tampiloka-core/production, tampiloka-app/production, and tampiloka/cloudflare-production.",
                },
              ],
            },
            {
              type: "code",
              label: "Infisical API note",
              language: "text",
              code: `# API versions used by the sync script:
#   GET /api/v4/secrets     (read secrets per folder/environment)
#   GET /api/v2/folders     (read folder structure)
# The legacy v1 raw endpoint is retired — do not use it.`,
            },
            {
              type: "callout",
              tone: "tip",
              title: "Rotation always starts in Infisical",
              body: "Change values only in Infisical, then run the two-phase sync, then redeploy the affected Worker. Changing a value directly in GitHub will be overwritten by the next sync and breaks the single source of truth.",
              items: [
                "Infisical = source of truth",
                "GitHub Environments = deploy copy",
                "Operator-only keys = never copied",
              ],
            },
          ],
        },
      ],
    },
    "operator-provisioning": {
      slug: "operator-provisioning",
      track: "internal",
      locale: "en",
      title: "Operator Provisioning (`provision:admin`)",
      summary:
        "The provision:admin procedure for safely creating internal operator accounts, including verification and audit trail.",
      readingTimeMinutes: 7,
      lastUpdated: "2026-12-07",
      leadVisual: "admin-capabilities",
      sections: [
        {
          id: "dua-sistem-admin",
          heading: "Two Separate Admin Systems",
          eyebrow: "Do not confuse them",
          blocks: [
            {
              type: "visual",
              visualId: "admin-capabilities",
              title: "The two internal admin systems",
              caption:
                "The DB-backed Identity Internal Admin (internal_admin_grants) is fully separate from the Google-allowlist Web CMS & Internal Docs Admin.",
            },
            {
              type: "paragraph",
              text: "There are two entirely separate internal admin systems, and neither substitutes for the other. The first is the Identity Internal Admin at auth.tampiloka.site (/v1/admin/*) — database-backed. The second is the Web CMS & Internal Docs Admin at tampiloka.site/admin and /docs/internal — Better Auth + Google sign-in gated by a Cloudflare allowlist. Access to one never grants access to the other.",
            },
            {
              type: "comparison",
              leftTitle: "Identity Internal Admin",
              rightTitle: "Web CMS & Docs Admin",
              leftBadge: "Database",
              rightBadge: "Allowlist",
              rows: [
                {
                  topic: "Surface",
                  left: "auth.tampiloka.site /v1/admin/*",
                  right: "tampiloka.site/admin + /docs/internal",
                },
                {
                  topic: "Authorization source",
                  left: "internal_admin_grants(user_id, capability) table in the identity Turso DB",
                  right: "Cloudflare secret ADMIN_EMAIL_ALLOWLIST + Better Auth Google sign-in",
                },
                {
                  topic: "How access is granted",
                  left: "The provision:admin command",
                  right: "Add the email to the allowlist (key name: ADMIN_EMAIL_ALLOWLIST)",
                },
                {
                  topic: "Nature",
                  left: "DB-backed, NOT an env var",
                  right: "Email allowlist, NOT a database grant",
                },
              ],
            },
          ],
        },
        {
          id: "provisioning-identitas",
          heading: "Provisioning the Identity Internal Admin",
          blocks: [
            {
              type: "paragraph",
              text: "The Identity Internal Admin uses the internal_admin_grants(user_id, capability) table — not an environment variable. There are four capabilities: directory, staff, entitlements, and feedback. The user must first register and verify their email at app.tampiloka.site before any grant can be issued against that verified email.",
            },
            {
              type: "table",
              caption: "The four Identity Internal Admin capabilities",
              headers: ["Capability", "Scope", "Example use"],
              rows: [
                ["directory", "User/organization directory", "Viewing & searching registered accounts"],
                ["staff", "Internal staff management", "Reviewing & updating staff records"],
                ["entitlements", "Tenant access/plans", "Adjusting an outlet's entitlements"],
                ["feedback", "User feedback", "Following up Portal reports"],
              ],
            },
            {
              type: "code",
              label: "Grant & revoke (key names & placeholders only)",
              language: "bash",
              code: `# The user MUST already be registered + email-verified at app.tampiloka.site
pnpm --filter @tampiloka/identity run provision:admin -- <verified-email> directory staff entitlements feedback

# Revoke:
pnpm --filter @tampiloka/identity run provision:admin -- <verified-email> --revoke`,
              caption:
                "Grants are DB-backed in internal_admin_grants. Changing an env var will never grant identity admin access.",
            },
            {
              type: "steps",
              title: "The correct provisioning order",
              steps: [
                {
                  title: "1 — User registers & verifies",
                  description:
                    "The prospective operator registers at app.tampiloka.site and verifies their own email.",
                },
                {
                  title: "2 — Grant via provision:admin",
                  description:
                    "An authorized operator runs provision:admin with the <verified-email> and only the capabilities needed (least-privilege).",
                },
                {
                  title: "3 — Test /v1/admin/* access",
                  description:
                    "Sign back in and confirm only the granted capabilities work.",
                },
                {
                  title: "4 — Revoke when done",
                  description:
                    "Use --revoke when a role ends or staff rotate; never leave orphan grants behind.",
                },
              ],
            },
          ],
        },
        {
          id: "akses-cms-docs",
          heading: "Web CMS & Internal Docs Access",
          blocks: [
            {
              type: "paragraph",
              text: "The tampiloka.site/admin (CMS) and /docs/internal (these docs) surfaces are protected by Better Auth + Google sign-in, gated by the Cloudflare secret ADMIN_EMAIL_ALLOWLIST. Only allowlisted emails may enter — there is no grant table and no provision:admin command here.",
            },
            {
              type: "callout",
              tone: "security",
              title: "An allowlist is not a database grant",
              body: "Adding an email to ADMIN_EMAIL_ALLOWLIST only opens the CMS & internal docs. It grants no directory/staff/entitlements/feedback capability. Conversely, a provision:admin grant does not open /docs/internal. Check both separately during operator onboarding.",
            },
            {
              type: "callout",
              tone: "warning",
              title: "Never store the allowlist contents in the repo",
              body: "ADMIN_EMAIL_ALLOWLIST is a Cloudflare secret. Documentation mentions only its key name. Never write the operator email list into repo files, tickets, or chat.",
            },
            {
              type: "code",
              label: "Operator onboarding final checklist",
              language: "text",
              code: `# Checklist (no secret values):
[ ] Operator email verified at app.tampiloka.site
[ ] internal_admin_grants scoped correctly (provision:admin)
[ ] Operator email in ADMIN_EMAIL_ALLOWLIST if CMS/docs needed
[ ] Test sign-in at auth.tampiloka.site /v1/admin/*
[ ] Test sign-in at tampiloka.site/docs/internal`,
            },
          ],
        },
      ],
    },
    "native-direct-release": {
      slug: "native-direct-release",
      track: "internal",
      locale: "en",
      title: "Native Direct-Distribution Releases",
      summary:
        "The native direct-distribution release flow: build, signing, direct distribution, and update verification.",
      readingTimeMinutes: 8,
      lastUpdated: "2026-12-07",
      leadVisual: "install-channels",
      sections: [
        {
          id: "model-distribusi-langsung",
          heading: "Direct Distribution Model (No Store)",
          eyebrow: "Android APK + Windows Tauri",
          blocks: [
            {
              type: "visual",
              visualId: "install-channels",
              title: "Native install channels",
              caption:
                "Android via a signed APK with App Links; Windows via a signed NSIS installer with an Ed25519 updater.",
            },
            {
              type: "paragraph",
              text: "For v1, native apps are distributed directly (direct distribution) with no Play Store / App Store fees required. The release-direct-apps.yml workflow in soezyxstt/tampiloka-app runs manually (workflow_dispatch) from the main branch. No native release may come from another branch or from an operator's local machine.",
            },
            {
              type: "table",
              caption: "The two native release artifacts",
              headers: ["Platform", "Artifact", "Signing", "Update channel"],
              rows: [
                [
                  "Android",
                  "Release APK (+ SHA256SUMS)",
                  "PKCS#12 RSA-4096 upload keystore + FCM (ANDROID_GOOGLE_SERVICES_JSON_BASE64)",
                  "App Links via tampiloka.site/.well-known/assetlinks.json",
                ],
                [
                  "Windows (Tauri)",
                  "Signed NSIS installer + .sig",
                  "Ed25519 .sig (TAURI_SIGNING_PRIVATE_KEY)",
                  "Auto-updater (TAMPILOKA_UPDATER_PUBLIC_KEY)",
                ],
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Only signing key NAMES are documented",
              body: "ANDROID_GOOGLE_SERVICES_JSON_BASE64, TAURI_SIGNING_PRIVATE_KEY, and TAMPILOKA_UPDATER_PUBLIC_KEY are key names in Infisical/GitHub secrets. Never print their values to logs, tickets, or chat. TAURI_SIGNING_PRIVATE_KEY is the Ed25519 private key for updater .sig files; its public counterpart (TAMPILOKA_UPDATER_PUBLIC_KEY) is embedded in the app.",
            },
          ],
        },
        {
          id: "android-apk",
          heading: "Android Release APK",
          blocks: [
            {
              type: "paragraph",
              text: "The release APK is signed with a PKCS#12 RSA-4096 upload keystore and carries Firebase FCM configuration from ANDROID_GOOGLE_SERVICES_JSON_BASE64. Artifact integrity is proven by the SHA256SUMS file published alongside the APK. App Links are verified through tampiloka.site/.well-known/assetlinks.json.",
            },
            {
              type: "code",
              label: "APK integrity verification (filename placeholders)",
              language: "bash",
              code: `# Download the release APK + SHA256SUMS from the GitHub release, then:
sha256sum -c SHA256SUMS
# Expect: OK for every file

# App Links are verified via:
curl -s https://tampiloka.site/.well-known/assetlinks.json`,
              caption: "If a checksum does not match, do not publish and do not accept user reports taken against that artifact.",
            },
            {
              type: "callout",
              tone: "tip",
              title: "publish_github_release is the final gate",
              body: "The publish_github_release flag decides whether artifacts are actually published as a GitHub Release. Leave it false until every pre-release check passes; enable it only on the run that will be published.",
            },
          ],
        },
        {
          id: "windows-tauri",
          heading: "Windows Desktop (Tauri)",
          blocks: [
            {
              type: "paragraph",
              text: "Windows desktop is built with Tauri as a signed NSIS installer, accompanied by an Ed25519 .sig file for the auto-updater. Signing uses TAURI_SIGNING_PRIVATE_KEY, and the app verifies updates with the embedded TAMPILOKA_UPDATER_PUBLIC_KEY.",
            },
            {
              type: "steps",
              title: "Verification checklist (pre & post release)",
              steps: [
                {
                  title: "Pre-release — main only",
                  description:
                    "Ensure the release-direct-apps.yml workflow (workflow_dispatch) runs from the main branch in soezyxstt/tampiloka-app.",
                },
                {
                  title: "Pre-release — checksums match",
                  description:
                    "Download the artifacts and match SHA-256 against SHA256SUMS before setting publish_github_release=true.",
                },
                {
                  title: "Post-release — install smoke test",
                  description:
                    "Install the APK/NSIS on a clean device, sign in, and run the core flow (open shift / view orders).",
                },
                {
                  title: "Post-release — update path",
                  description:
                    "Android: test the assetlinks.json App Link. Windows: trigger the updater check and confirm the Ed25519 .sig verifies.",
                },
              ],
            },
            {
              type: "code",
              label: "Workflow wiring (names only, no values)",
              language: "yaml",
              code: `# .github/workflows/release-direct-apps.yml (soezyxstt/tampiloka-app)
# Trigger: workflow_dispatch (manual), ref must be: main
# Publish gate: publish_github_release (boolean)
# Referenced secrets (names only):
#   ANDROID_GOOGLE_SERVICES_JSON_BASE64
#   TAURI_SIGNING_PRIVATE_KEY
#   TAMPILOKA_UPDATER_PUBLIC_KEY`,
              caption: "No secret value may be written in the workflow YAML or its logs.",
            },
          ],
        },
      ],
    },
    "operations-and-incidents": {
      slug: "operations-and-incidents",
      track: "internal",
      locale: "en",
      title: "Operations Runbook, Turso Backup & Incidents",
      summary:
        "The team's operations runbook: daily checks, Turso backups, and the decision tree when an incident occurs.",
      readingTimeMinutes: 12,
      lastUpdated: "2026-12-07",
      leadVisual: "incident-decision-tree",
      sections: [
        {
          id: "urutan-probe-kesehatan",
          heading: "Ordered Health Probe Sequence",
          eyebrow: "Always upstream to downstream",
          blocks: [
            {
              type: "visual",
              visualId: "incident-decision-tree",
              title: "Incident decision tree",
              caption:
                "Check identity → portal → outlet → deployment → database. Never jump to the database before the public layers are proven healthy.",
            },
            {
              type: "paragraph",
              text: "When an outage is reported, always check in the same order: auth.tampiloka.site/ready → app.tampiloka.site → <client>.clients.tampiloka.site/health → /api/v1/deployment → Turso SELECT 1. This order separates identity, portal, outlet-worker, and database faults without guesswork.",
            },
            {
              type: "steps",
              title: "Ordered probes",
              steps: [
                {
                  title: "1 — Identity readiness",
                  description: "GET https://auth.tampiloka.site/ready must be healthy before blaming an outlet.",
                  code: `curl -s https://auth.tampiloka.site/ready`,
                },
                {
                  title: "2 — Portal",
                  description: "Open https://app.tampiloka.site and sign in with a test account.",
                },
                {
                  title: "3 — Outlet health",
                  description: "GET /health on the affected outlet domain.",
                  code: `curl -s https://<client-slug>.clients.tampiloka.site/health`,
                },
                {
                  title: "4 — Deployment proof",
                  description: "GET /api/v1/deployment must report verified: true for that outlet.",
                  code: `curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
                },
                {
                  title: "5 — Turso database",
                  description: "Last, run SELECT 1 against the outlet Turso DB (tl-pos-prd-<client>-<outlet>) via the operator console.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "The demo proves nothing",
              body: "cafe.tampiloka.site is never evidence of production health. If a production outlet probe fails, record the exact URL (the client domain) and continue to the database layer — never test or fix the demo as a substitute.",
            },
          ],
        },
        {
          id: "skala-cloudflare",
          heading: "Cloudflare Workers Scaling: Free vs Paid",
          blocks: [
            {
              type: "table",
              caption: "Workers Free vs Paid thresholds (operator summary)",
              headers: ["Aspect", "Workers Free", "Workers Paid"],
              rows: [
                ["Cron triggers", "Maximum 5 crons", "Far higher limits; upgrade past 5 schedules"],
                ["Compressed script size", "Maximum 3 MiB", "Higher limit for POS bundles"],
                ["Request quota", "Limited daily quota", "Far larger monthly request quota"],
                ["When to upgrade", "Still under every threshold", "When any threshold is exceeded or near"],
              ],
            },
            {
              type: "callout",
              tone: "tip",
              title: "Upgrade on thresholds, not vibes",
              body: "Move to Workers Paid when any of these is true: cron needs exceed 5, the bundle approaches 3 MiB compressed, or daily requests breach the free quota and start failing. Record which threshold triggered the upgrade in the change ticket.",
            },
          ],
        },
        {
          id: "pitr-turso",
          heading: "Per-Outlet Backup & Turso PITR",
          blocks: [
            {
              type: "paragraph",
              text: "Turso backups are per-outlet: a single POS database (tl-pos-prd-<client>-<outlet>) recovers independently. Point-in-Time Recovery (PITR) always restores into a NEW database generation — never overwriting the active generation serving live transactions.",
            },
            {
              type: "steps",
              title: "PITR procedure (restore → adopt → redeploy → verify)",
              steps: [
                {
                  title: "1 — Restore into a new generation",
                  description:
                    "Restore the outlet Turso backup into a new database generation, e.g. generation <new-gen>. The old generation stays intact throughout verification.",
                },
                {
                  title: "2 — Adopt the new generation",
                  description:
                    "Adopt the restored DB through the CLI with the outlet:<new-gen> generation marker.",
                  code: `tampiloka adopt-turso --env production --confirm-production --turso-generation <outlet-slug>:<new-gen>`,
                },
                {
                  title: "3 — Redeploy the outlet",
                  description: "Redeploy the outlet worker pointed at the new generation, then verify.",
                  code: `tampiloka deploy --env production --confirm-production --cafe-runtime workers --turso-generation <outlet-slug>:<new-gen> --native-pos
curl -s https://<client-slug>.clients.tampiloka.site/health
curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
                },
                {
                  title: "4 — Verify & lock the old generation",
                  description:
                    "Confirm verified: true and the latest transactions are present. Only then may the old generation be locked away as a fallback.",
                },
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "No in-place production restores",
              body: "Never PITR-restore over the active database. Always: restore into a new generation → adopt-turso with --turso-generation <outlet>:<new-gen> → redeploy → verify. This order keeps a way back throughout the recovery.",
            },
          ],
        },
        {
          id: "rotasi-secret-aman",
          heading: "Safe Secret Rotation SOP",
          blocks: [
            {
              type: "paragraph",
              text: "Secret rotation uses a dual-accept / zero-downtime pattern when the provider supports it: briefly accept the old and new values together, move every consumer to the new value, then revoke the old. The standard order: Infisical first → sync-prod-to-github.mjs --apply --confirm-prod → redeploy the affected Worker.",
            },
            {
              type: "steps",
              title: "Zero-downtime rotation",
              steps: [
                {
                  title: "1 — Issue the new value in Infisical",
                  description:
                    "Create the new value in the correct Infisical folder (e.g. BETTER_AUTH_SECRET in /identity/secrets). Do not delete the old value yet if dual-accept is available.",
                },
                {
                  title: "2 — Sync to GitHub",
                  description: "Run the checklist, then the confirmed apply.",
                  code: `node scripts/sync-prod-to-github.mjs
node scripts/sync-prod-to-github.mjs --apply --confirm-prod`,
                },
                {
                  title: "3 — Redeploy the affected Worker",
                  description:
                    "Redeploy only the workers that consume that secret, using --confirm-production.",
                },
                {
                  title: "4 — Verify & revoke the old value",
                  description:
                    "Run the ordered probes (readiness → portal → outlet health → deployment). Once verified: true is consistent, revoke the old value at the provider and in Infisical.",
                },
              ],
            },
            {
              type: "code",
              label: "Post-rotation / post-incident probes",
              language: "bash",
              code: `curl -s https://auth.tampiloka.site/ready
curl -s https://<client-slug>.clients.tampiloka.site/health
curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
              caption: "Key names allowed in tickets: CLOUDFLARE_API_TOKEN, BETTER_AUTH_SECRET, TAMPILOKA_TURSO_PLATFORM_TOKEN — values never.",
            },
          ],
        },
      ],
    },
    "rbac-command-matrix": {
      slug: "rbac-command-matrix",
      track: "internal",
      locale: "en",
      title: "Appendix: Role & Command Matrix",
      summary:
        "Appendix: the complete matrix of roles against commands and capabilities, as an internal authorization reference.",
      readingTimeMinutes: 9,
      lastUpdated: "2026-12-07",
      leadVisual: "interactive-role-matrix",
      sections: [
        {
          id: "bobot-peran",
          heading: "Role Weights in identity.ts",
          eyebrow: "Engineering appendix",
          blocks: [
            {
              type: "visual",
              visualId: "interactive-role-matrix",
              title: "Interactive role matrix",
              caption:
                "Roles and their weights in identity.ts decide which commands may run. Owner carries the highest weight; viewer the lowest.",
            },
            {
              type: "paragraph",
              text: "Tampiloka RBAC is defined in two places: command-rbac.ts (command groups → allowed roles) and identity.ts (numeric role weights). Weights compare a user's membership against a command's minimum requirement: owner=100 down to viewer=10. Commands that miss the minimum weight are rejected fail-closed.",
            },
            {
              type: "table",
              caption: "Role weights (identity.ts)",
              headers: ["Role", "Weight", "Notes"],
              rows: [
                ["owner", "100", "Outlet/organization owner; full access"],
                ["manager", "80", "Operations & team management under the owner"],
                ["admin", "60", "Advanced administration per delegation"],
                ["cashier", "40", "POS transactions & cashier flow"],
                ["kitchen", "30", "Kitchen flow & order statuses"],
                ["staff", "20", "Limited operational access"],
                ["viewer", "10", "View-only (read-only)"],
              ],
            },
            {
              type: "callout",
              tone: "security",
              title: "Higher weight ≠ bypassing every gate",
              body: "Weight decides minimum eligibility for a command, but module capability gates and delegation rules still apply. An owner at weight 100 still may not cross an invalid delegation chain or open a surface without the matching capability.",
            },
          ],
        },
        {
          id: "kelompok-perintah",
          heading: "Command Groups in command-rbac.ts",
          blocks: [
            {
              type: "paragraph",
              text: "command-rbac.ts groups every POS and Portal command into groups, each mapped to a minimum weight. Adding a new command means placing it in the correct group — not granting ad-hoc per-endpoint permissions.",
            },
            {
              type: "table",
              caption: "Command group → typical minimum weight (engineering reference)",
              headers: ["Command group", "Example commands", "Typical minimum weight"],
              rows: [
                ["Cashier & shifts", "Open shift, transact, close shift", "cashier (40) and up"],
                ["Kitchen", "Accept/reject, order statuses, complete", "kitchen (30) and up"],
                ["Catalog & stock", "Edit menu, edit stock", "manager (80) and up"],
                ["Outlet & policies", "Ordering toggle, outlet profile", "manager (80) and up"],
                ["Team & roles", "Invite, change role, revoke access", "owner (100) / delegated admin"],
                ["Reports & summaries", "Shift summaries, sales reports", "manager (80) and up"],
                ["View-only", "Read catalog, light reports", "viewer (10) and up"],
              ],
            },
            {
              type: "code",
              label: "Authorization decision shape (no values)",
              language: "text",
              code: `# Decision flow per request:
#   1. Valid session from auth.tampiloka.site?
#   2. POST /v1/access/introspect -> user role/weight/capabilities
#   3. User weight >= command-group minimum (command-rbac.ts)?
#   4. Module capability satisfied (identity.ts)?
# Failure at any step -> reject (fail-closed).`,
            },
          ],
        },
        {
          id: "delegasi-dan-fail-closed",
          heading: "Delegation Chain & Fail-Closed Behavior",
          blocks: [
            {
              type: "steps",
              title: "Delegation rules",
              steps: [
                {
                  title: "Delegation runs down the chain",
                  description:
                    "A higher role may delegate a subset of its rights downward; never upward.",
                },
                {
                  title: "No upward escalation",
                  description:
                    "A weight-40 user cannot grant a weight-80 role to anyone, including themselves.",
                },
                {
                  title: "Revocation follows the same chain",
                  description:
                    "Delegated grants are revoked by, or above, the delegator's level.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "503 AUTH_NOT_CONFIGURED — failing on purpose",
              body: "When auth/introspection configuration is unavailable, services answer 503 AUTH_NOT_CONFIGURED and reject the request. This is correct fail-closed behavior: better a configuration message at the cashier screen than the system guessing permissions. Never disable introspection to force operations open.",
            },
            {
              type: "code",
              label: "Access introspection (internal surface)",
              language: "bash",
              code: `# Every outlet access decision goes through the identity worker:
# POST https://auth.tampiloka.site/v1/access/introspect
# Header: the user session (no secret values in this document)
# Response determines: role, weight, module capabilities
# If auth is unconfigured -> 503 AUTH_NOT_CONFIGURED (fail-closed)`,
              caption: "Never write token/session values to logs or tickets. Record only the status and introspected weight.",
            },
            {
              type: "table",
              caption: "Module gates & capabilities",
              headers: ["Gate", "Derived from", "Effect on failure"],
              rows: [
                ["Command group (command-rbac.ts)", "Weights in identity.ts", "Command rejected (403)"],
                ["Module capability", "Membership & delegation chain", "Module feature hidden/rejected"],
                ["Introspection /v1/access/introspect", "auth.tampiloka.site", "503 AUTH_NOT_CONFIGURED (fail-closed)"],
                ["Outlet deployment verification", "/api/v1/deployment verified: true", "Outlet marked unverified"],
              ],
            },
          ],
        },
      ],
    },
  },
};
