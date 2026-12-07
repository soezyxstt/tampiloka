/**
 * Internal track content — `developer-setup` (admin-gated): `id` canonical, `en` mirror.
 *
 * SECURITY: key NAMES only (e.g. `CLOUDFLARE_API_TOKEN`), never secret/token/password
 * values or `.env` contents. Placeholders only: `<client-slug>`, `<outlet-slug>`,
 * `<verified-email>`, `<slug>`.
 */
import type { DocsLocale, DocsPageContent } from "../types";

/**
 * Bilingual page shape used by lib/docs/content/internal.ts:
 * one DocsPageContent per locale, keyed by slug in INTERNAL_PAGES.
 */
export type DocPage = Record<DocsLocale, DocsPageContent>;

export const developerSetupPage: DocPage = {
  id: {
    slug: "developer-setup",
    track: "internal",
    locale: "id",
    title: "Setup Lokal, Katalog Repo & Template Developer",
    summary:
      "Prasyarat mesin developer, peta lima repo inti dan template, katalog nama env Infisical, checklist secret manual, alur PR, dan publikasi demo publik.",
    readingTimeMinutes: 15,
    lastUpdated: "2026-12-07",
    leadVisual: "system-architecture",
    sections: [
      {
        id: "prasyarat-lokal",
        heading: "Prasyarat Lingkungan Lokal",
        blocks: [
          {
            type: "visual",
            visualId: "system-architecture",
            title: "Peta repo yang dibangun dari mesin developer",
            caption:
              "Lima repo inti berdampingan dalam satu folder induk. Build portal app menautkan paket sibling dari tampiloka-core dan tampiloka-cafe, jadi urutan build antar-repo penting.",
          },
          {
            type: "paragraph",
            text: "Kerja developer Tampiloka selalu dari mesin lokal dengan lima repo berdampingan, bukan dari satu repo terisolasi. Pasang alat sesuai versi yang dipatok tiap repo, bukan satu versi global untuk semua repo: Node mengikuti field engines dan packageManager masing-masing repo, dan pnpm dipilih lewat Corepack atau pnpm global yang sama dengan README repo tersebut. Nilai secret tidak pernah dibutuhkan untuk menjalankan mode lokal bawaan (SQLite atau PGlite lokal); nilai produksi hanya lewat Infisical dan tidak pernah ditulis ke berkas repo, tiket, atau chat.",
          },
          {
            type: "table",
            caption: "Alat prasyarat per repo dan kapan alat itu wajib",
            headers: ["Alat", "Versi / sumber kebenaran", "Dipakai untuk", "Catatan"],
            rows: [
              [
                "Node.js",
                ">= 22.12.0 (tampiloka-core, tampiloka-cafe); >= 22.18.0 (tampiloka-templates, CI memakai 24)",
                "Seluruh repo: dev, test, typecheck, build",
                "Pilih satu versi yang memenuhi semua engines; jangan turunkan versi hanya untuk satu repo",
              ],
              [
                "pnpm",
                "Per packageManager repo: tampiloka pnpm@11.19.0; tampiloka-core dan tampiloka-app pnpm@12.21.0; tampiloka-cafe dan tampiloka-templates pnpm@10.28.2",
                "Install, dev, lint, typecheck, test, build semua workspace",
                "Gunakan Corepack agar versi mengikuti folder repo; jangan menimpa lockfile repo lain",
              ],
              [
                "Bun",
                "Hanya bila script repo memanggil bun",
                "tampiloka web: typecheck (bun check) serta test forms dan mcp (bun test)",
                "Bukan prasyarat inti tampiloka-core, tampiloka-app, tampiloka-cafe, atau tampiloka-templates menurut README masing-masing",
              ],
              [
                "Wrangler",
                "Dari lockfile repo, bukan versi global terbaru",
                "Cek ukuran bundle Worker Cafe (dry-run) dan deploy Worker template serta portal",
                "Di tampiloka-app README deploy memakai pnpm dlx cf@1.0.0-beta.29; di cafe lewat wrangler dari @tampiloka/cafe-core",
              ],
              [
                "Infisical CLI",
                "CLI operator dengan Universal Auth",
                "Menjalankan build dan deploy dengan env produksi atau staging tanpa menulis nilai ke berkas",
                "Sesi hanya di memori proses; nama key prosesnya TAMPILOKA_INFISICAL_PROJECT_ID dan TAMPILOKA_INFISICAL_AUTH_FILE",
              ],
              [
                "GitHub CLI (gh)",
                "CLI operator yang sudah login ke org yang benar",
                "Sinkronisasi secret lewat stdin dan dispatch workflow produksi secara manual",
                "Nilai secret hanya lewat stdin ke gh secret set atau gh variable set, tidak lewat argumen shell",
              ],
              [
                "Docker",
                "Opsional, hanya bila tugas lokal tertentu membutuhkannya",
                "Layanan atau tes lokal khusus di luar alur bawaan README",
                "Bukan prasyarat inti kelima repo: dev bawaan memakai SQLite atau PGlite lokal dan demo browser",
              ],
              [
                "Android SDK dan JDK 21",
                "Sesuai android/README.md di tampiloka-app",
                "Build lokal Android dengan Capacitor (assembleDebug)",
                "iOS membutuhkan macOS, Xcode, dan CocoaPods; desktop signed memakai toolchain Tauri repo app",
              ],
              [
                "Turso CLI",
                "CLI operator, hanya untuk provisioning",
                "Membuat group dan database produksi pada checklist secret manual Bab B",
                "Tidak diperlukan untuk dev lokal SQLite; verifikasi org Tampiloka sebelum membuat resource apa pun",
              ],
            ],
          },
          {
            type: "code",
            label: "Pemeriksaan versi cepat per folder repo",
            language: "bash",
            code: `# Jalankan di dalam folder repo yang sedang dikerjakan:
# versi pnpm yang aktif harus mengikuti packageManager repo itu.
node --version
pnpm --version
bun --version   # hanya bila repo itu memakai script bun (mis. tampiloka web)

# Wrangler diambil dari dependensi repo, contoh di tampiloka-cafe:
WRANGLER_SEND_METRICS=false pnpm --filter @tampiloka/cafe-core exec wrangler --version

# Infisical hanya untuk build atau deploy yang memang memakai env Infisical:
infisical --version`,
            caption:
              "Angka versi boleh berbeda antar-folder repo. Yang salah adalah memaksa satu versi pnpm untuk semua lockfile.",
          },
          {
            type: "code",
            label: "Pemeriksaan versi cepat per folder repo (PowerShell)",
            language: "powershell",
            code: `# Jalankan di dalam folder repo yang sedang dikerjakan:
# versi pnpm yang aktif harus mengikuti packageManager repo itu.
node --version
pnpm --version
bun --version   # hanya bila repo itu memakai script bun (mis. tampiloka web)

# Wrangler diambil dari dependensi repo, contoh di tampiloka-cafe:
$env:WRANGLER_SEND_METRICS = "false"
pnpm --filter @tampiloka/cafe-core exec wrangler --version
Remove-Item Env:WRANGLER_SEND_METRICS -ErrorAction SilentlyContinue

# Infisical hanya untuk build atau deploy yang memang memakai env Infisical:
infisical --version`,
            caption:
              "Di PowerShell, variabel env sementara memakai $env:... dan dibuang lagi dengan Remove-Item Env:... (padanan WRANGLER_SEND_METRICS=false di Bash).",
          },
          {
            type: "callout",
            tone: "warning",
            title: "Layout sibling adalah bagian dari prasyarat",
            body: "Portal di tampiloka-app menautkan paket dari repo sejajar tampiloka-core dan tampiloka-cafe. Build paket tertaut itu lebih dulu (pnpm build di core dan build workspace-ui di cafe) sebelum build portal. Jangan salin node_modules antar-repo, dan jangan jalankan install produksi dengan nilai secret yang ditempel di shell pribadi.",
            items: [
              "Satu folder induk berisi kelima repo berdampingan",
              "Urutan build sibling: core dan workspace-ui cafe sebelum portal app",
              "Mode lokal bawaan tidak membutuhkan secret produksi sama sekali",
            ],
          },
        ],
      },
      {
        id: "peta-repo-dan-perintah",
        heading: "Peta Lima Repo Inti, Template Non-Cafe, dan Perintahnya",
        blocks: [
          {
            type: "paragraph",
            text: "Ekosistem berjalan dari lima repo inti dengan batas data dan domain terpisah. Tabel pertama memetakan kepemilikan tiap repo. Tabel kedua adalah perintah install, dev, lint, typecheck, test, dan build yang benar-benar ada di package.json dan README masing-masing; bila sebuah repo tidak punya script lint root, tabel ini menuliskannya apa adanya agar PR tidak mengklaim gerbang yang tidak pernah dijalankan.",
          },
          {
            type: "table",
            caption: "Peta lima repo inti",
            headers: ["Repo", "Permukaan", "Tanggung jawab", "Batas keras"],
            rows: [
              [
                "soezyxstt/tampiloka",
                "tampiloka.site (marketing, CMS, dan /docs); root monorepo juga memuat Temura",
                "@tampiloka/web di apps/tampiloka, paket brand-system bersama, dan portal dokumentasi ini",
                "Tidak menyimpan data POS per-outlet",
              ],
              [
                "soezyxstt/tampiloka-core",
                "auth.tampiloka.site (Identity Worker)",
                "Identitas, sesi, RBAC, introspeksi, registrasi klien dan landing",
                "Database Turso identitas tampiloka-prd-identity; admin bukan env var",
              ],
              [
                "soezyxstt/tampiloka-app",
                "app.tampiloka.site (Portal)",
                "Portal web, Android Capacitor, iOS opsional, dan desktop Tauri Windows",
                "Rilis native hanya dari repo ini dan hanya dari branch main",
              ],
              [
                "soezyxstt/tampiloka-cafe",
                "Runtime POS Cafe per-outlet dan demo publik apps/demo",
                "@tampiloka/cafe-core sebagai satu sumber kebenaran menu, order, POS, dan dapur",
                "Demo cafe.tampiloka.site tidak pernah disentuh token operasi produksi",
              ],
              [
                "soezyxstt/tampiloka-templates",
                "CLI tampiloka dan katalog demo publik",
                "Generator proyek, registry template, doctor, deploy, dan bukti rilis demo",
                "CLI menolak template planned; proyek klien tidak menerima update induk otomatis",
              ],
            ],
          },
          {
            type: "table",
            caption: "Perintah per repo (sesuai package.json dan README; selisih versi pnpm mengikuti packageManager tiap repo)",
            headers: ["Repo", "Install", "Dev", "Lint", "Typecheck", "Test", "Build"],
            rows: [
              [
                "tampiloka (root dan @tampiloka/web)",
                "pnpm install",
                "pnpm dev (kedua app); pnpm dev:tampiloka untuk web saja",
                "pnpm lint; pnpm --filter @tampiloka/web lint",
                "pnpm typecheck; pnpm --filter @tampiloka/web typecheck (bun check)",
                "Tidak ada pnpm test root; pnpm verify:marketing saat web lokal jalan, plus test:forms dan test:mcp untuk web",
                "pnpm build; pnpm --filter @tampiloka/web build",
              ],
              [
                "tampiloka-core",
                "pnpm install",
                "pnpm dev:identity (http://127.0.0.1:8788)",
                "Tidak ada script lint root terdaftar; gerbang resminya pnpm verify",
                "pnpm typecheck",
                "pnpm test; pnpm verify menjalankan typecheck, test, lalu build",
                "pnpm build",
              ],
              [
                "tampiloka-app",
                "pnpm install --frozen-lockfile (setelah build sibling core dan cafe selesai)",
                "pnpm dev (Vite, port 5175)",
                "Tidak ada script lint root di package.json",
                "pnpm typecheck",
                "pnpm test",
                "pnpm build; build staging: pnpm build --mode staging; desktop signed: pnpm build:desktop:signed lewat infisical run",
              ],
              [
                "tampiloka-cafe",
                "pnpm install",
                "pnpm dev:starter; pnpm dev:demo",
                "Tidak ada lint root; pnpm --filter @tampiloka/cafe-core lint",
                "pnpm typecheck (seluruh workspace)",
                "pnpm test:core",
                "pnpm build:starter; pnpm build:demo; pnpm build:workspace-ui",
              ],
              [
                "tampiloka-templates",
                "pnpm install --frozen-lockfile",
                "pnpm dev:cafe; pnpm dev:commerce; pnpm dev:school; pnpm dev:booking",
                "pnpm lint:design (bukan lint kode umum)",
                "pnpm typecheck",
                "pnpm test:cli; pnpm test:registry; tes per template dan pnpm test:docs bila docs berubah",
                "pnpm build; pnpm build:cafe; pnpm build:commerce; pnpm build:school; pnpm build:booking",
              ],
            ],
          },
          {
            type: "code",
            label: "Clone lima repo berdampingan (Bash)",
            language: "bash",
            code: `# Satu folder induk berisi kelima repo berdampingan:
mkdir -p tampiloka-workspace
cd tampiloka-workspace
git clone https://github.com/soezyxstt/tampiloka.git
git clone https://github.com/soezyxstt/tampiloka-core.git
git clone https://github.com/soezyxstt/tampiloka-app.git
git clone https://github.com/soezyxstt/tampiloka-cafe.git
git clone https://github.com/soezyxstt/tampiloka-templates.git`,
            caption:
              "Layout sibling ini prasyarat: build portal di tampiloka-app menautkan paket dari tampiloka-core dan tampiloka-cafe, jadi kelimanya harus sejajar dalam satu folder induk.",
          },
          {
            type: "code",
            label: "Clone lima repo berdampingan (PowerShell)",
            language: "powershell",
            code: `# Satu folder induk berisi kelima repo berdampingan:
New-Item -ItemType Directory -Force tampiloka-workspace | Out-Null
Set-Location tampiloka-workspace
git clone https://github.com/soezyxstt/tampiloka.git
git clone https://github.com/soezyxstt/tampiloka-core.git
git clone https://github.com/soezyxstt/tampiloka-app.git
git clone https://github.com/soezyxstt/tampiloka-cafe.git
git clone https://github.com/soezyxstt/tampiloka-templates.git`,
            caption:
              "Perintah git clone-nya sama persis di kedua shell; yang berbeda hanya pembuatan folder induk dan perpindahan folder di awal.",
          },
          {
            type: "code",
            label: "Install, gerbang verifikasi & build per repo (Bash)",
            language: "bash",
            code: `# Dari folder induk workspace hasil clone di atas.
# Perintah dev adalah proses long-running: jalankan pada terminal terpisah
# (barisnya disertakan sebagai komentar agar urutan gerbang tidak terputus).

# --- soezyxstt/tampiloka (root monorepo + @tampiloka/web) ---
(
  cd tampiloka
  pnpm install
  pnpm lint
  pnpm --filter @tampiloka/web lint
  pnpm typecheck
  pnpm --filter @tampiloka/web typecheck
  pnpm build
  pnpm --filter @tampiloka/web build
  # dev (terminal terpisah): pnpm dev:tampiloka   # web saja
  # dev (terminal terpisah): pnpm dev             # kedua app
  # Tidak ada test root; saat web lokal menyala: pnpm verify:marketing
)

# --- soezyxstt/tampiloka-core ---
(
  cd tampiloka-core
  pnpm install
  pnpm verify   # typecheck + test + build (gerbang resmi repo ini)
  # dev (terminal terpisah): pnpm dev:identity   # http://127.0.0.1:8788
)

# --- soezyxstt/tampiloka-app ---
(
  cd tampiloka-app
  # Bangun sibling dulu: pnpm build di tampiloka-core dan
  # pnpm build:workspace-ui di tampiloka-cafe (lihat alur PR di bawah).
  pnpm install --frozen-lockfile
  pnpm typecheck
  pnpm test
  pnpm build
  # Tidak ada script lint root di repo ini.
  # Build staging: pnpm build --mode staging
  # dev (terminal terpisah): pnpm dev   # Vite, http://127.0.0.1:5175
)

# --- soezyxstt/tampiloka-cafe ---
(
  cd tampiloka-cafe
  pnpm install
  pnpm --filter @tampiloka/cafe-core lint
  pnpm typecheck
  pnpm test:core
  pnpm build:workspace-ui
  pnpm build:starter
  pnpm build:demo
  # dev (terminal terpisah): pnpm dev:starter
  # dev (terminal terpisah): pnpm dev:demo
)

# --- soezyxstt/tampiloka-templates ---
(
  cd tampiloka-templates
  pnpm install --frozen-lockfile
  pnpm tampiloka list
  pnpm lint:design
  pnpm typecheck
  pnpm test:cli
  pnpm test:registry
  pnpm build
  pnpm build:cafe
  pnpm build:commerce
  pnpm build:school
  pnpm build:booking
  # dev (terminal terpisah, satu per satu; school & booking sama-sama 5176):
  # pnpm dev:cafe | pnpm dev:commerce | pnpm dev:school | pnpm dev:booking
)`,
            caption:
              "Jalankan hanya perintah yang benar-benar ada di repo tujuan (tabel di atas): repo tanpa script lint/test root ditulis apa adanya. Klaim verifikasi di PR harus sama persis dengan perintah yang benar-benar dijalankan di sini.",
          },
          {
            type: "code",
            label: "Install, gerbang verifikasi & build per repo (PowerShell)",
            language: "powershell",
            code: `# Dari folder induk workspace hasil clone di atas.
# Push-Location/Pop-Location adalah padanan subshell ( ... ) di Bash.
# Perintah dev tetap dijalankan pada terminal PowerShell terpisah.

# --- soezyxstt/tampiloka (root monorepo + @tampiloka/web) ---
Push-Location tampiloka
pnpm install
pnpm lint
pnpm --filter @tampiloka/web lint
pnpm typecheck
pnpm --filter @tampiloka/web typecheck
pnpm build
pnpm --filter @tampiloka/web build
# dev (terminal terpisah): pnpm dev:tampiloka
# Tidak ada test root; saat web lokal menyala: pnpm verify:marketing
Pop-Location

# --- soezyxstt/tampiloka-core ---
Push-Location tampiloka-core
pnpm install
pnpm verify   # typecheck + test + build (gerbang resmi repo ini)
# dev (terminal terpisah): pnpm dev:identity   # http://127.0.0.1:8788
Pop-Location

# --- soezyxstt/tampiloka-app ---
Push-Location tampiloka-app
# Bangun sibling dulu: pnpm build di tampiloka-core dan
# pnpm build:workspace-ui di tampiloka-cafe (lihat alur PR di bawah).
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
pnpm build
# dev (terminal terpisah): pnpm dev   # Vite, http://127.0.0.1:5175
Pop-Location

# --- soezyxstt/tampiloka-cafe ---
Push-Location tampiloka-cafe
pnpm install
pnpm --filter @tampiloka/cafe-core lint
pnpm typecheck
pnpm test:core
pnpm build:workspace-ui
pnpm build:starter
pnpm build:demo
# dev (terminal terpisah): pnpm dev:starter  |  pnpm dev:demo
Pop-Location

# --- soezyxstt/tampiloka-templates ---
Push-Location tampiloka-templates
pnpm install --frozen-lockfile
pnpm tampiloka list
pnpm lint:design
pnpm typecheck
pnpm test:cli
pnpm test:registry
pnpm build
pnpm build:cafe
pnpm build:commerce
pnpm build:school
pnpm build:booking
# dev (terminal terpisah, satu per satu; school & booking sama-sama 5176):
# pnpm dev:cafe | pnpm dev:commerce | pnpm dev:school | pnpm dev:booking
Pop-Location`,
            caption:
              "Seluruh baris pnpm sama persis dengan blok Bash di atas; hanya navigasi foldernya PowerShell murni (Push-Location/Pop-Location).",
          },
          {
            type: "paragraph",
            text: "Status template non-Cafe di bawah ini berasal dari registry tampiloka-templates dan README root-nya. Status available berarti CLI boleh membuat proyek dari template itu; status tersebut bukan bukti bahwa demo publiknya sedang sehat. Katalog publik membaca registry dan public-demos.json secara terpisah, dan galeri marketing membaca feed katalog saat runtime tanpa perlu rebuild marketing.",
          },
          {
            type: "table",
            caption: "Status template non-Cafe (dan catatan operasionalnya)",
            headers: ["Template", "Status CLI", "Demo publik", "Dev, test, dan build dari root", "Catatan"],
            rows: [
              [
                "commerce",
                "available",
                "ecommerce.tampiloka.site",
                "pnpm dev:commerce; pnpm --filter @tampiloka/template-commerce test; pnpm build:commerce",
                "Level catalog, whatsapp, store, dan advanced; demo memakai sesi terpisah per pengunjung, bukan database klien",
              ],
              [
                "school",
                "available",
                "school.tampiloka.site",
                "pnpm dev:school; pnpm test:school; pnpm build:school",
                "Metadata katalog boleh menandai public dan ready, tetapi kesehatan Worker terdeploy dan preview harus diverifikasi terpisah",
              ],
              [
                "booking",
                "available",
                "booking.tampiloka.site",
                "pnpm dev:booking; pnpm test:booking; pnpm build:booking",
                "Implementasi server-backed; gerbang publikasinya origin terdeploy dan preview yang sudah lewat verifikasi, bukan build lokal",
              ],
              [
                "operations",
                "planned",
                "Belum ada di katalog publik",
                "pnpm dev:operations didokumentasikan untuk demo lokal; pnpm test:operations; typecheck dan build masih gerbang verifikasi di mesin yang memadai",
                "Implementasi domain, Worker, dan generator fixture ada; create publik tetap ditolak sampai verifikasi standalone dan runtime selesai",
              ],
              [
                "dashboard",
                "planned",
                "Belum ada",
                "Belum ditawarkan CLI",
                "Dicatat agar tidak tertukar dengan operations; jangan buat proyek dari template ini lewat CLI",
              ],
            ],
          },
          {
            type: "callout",
            tone: "info",
            title: "Port demo lokal bisa bertabrakan",
            body: "Commerce lokal berjalan di http://127.0.0.1:5174 dengan API lokal port 8787, cafe demo di http://127.0.0.1:4173, sedangkan school dan booking sama-sama memakai port 5176 secara default sehingga dijalankan bergantian. Perintah dev menyiapkan SQLite lokal untuk keluarga yang membutuhkannya; jangan arahkan dev lokal ke database demo atau produksi.",
          },
        ],
      },
      {
        id: "katalog-env-dan-sumber",
        heading: "Katalog Nama Environment Variable per Layanan",
        blocks: [
          {
            type: "paragraph",
            text: "Bagian ini hanya memetakan nama key ke folder Infisical prod atau sumber lokalnya. Infisical adalah sumber kebenaran nilai; GitHub Environments hanya menerima salinan lewat skrip sync dua fase; dan nilai tidak pernah ditulis ke repo. Variabel yang diawali VITE_ adalah konfigurasi build-time untuk browser, sehingga tidak boleh memuat secret apa pun.",
          },
          {
            type: "table",
            caption: "Nama key utama per layanan dan sumbernya (nama key saja)",
            headers: ["Layanan dan folder Infisical prod", "Nama key utama", "Sumber dan catatan"],
            rows: [
              [
                "Platform bersama, operator saja",
                "/platform/secrets: CLOUDFLARE_API_TOKEN, TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN, TAMPILOKA_TURSO_PLATFORM_TOKEN; /platform/vars: CLOUDFLARE_ACCOUNT_ID",
                "Dua token platform terakhir bersifat operator-only dan tidak pernah disinkronkan ke GitHub",
              ],
              [
                "Identity, /identity/secrets",
                "DATABASE_URL, DATABASE_AUTH_TOKEN, BETTER_AUTH_SECRET, INTROSPECTION_API_KEY, CLIENT_LANDING_PROVISIONING_KEY, RESEND_API_KEY, GOOGLE_CLIENT_SECRET",
                "Tiga key pertama untuk sesi dan introspeksi sudah terisi CSPRNG saat provisioning; sisanya diisi manual per checklist",
              ],
              [
                "Identity, /identity/vars",
                "BETTER_AUTH_URL, LOGIN_PAGE_URL, CONSENT_PAGE_URL, PORTAL_REDIRECT_URI, WEB_ADMIN_REDIRECT_URI, TRUSTED_ORIGINS, CLIENT_LANDING_DOMAIN_SUFFIXES, GOOGLE_SIGN_IN_ENABLED, GOOGLE_CLIENT_ID, EMAIL_FROM",
                "Public vars terisi otomatis saat provisioning; GOOGLE_CLIENT_ID dan EMAIL_FROM tetap membutuhkan aksi manual",
              ],
              [
                "Identity, push native",
                "NATIVE_PUSH_PUBLISHER_KEY, NATIVE_FCM_PROJECT_ID, NATIVE_FCM_CLIENT_EMAIL, NATIVE_FCM_PRIVATE_KEY, NATIVE_APNS_TEAM_ID, NATIVE_APNS_KEY_ID, NATIVE_APNS_PRIVATE_KEY, NATIVE_APNS_ENVIRONMENT, NATIVE_APNS_EXTERNAL_DISPATCHER",
                "Kunci induk push hanya di Core; credential per backend Cafe diterbitkan per scope outlet oleh Infisical",
              ],
              [
                "Portal dan build native, /portal/vars",
                "VITE_IDENTITY_BASE_URL, VITE_OAUTH_CLIENT_ID, VITE_OAUTH_REDIRECT_URI, VITE_NATIVE_OAUTH_CLIENT_ID, VITE_TRUSTED_SERVICE_ORIGINS, VITE_NATIVE_PUSH_ENABLED, VITE_MOBILE_UPDATE_MANIFEST",
                "Build-time vars untuk browser dan aplikasi terpasang; cocokkan pasangan origin staging atau produksi dengan Identity",
              ],
              [
                "Updater desktop dan deploy",
                "/native/vars: TAMPILOKA_UPDATER_ENDPOINT, TAMPILOKA_UPDATER_PUBLIC_KEY; proses deploy: CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN",
                "Bangun dengan infisical run untuk build signed; kredensial Cloudflare hanya dipakai CLI deploy, bukan tertanam di bundle web",
              ],
              [
                "Cafe per outlet, /clients/<client>/<outlet>/vars dan secrets",
                "TAMPILOKA_PROJECT_ID, TAMPILOKA_IDENTITY_URL, TAMPILOKA_ORG_ID, TAMPILOKA_SERVICE_INSTANCE_ID, TAMPILOKA_OUTLET_ID, TAMPILOKA_INTROSPECTION_API_KEY, TAMPILOKA_PORTAL_ORIGIN, CAFE_RUNTIME_MODE, CAFE_DEMO_DB, DATABASE_PROVIDER, TURSO_DATABASE_URL, TURSO_AUTH_TOKEN",
                "Satu outlet satu folder; salin nama key dari .env.example app klien ke .env.local lokal, tanpa mengarang nilai produksi",
              ],
              [
                "Rilis template, GitHub secrets repo templates",
                "CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN, TURSO_COMMERCE_AUTH_TOKEN, TURSO_SCHOOL_AUTH_TOKEN, TURSO_BOOKING_AUTH_TOKEN",
                "Dipakai workflow release-demos; token database per family hanya untuk database demo family itu",
              ],
              [
                "Commerce runtime (contoh kontrak template)",
                "DEMO_MODE, COMMERCE_LEVEL, DATABASE_URL, TURSO_DATABASE_URL, TURSO_AUTH_TOKEN, MIDTRANS_ENVIRONMENT, RESEND_API_KEY, MEMBER_EMAIL_FROM, S3_BUCKET, S3_ENDPOINT, S3_REGION, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY, S3_PUBLIC_URL, UPLOADTHING_TOKEN",
                "Ikuti README template commerce; proyek klien memakai database dan kredensial sendiri dengan DEMO_MODE nonaktif untuk produksi",
              ],
              [
                "Operations runtime (server saja)",
                "OPERATIONS_AUTH, BACKUP_SECRET",
                "Kredensial server operations; selector peran di frontend hanya untuk demo dan bukan pengganti autentikasi",
              ],
              [
                "Native signing, /native/vars dan /native/secrets",
                "ANDROID_UPLOAD_KEY_ALIAS; APPLE_TEAM_ID, APPLE_API_KEY_ID, APPLE_API_ISSUER_ID; ANDROID_UPLOAD_KEYSTORE_BASE64, ANDROID_UPLOAD_KEYSTORE_PASSWORD, ANDROID_UPLOAD_KEY_PASSWORD, GOOGLE_SERVICES_JSON_BASE64, ANDROID_GOOGLE_SERVICES_JSON_BASE64, APPLE_CERTIFICATE_P12_BASE64, APPLE_CERTIFICATE_PASSWORD, APPLE_PROVISIONING_PROFILE_BASE64, APPLE_API_PRIVATE_KEY_BASE64, APPLE_PUSH_KEY_BASE64, TAURI_SIGNING_PRIVATE_KEY, TAURI_SIGNING_PRIVATE_KEY_PASSWORD, WINDOWS_CODE_SIGNING_CERTIFICATE_P12_BASE64, WINDOWS_CODE_SIGNING_CERTIFICATE_PASSWORD",
                "Dua nama konfigurasi FCM tercatat di dua panduan; verifikasi nama yang dipakai workflow target sebelum rilis, file kunci tidak pernah masuk repo",
              ],
            ],
          },
          {
            type: "callout",
            tone: "security",
            title: "Aturan keras katalog ini",
            body: "Dokumentasi, PR, tiket, dan chat hanya boleh menyebut nama key. TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN dan TAMPILOKA_TURSO_PLATFORM_TOKEN tidak pernah masuk GitHub secrets. Variabel VITE_ tertanam saat build dan terlihat oleh browser, jadi jangan pernah menaruh token atau kata sandi di variabel VITE_. Bila nilai sempat tertulis di tempat yang salah, anggap bocor: revoke atau rotasi di provider, tulis ulang di Infisical, lalu sinkronkan ulang.",
            items: [
              "Infisical prod = sumber kebenaran nilai",
              "GitHub Environments = salinan deploy, bukan sumber edit",
              "Operator-only keys = tidak pernah disalin ke GitHub",
              "VITE_ = konfigurasi publik build-time, bukan tempat secret",
            ],
          },
          {
            type: "code",
            label: "Checklist nama key lokal (tanpa nilai)",
            language: "text",
            code: `# Tulis nama ini di .env.example atau .env.local app yang bersangkutan.
# Isi nilai hanya dari Infisical atau dari tutorial template itu sendiri.
#
# Identity lokal (Node, SQLite lokal secara default):
#   DATABASE_URL, BETTER_AUTH_URL, LOGIN_PAGE_URL,
#   PORTAL_REDIRECT_URI, WEB_ADMIN_REDIRECT_URI
#
# Cafe per klien (salin dari .env.example app):
#   DATABASE_PROVIDER, TURSO_DATABASE_URL, TURSO_AUTH_TOKEN
#
# Portal lokal:
#   VITE_IDENTITY_BASE_URL, VITE_OAUTH_REDIRECT_URI`,
            caption:
              "Mode Node Identity memakai database SQLite lokal secara default. Mode Turso membaca nilai lewat infisical run pada environment yang sudah dikonfirmasi.",
          },
        ],
      },
      {
        id: "checklist-secret-manual",
        heading: "Checklist Pengisian Secret Manual per Provider",
        blocks: [
          {
            type: "paragraph",
            text: "Ringkasan ini mengikuti manual-secrets-guide untuk Infisical prod. Beberapa secret sudah terisi otomatis saat provisioning dan tidak boleh ditimpa sembarangan: BETTER_AUTH_SECRET, INTROSPECTION_API_KEY, dan CLIENT_LANDING_PROVISIONING_KEY di /identity/secrets, beserta public vars di /platform/vars, /identity/vars, dan /portal/vars. Tugas manual adalah mengisi placeholder kosong di bawah ini lewat UI Infisical langsung ke folder yang benar, lalu memverifikasi bahwa public vars tidak kosong.",
          },
          {
            type: "table",
            caption: "Checklist manual per provider (nama key dan folder saja)",
            headers: ["Bab provider", "Yang diisi manual", "Selesai bila"],
            rows: [
              [
                "A. Cloudflare",
                "Dua custom token terpisah di /platform/secrets: CLOUDFLARE_API_TOKEN untuk deploy web, dan TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN khusus CLI Cafe per-klien dengan izin R2",
                "Keduanya hanya untuk akun dan zona tampiloka.site yang benar; token Cafe tidak pernah dipakai menyentuh cafe.tampiloka.site",
              ],
              [
                "B. Turso",
                "DATABASE_URL dan DATABASE_AUTH_TOKEN di /identity/secrets untuk database identitas; TAMPILOKA_TURSO_PLATFORM_TOKEN di /platform/secrets",
                "Org aktif adalah org Tampiloka, database identitas berada di group produksi, dan token platform hanya read, db:create, dan db:mint-token pada group itu",
              ],
              [
                "C. Resend",
                "RESEND_API_KEY di /identity/secrets dan EMAIL_FROM di /identity/vars",
                "Domain tampiloka.site berstatus Verified di Resend dengan record SPF, DKIM, dan DMARC DNS-only; tanpa ini verifikasi email dan reset kata sandi tidak terkirim",
              ],
              [
                "D. Google OAuth (kondisional)",
                "GOOGLE_CLIENT_ID di /identity/vars dan GOOGLE_CLIENT_SECRET di /identity/secrets, hanya bila Google Sign-In diaktifkan",
                "Halaman privacy dan terms sudah live, consent screen terbit ke Production, redirect persis ke callback Google Identity, lalu GOOGLE_SIGN_IN_ENABLED disetel true",
              ],
              [
                "E. Native store (opsional)",
                "Key signing Android, Apple, Tauri updater, dan Windows Authenticode di /native/vars dan /native/secrets",
                "Tidak memblokir go-live web dan POS; file kunci disimpan terenkripsi di luar repo dan hanya dikerjakan saat rilis store atau desktop signed",
              ],
            ],
          },
          {
            type: "checklist",
            title: "Checklist sebelum menjalankan sync dan go-live",
            items: [
              {
                label: "Verifikasi public vars tidak kosong",
                detail: "Periksa /platform/vars, /identity/vars, dan /portal/vars; jangan mengarang nilai baru untuk key yang sudah terisi provisioning.",
              },
              {
                label: "Isi dua token Cloudflare secara terpisah",
                detail: "CLOUDFLARE_API_TOKEN dan TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN tidak saling menggantikan; token kedua tidak disinkronkan ke GitHub.",
              },
              {
                label: "Verifikasi org Turso sebelum membuat resource",
                detail: "Jangan membuat group atau database produksi di org lain dan jangan memakai token org lain untuk provisioning Tampiloka.",
              },
              {
                label: "Konfirmasi domain pengirim Resend",
                detail: "EMAIL_FROM harus memakai domain yang sudah terverifikasi; kunci Resend cukup izin mengirim dan dibatasi ke domain itu bila UI menawarkannya.",
              },
              {
                label: "Jaga toggle Google tetap false sampai siap",
                detail: "Selama GOOGLE_CLIENT_ID atau GOOGLE_CLIENT_SECRET kosong, biarkan GOOGLE_SIGN_IN_ENABLED bernilai false agar statusnya skipped, bukan missing.",
              },
              {
                label: "Jangan rotasi secret CSPRNG provisioning tanpa alasan",
                detail: "BETTER_AUTH_SECRET, INTROSPECTION_API_KEY, dan CLIENT_LANDING_PROVISIONING_KEY yang sudah terisi hanya dirotasi lewat prosedur rotasi yang disengaja.",
              },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Sync gagal tertutup selama key wajib kosong",
            body: "Skrip sync-prod-to-github.mjs membaca /platform, /identity, dan /portal pada environment prod serta gagal tertutup selama key wajib masih kosong, sambil hanya mencetak nama key dan folder yang kurang. Pola kerjanya dua fase: checklist read-only lebih dulu, lalu apply dengan konfirmasi prod yang menulis lewat stdin. GOOGLE_SIGN_IN_ENABLED=false membuat kedua key Google dilaporkan skipped; nilai true tanpa kedua key, atau nilai selain true dan false, akan ditolak.",
          },
          {
            type: "code",
            label: "Urutan cek kesiapan dan deploy setelah secret terisi",
            language: "bash",
            code: `# Dari root project operator (bukan dari dalam repo aplikasi):
# butuh nama env proses TAMPILOKA_INFISICAL_PROJECT_ID; nilai tidak pernah dicetak.
node scripts/sync-prod-to-github.mjs --dry-run
node scripts/sync-prod-to-github.mjs --apply --confirm-prod

# Deploy produksi berurutan: Identity lebih dulu, baru Portal.
gh workflow run deploy-identity-production.yml --repo soezyxstt/tampiloka-core --ref main
gh workflow run deploy-portal-production.yml --repo soezyxstt/tampiloka-app --ref main`,
            caption:
              "Tanpa konfirmasi prod, apply ditolak sebelum ada network call. Verifikasi hostname publik sebelum onboarding klien pertama.",
          },
        ],
      },
      {
        id: "alur-pr-verifikasi-lokal",
        heading: "Alur PR, Verifikasi Lokal Wajib, dan Deploy Produksi",
        blocks: [
          {
            type: "paragraph",
            text: "Perubahan dikerjakan per repo dengan branch dari main, lalu diverifikasi lokal dengan perintah yang benar-benar ada di repo itu sebelum PR dibuka. Repo ekosistem terpisah, sehingga perubahan lintas-repo dinyatakan eksplisit di PR: paket sibling yang harus dibangun lebih dulu, revisi core yang dipatok build portal, dan urutan deploy Identity sebelum Portal. Deploy produksi tidak pernah dari branch fitur atau mesin lokal; workflow produksinya manual dari main.",
          },
          {
            type: "steps",
            title: "Alur PR dari branch sampai merge",
            steps: [
              {
                title: "Branch dari main dan batasi scope satu repo",
                description:
                  "Buat branch dari main pada repo tujuan. Jangan ikut meng-commit .env, nilai secret, node_modules, hasil build, atau file kunci signing. Perubahan yang menyentuh repo sibling ditulis sebagai dependensi PR, bukan dicampur diam-diam.",
              },
              {
                title: "Install dan build sibling yang ditautkan",
                description:
                  "Jalankan install dengan lockfile repo tujuan. Untuk portal app, bangun paket tertaut dari tampiloka-core dan workspace-ui tampiloka-cafe lebih dulu; untuk perubahan core yang mengubah kontrak, sebutkan revisi core yang dipakai build portal.",
                code: `# Contoh urutan sibling untuk portal:
# di tampiloka-core:   pnpm build
# di tampiloka-cafe:   pnpm build:workspace-ui
# di tampiloka-app:    pnpm install --frozen-lockfile`,
              },
              {
                title: "Jalankan gerbang lokal repo tujuan",
                description:
                  "Jalankan lint bila scriptnya ada, lalu typecheck, test, dan build. Bila repo tidak punya script lint root, tulis hal itu di PR apa adanya; jangan menggantinya dengan klaim lulus. Untuk tampiloka web, jalankan juga verify:marketing dengan web lokal yang menyala dan MARKETING_ORIGIN bila portnya bukan bawaan.",
                code: `# Contoh gerbang core:
pnpm verify

# Contoh gerbang templates untuk perubahan CLI atau registry:
pnpm test:cli
pnpm test:registry
pnpm typecheck`,
              },
              {
                title: "Verifikasi perilaku, bukan hanya build",
                description:
                  "Jalankan alur pelanggan sampai staf untuk template dan Cafe, uji fitur perangkat di perangkat fisik untuk app native, dan pastikan endpoint deployment Cafe memeriksa marker proyek, organisasi, layanan, outlet, dan skema. Build hijau saja tidak memverifikasi fitur perangkat maupun kesehatan demo terdeploy.",
              },
              {
                title: "Tulis PR yang bisa diaudit",
                description:
                  "Cantumkan perintah verifikasi dan hasilnya, repo dan branch yang disentuh, environment dan domain yang terdampak, serta pernyataan eksplisit bahwa demo publik tidak disentuh. Sebutkan nama key bila konfigurasi berubah, tidak pernah nilainya. Sertakan cara rollback singkat bila perubahan menyentuh deploy atau migrasi.",
              },
              {
                title: "Merge ke main, lalu deploy manual terpisah",
                description:
                  "Workflow produksi Identity dan Portal hanya dispatch manual dari main dengan input konfirmasi. Urutannya Identity lebih dulu karena portal dan web bergantung padanya, lalu verifikasi probe berurutan: auth ready, portal, health outlet, dan bukti deployment.",
                code: `curl -s https://auth.tampiloka.site/ready
curl -s https://<client-slug>.clients.tampiloka.site/health
curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
              },
            ],
          },
          {
            type: "table",
            caption: "Gerbang lokal minimum per repo sebelum PR siap review",
            headers: ["Repo", "Gerbang minimum", "Verifikasi khusus yang sering terlewat"],
            rows: [
              [
                "tampiloka",
                "pnpm lint dan pnpm typecheck pada workspace terdampak; pnpm build untuk perubahan web",
                "pnpm verify:marketing saat web lokal jalan; MARKETING_ORIGIN bila port berubah; gambar marketing mengikuti manifest gambar repo",
              ],
              [
                "tampiloka-core",
                "pnpm verify (typecheck, test, build)",
                "Provision hanya pada database yang sudah dikonfirmasi dan dicadangkan; uji native memakai database SQLite lokal dan origin loopback yang sama",
              ],
              [
                "tampiloka-app",
                "pnpm typecheck dan pnpm test; pnpm build untuk perubahan portal",
                "Link OAuth, biometrik, kamera, lokasi, dan notifikasi diuji di perangkat fisik; verify receipt browser memakai nama env lokal CAFE_E2E_BROWSER dan RECEIPT_SCREENSHOT",
              ],
              [
                "tampiloka-cafe",
                "pnpm typecheck dan pnpm test:core",
                "Ukuran bundle Worker diperiksa dengan Wrangler dry-run; endpoint deployment diverifikasi sebelum backend POS dipakai CLI",
              ],
              [
                "tampiloka-templates",
                "pnpm typecheck; pnpm test:cli dan pnpm test:registry; tes dan build template terdampak",
                "Generator dan doctor dijalankan pada proyek hasil create; alur browser pelanggan sampai staf, bukan hanya vite build",
              ],
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Tidak ada script bukan berarti boleh diam",
            body: "Beberapa repo tidak punya script lint root atau script test root. Dalam PR, tulis status sebenarnya per gerbang: dijalankan dan lulus, dijalankan dan gagal dengan temuan, atau tidak tersedia di repo itu. Reviewer menilai dari kejujuran status itu, bukan dari panjangnya daftar perintah yang diklaim.",
          },
        ],
      },
      {
        id: "publikasi-demo-publik",
        heading: "Publikasi Demo Publik Tanpa Mengganggu Demo yang Live",
        blocks: [
          {
            type: "paragraph",
            text: "Demo publik adalah jalur rilis terpisah dari operasi produksi klien. Demo memakai data contoh dan database demo sendiri; konfigurasi produksi klien punya database dan secret sendiri. Publikasi demo berjalan dari main lewat workflow rilis yang terverifikasi, sedangkan katalog publik diterbitkan terpisah dan dibaca marketing saat runtime. Tidak ada perintah deploy produksi operator yang boleh diarahkan ke hostname demo.",
          },
          {
            type: "steps",
            title: "Urutan publikasi demo dan katalog",
            steps: [
              {
                title: "Deploy dan verifikasi demo lebih dulu",
                description:
                  "Demo target harus benar-benar terdeploy dan dapat dibuka sebelum entri katalognya ditandai public dan ready. Siapkan thumbnail dari demo yang live pada viewport 1280 x 800 sebagai WebP rasio 8:5, bukan dari tangkapan lokal yang belum terbit.",
              },
              {
                title: "Daftarkan pada registry dan public-demos",
                description:
                  "Tambahkan template, preset, family, dan mode ke registry kanonis templates.json dan public-demos.json dengan ID stabil, copy dwibahasa, URL HTTPS thumbnail, route yang benar, visibility public, ready true, dan status available. Nama tampilan boleh berubah; ID dan URL demo tidak boleh berubah diam-diam.",
              },
              {
                title: "Validasi dan bangun katalog, lalu periksa JSON-nya",
                description:
                  "Jalankan tes katalog dan skrip build katalog. Periksa JSON hasil generate sebelum merge: tidak boleh ada kontak privat, kredensial, URL layanan internal, pekerjaan klien yang belum terbit, atau path repo. Galat validasi atau katalog kosong menghentikan publikasi sebelum ada update live.",
                code: `node --test packages/registry/tests/public-catalog.test.mjs
node scripts/build-public-catalog.mjs`,
              },
              {
                title: "Merge ke main dan biarkan workflow yang menerbitkan",
                description:
                  "Perubahan sumber demo di main memicu workflow release-demos untuk menguji, membangun, dan menerbitkan demo. Workflow publish-catalog memvalidasi PR dan menerbitkan katalog di main secara independen; kegagalan build membiarkan versi katalog sebelumnya tetap dilayani.",
              },
              {
                title: "Verifikasi feed dan galeri dwibahasa",
                description:
                  "Periksa feed https://catalog.tampiloka.site/catalog.v1.json dan galeri /templates pada tampiloka.site dalam bahasa Indonesia dan Inggris. Family, demo, thumbnail, dan mode harus muncul tanpa perubahan source marketing, dan pilihan mode membuka preview yang dimaksud.",
                code: `curl -s https://catalog.tampiloka.site/catalog.v1.json
# Lalu buka galeri /templates versi id dan en di browser
# dan klik satu demo serta satu mode untuk memastikan URL-nya benar.`,
              },
            ],
          },
          {
            type: "table",
            caption: "Tiga jalur publikasi yang tidak boleh tertukar",
            headers: ["Jalur", "Pemicu", "Hasilnya", "Guardrail"],
            rows: [
              [
                "Release demo templates",
                "Push ke main atau dispatch manual dari main",
                "Demo Cafe Pages serta Worker commerce, school, dan booking teruji dan terbit dengan identitas build dan bukti alur pelanggan-staf",
                "Nonaktifkan deployment Git otomatis Cafe dari repo lama agar tidak menimpa build yang sudah diverifikasi",
              ],
              [
                "Workflow demo lama tampiloka-cafe",
                "Push ke main pada apps/demo dan packages, atau dispatch manual",
                "Showcase apps/demo ke Cloudflare Pages cafe.tampiloka.site",
                "Jangan pakai token produksi operator untuk menyentuh demo; perbaikan demo lewat jalur rilis demo, bukan jalur deploy klien",
              ],
              [
                "Katalog publik templates",
                "PR tervalidasi dan push ke main lewat publish-catalog",
                "Feed catalog.v1.json yang dibaca marketing saat runtime",
                "Jangan memelihara daftar kedua secara manual di marketing; jangan tandai ready dari build lokal atau URL preview karangan",
              ],
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Jangan ganggu cafe.tampiloka.site dan demo sejenis dengan jalur produksi",
            body: "cafe.tampiloka.site, ecommerce.tampiloka.site, school.tampiloka.site, dan booking.tampiloka.site adalah demo publik. Token deploy produksi, perintah tampiloka deploy dengan konfirmasi produksi, sync secret produksi, dan load test produksi tidak pernah diarahkan ke hostname itu. Target produksi klien selalu domain klien secara eksplisit, misalnya <client>.clients.tampiloka.site. Bila demo rusak, perbaiki lewat workflow rilis demo di main; bila outlet produksi rusak, jangan memperbaiki demo sebagai pengganti dan jangan menjadikan demo sebagai bukti kesehatan produksi.",
            items: [
              "Demo memakai data contoh dan database demo sendiri",
              "Produksi klien memakai DEMO_MODE nonaktif, database sendiri, dan secret sendiri",
              "Status available dan flag ready bukan bukti demo sedang sehat",
              "Katalog gagal terbit lebih aman daripada katalog baru yang salah",
            ],
          },
          {
            type: "comparison",
            leftTitle: "Jalur demo publik",
            rightTitle: "Jalur produksi klien",
            leftBadge: "Workflow rilis",
            rightBadge: "Konfirmasi eksplisit",
            rows: [
              {
                topic: "Sumber perubahan",
                left: "Merge ke main di repo pemilik demo dan katalog",
                right: "CLI operator dengan --env production dan --confirm-production",
              },
              {
                topic: "Data",
                left: "Data contoh pada runtime demo yang terisolasi",
                right: "Database dan bucket privat per outlet klien",
              },
              {
                topic: "Bukti selesai",
                left: "Demo terdeploy, preview benar, feed katalog, dan galeri id-en",
                right: "health sehat dan /api/v1/deployment mengembalikan verified true",
              },
              {
                topic: "Larangan",
                left: "Jangan deploy produksi ke hostname demo",
                right: "Jangan memakai database, token, atau bucket demo untuk klien",
              },
            ],
          },
        ],
      },
    ],
  },
  en: {
    slug: "developer-setup",
    track: "internal",
    locale: "en",
    title: "Local Setup, Repository & Developer Template Catalog",
    summary:
      "Developer machine prerequisites, the five core repos and template map, the Infisical env-var name catalog, the manual secrets checklist, the PR workflow, and public demo publishing.",
    readingTimeMinutes: 15,
    lastUpdated: "2026-12-07",
    leadVisual: "system-architecture",
    sections: [
      {
        id: "prasyarat-lokal",
        heading: "Local Environment Prerequisites",
        blocks: [
          {
            type: "visual",
            visualId: "system-architecture",
            title: "The repo map built from a developer machine",
            caption:
              "The five core repos sit side by side in one parent folder. The app portal links packages from sibling tampiloka-core and tampiloka-cafe repos, so cross-repo build order matters.",
          },
          {
            type: "paragraph",
            text: "Tampiloka development always happens on a local machine with five sibling repos, never from one isolated repo. Install tools at the version each repo pins, not one global version for every repo: Node follows each repo's engines field and pnpm follows its packageManager field, selected via Corepack or a global pnpm matching that repo's README. Default local modes (local SQLite or PGlite) need no secret values at all; production values come only through Infisical and are never written to repo files, tickets, or chat.",
          },
          {
            type: "table",
            caption: "Prerequisite tools per repo and when each tool is required",
            headers: ["Tool", "Version / source of truth", "Used for", "Notes"],
            rows: [
              [
                "Node.js",
                ">= 22.12.0 (tampiloka-core, tampiloka-cafe); >= 22.18.0 (tampiloka-templates, CI uses 24)",
                "Every repo: dev, test, typecheck, build",
                "Pick one version satisfying all engines; don't downgrade for a single repo",
              ],
              [
                "pnpm",
                "Per repo packageManager: tampiloka pnpm@11.19.0; tampiloka-core and tampiloka-app pnpm@12.21.0; tampiloka-cafe and tampiloka-templates pnpm@10.28.2",
                "Install, dev, lint, typecheck, test, and build in every workspace",
                "Use Corepack so the version follows the repo folder; never overwrite another repo's lockfile",
              ],
              [
                "Bun",
                "Only where a repo script calls bun",
                "tampiloka web: typecheck (bun check) plus forms and mcp tests (bun test)",
                "Not a core prerequisite for tampiloka-core, tampiloka-app, tampiloka-cafe, or tampiloka-templates per their READMEs",
              ],
              [
                "Wrangler",
                "From the repo lockfile, not the latest global version",
                "Cafe Worker bundle-size checks (dry-run) and template plus portal Worker deploys",
                "tampiloka-app's README deploys via pnpm dlx cf@1.0.0-beta.29; cafe runs wrangler from @tampiloka/cafe-core",
              ],
              [
                "Infisical CLI",
                "Operator CLI with Universal Auth",
                "Running builds and deploys against staging or production env without writing values to files",
                "Session lives in process memory only; process key names are TAMPILOKA_INFISICAL_PROJECT_ID and TAMPILOKA_INFISICAL_AUTH_FILE",
              ],
              [
                "GitHub CLI (gh)",
                "Operator CLI signed in to the correct org",
                "Secret sync via stdin and manual production workflow dispatch",
                "Secret values go only via stdin to gh secret set or gh variable set, never through shell arguments",
              ],
              [
                "Docker",
                "Optional, only when a specific local task needs it",
                "Task-specific local services or tests outside the default README flows",
                "Not a core prerequisite for any of the five repos: default dev uses local SQLite or PGlite and the browser demo",
              ],
              [
                "Android SDK and JDK 21",
                "Per android/README.md in tampiloka-app",
                "Local Android builds with Capacitor (assembleDebug)",
                "iOS needs macOS, Xcode, and CocoaPods; signed desktop uses the app repo's Tauri toolchain",
              ],
              [
                "Turso CLI",
                "Operator CLI, provisioning only",
                "Creating the production group and databases in manual-secret checklist chapter B",
                "Not needed for local SQLite dev; verify the Tampiloka org before creating anything",
              ],
            ],
          },
          {
            type: "code",
            label: "Quick per-folder version check",
            language: "bash",
            code: `# Run inside the repo folder you are working in:
# the active pnpm version must follow that repo's packageManager.
node --version
pnpm --version
bun --version   # only where the repo uses bun scripts (e.g. tampiloka web)

# Wrangler comes from repo dependencies, e.g. in tampiloka-cafe:
WRANGLER_SEND_METRICS=false pnpm --filter @tampiloka/cafe-core exec wrangler --version

# Infisical only for builds or deploys that use Infisical env:
infisical --version`,
            caption:
              "Version numbers may differ between repo folders. Forcing one pnpm version across all lockfiles is the mistake.",
          },
          {
            type: "code",
            label: "Quick per-folder version check (PowerShell)",
            language: "powershell",
            code: `# Run inside the repo folder you are working in:
# the active pnpm version must follow that repo's packageManager.
node --version
pnpm --version
bun --version   # only where the repo uses bun scripts (e.g. tampiloka web)

# Wrangler comes from repo dependencies, e.g. in tampiloka-cafe:
$env:WRANGLER_SEND_METRICS = "false"
pnpm --filter @tampiloka/cafe-core exec wrangler --version
Remove-Item Env:WRANGLER_SEND_METRICS -ErrorAction SilentlyContinue

# Infisical only for builds or deploys that use Infisical env:
infisical --version`,
            caption:
              "In PowerShell, temporary env vars use $env:... and are removed again with Remove-Item Env:... (the counterpart of WRANGLER_SEND_METRICS=false in Bash).",
          },
          {
            type: "callout",
            tone: "warning",
            title: "Sibling layout is part of the prerequisites",
            body: "The portal in tampiloka-app links packages from the sibling tampiloka-core and tampiloka-cafe repos. Build those linked packages first (pnpm build in core and build:workspace-ui in cafe) before building the portal. Never copy node_modules between repos, and never run a production install with secret values pasted into a personal shell.",
            items: [
              "One parent folder holding all five repos side by side",
              "Sibling build order: core and cafe workspace-ui before the app portal",
              "Default local modes need no production secrets at all",
            ],
          },
        ],
      },
      {
        id: "peta-repo-dan-perintah",
        heading: "The Five Core Repos, Non-Cafe Templates, and Their Commands",
        blocks: [
          {
            type: "paragraph",
            text: "The ecosystem runs from five core repos with separate data and domain boundaries. The first table maps each repo's ownership. The second table lists the install, dev, lint, typecheck, test, and build commands that actually exist in each repo's package.json and README; where a repo has no root lint script, the table says so plainly so a PR never claims a gate it never ran.",
          },
          {
            type: "table",
            caption: "The five core repos at a glance",
            headers: ["Repo", "Surface", "Responsibility", "Hard boundary"],
            rows: [
              [
                "soezyxstt/tampiloka",
                "tampiloka.site (marketing, CMS, and /docs); the root monorepo also contains Temura",
                "@tampiloka/web in apps/tampiloka, the shared brand-system package, and this docs portal",
                "Stores no per-outlet POS data",
              ],
              [
                "soezyxstt/tampiloka-core",
                "auth.tampiloka.site (Identity Worker)",
                "Identity, sessions, RBAC, access introspection, and client plus landing registration",
                "Turso identity database tampiloka-prd-identity; admin is not an env var",
              ],
              [
                "soezyxstt/tampiloka-app",
                "app.tampiloka.site (Portal)",
                "Web portal, Capacitor Android, optional iOS, and the Tauri Windows desktop app",
                "Native releases only from this repo and only from main",
              ],
              [
                "soezyxstt/tampiloka-cafe",
                "Per-outlet Cafe POS runtime and the public apps/demo demo",
                "@tampiloka/cafe-core as the single source of truth for menu, ordering, POS, and kitchen",
                "The cafe.tampiloka.site demo is never touched by production operations tokens",
              ],
              [
                "soezyxstt/tampiloka-templates",
                "The tampiloka CLI and the public demo catalog",
                "Project generator, template registry, doctor, deploy, and demo release evidence",
                "The CLI refuses planned templates; client projects never receive automatic parent updates",
              ],
            ],
          },
          {
            type: "table",
            caption: "Commands per repo (per package.json and README; pnpm versions follow each repo's packageManager)",
            headers: ["Repo", "Install", "Dev", "Lint", "Typecheck", "Test", "Build"],
            rows: [
              [
                "tampiloka (root and @tampiloka/web)",
                "pnpm install",
                "pnpm dev (both apps); pnpm dev:tampiloka for web only",
                "pnpm lint; pnpm --filter @tampiloka/web lint",
                "pnpm typecheck; pnpm --filter @tampiloka/web typecheck (bun check)",
                "No root pnpm test; pnpm verify:marketing with the local web app running, plus test:forms and test:mcp for web",
                "pnpm build; pnpm --filter @tampiloka/web build",
              ],
              [
                "tampiloka-core",
                "pnpm install",
                "pnpm dev:identity (http://127.0.0.1:8788)",
                "No root lint script registered; its official gate is pnpm verify",
                "pnpm typecheck",
                "pnpm test; pnpm verify runs typecheck, test, then build",
                "pnpm build",
              ],
              [
                "tampiloka-app",
                "pnpm install --frozen-lockfile (after sibling core and cafe builds finish)",
                "pnpm dev (Vite, port 5175)",
                "No root lint script in package.json",
                "pnpm typecheck",
                "pnpm test",
                "pnpm build; staging build: pnpm build --mode staging; signed desktop: pnpm build:desktop:signed via infisical run",
              ],
              [
                "tampiloka-cafe",
                "pnpm install",
                "pnpm dev:starter; pnpm dev:demo",
                "No root lint; pnpm --filter @tampiloka/cafe-core lint",
                "pnpm typecheck (whole workspace)",
                "pnpm test:core",
                "pnpm build:starter; pnpm build:demo; pnpm build:workspace-ui",
              ],
              [
                "tampiloka-templates",
                "pnpm install --frozen-lockfile",
                "pnpm dev:cafe; pnpm dev:commerce; pnpm dev:school; pnpm dev:booking",
                "pnpm lint:design (not a general code lint)",
                "pnpm typecheck",
                "pnpm test:cli; pnpm test:registry; per-template tests and pnpm test:docs when docs change",
                "pnpm build; pnpm build:cafe; pnpm build:commerce; pnpm build:school; pnpm build:booking",
              ],
            ],
          },
          {
            type: "code",
            label: "Clone the five repos side by side (Bash)",
            language: "bash",
            code: `# One parent folder holding all five repos side by side:
mkdir -p tampiloka-workspace
cd tampiloka-workspace
git clone https://github.com/soezyxstt/tampiloka.git
git clone https://github.com/soezyxstt/tampiloka-core.git
git clone https://github.com/soezyxstt/tampiloka-app.git
git clone https://github.com/soezyxstt/tampiloka-cafe.git
git clone https://github.com/soezyxstt/tampiloka-templates.git`,
            caption:
              "This sibling layout is a prerequisite: the portal build in tampiloka-app links packages from tampiloka-core and tampiloka-cafe, so all five must sit side by side in one parent folder.",
          },
          {
            type: "code",
            label: "Clone the five repos side by side (PowerShell)",
            language: "powershell",
            code: `# One parent folder holding all five repos side by side:
New-Item -ItemType Directory -Force tampiloka-workspace | Out-Null
Set-Location tampiloka-workspace
git clone https://github.com/soezyxstt/tampiloka.git
git clone https://github.com/soezyxstt/tampiloka-core.git
git clone https://github.com/soezyxstt/tampiloka-app.git
git clone https://github.com/soezyxstt/tampiloka-cafe.git
git clone https://github.com/soezyxstt/tampiloka-templates.git`,
            caption:
              "The git clone commands are identical in both shells; only the parent-folder creation and folder change at the start differ.",
          },
          {
            type: "code",
            label: "Install, verification gates & build per repo (Bash)",
            language: "bash",
            code: `# From the workspace parent folder cloned above.
# Dev commands are long-running: run them in a separate terminal
# (their lines are included as comments so the gate sequence is not cut).

# --- soezyxstt/tampiloka (root monorepo + @tampiloka/web) ---
(
  cd tampiloka
  pnpm install
  pnpm lint
  pnpm --filter @tampiloka/web lint
  pnpm typecheck
  pnpm --filter @tampiloka/web typecheck
  pnpm build
  pnpm --filter @tampiloka/web build
  # dev (separate terminal): pnpm dev:tampiloka   # web only
  # dev (separate terminal): pnpm dev             # both apps
  # No root test; with the local web app up: pnpm verify:marketing
)

# --- soezyxstt/tampiloka-core ---
(
  cd tampiloka-core
  pnpm install
  pnpm verify   # typecheck + test + build (this repo's official gate)
  # dev (separate terminal): pnpm dev:identity   # http://127.0.0.1:8788
)

# --- soezyxstt/tampiloka-app ---
(
  cd tampiloka-app
  # Build siblings first: pnpm build in tampiloka-core and
  # pnpm build:workspace-ui in tampiloka-cafe (see the PR flow below).
  pnpm install --frozen-lockfile
  pnpm typecheck
  pnpm test
  pnpm build
  # No root lint script in this repo.
  # Staging build: pnpm build --mode staging
  # dev (separate terminal): pnpm dev   # Vite, http://127.0.0.1:5175
)

# --- soezyxstt/tampiloka-cafe ---
(
  cd tampiloka-cafe
  pnpm install
  pnpm --filter @tampiloka/cafe-core lint
  pnpm typecheck
  pnpm test:core
  pnpm build:workspace-ui
  pnpm build:starter
  pnpm build:demo
  # dev (separate terminal): pnpm dev:starter
  # dev (separate terminal): pnpm dev:demo
)

# --- soezyxstt/tampiloka-templates ---
(
  cd tampiloka-templates
  pnpm install --frozen-lockfile
  pnpm tampiloka list
  pnpm lint:design
  pnpm typecheck
  pnpm test:cli
  pnpm test:registry
  pnpm build
  pnpm build:cafe
  pnpm build:commerce
  pnpm build:school
  pnpm build:booking
  # dev (separate terminal, one at a time; school & booking both use 5176):
  # pnpm dev:cafe | pnpm dev:commerce | pnpm dev:school | pnpm dev:booking
)`,
            caption:
              "Run only commands that actually exist in the target repo (table above): repos without a root lint/test script are written as-is. A PR's verification claims must match exactly what was actually run here.",
          },
          {
            type: "code",
            label: "Install, verification gates & build per repo (PowerShell)",
            language: "powershell",
            code: `# From the workspace parent folder cloned above.
# Push-Location/Pop-Location is the counterpart of the Bash ( ... ) subshell.
# Dev commands still run in a separate PowerShell terminal.

# --- soezyxstt/tampiloka (root monorepo + @tampiloka/web) ---
Push-Location tampiloka
pnpm install
pnpm lint
pnpm --filter @tampiloka/web lint
pnpm typecheck
pnpm --filter @tampiloka/web typecheck
pnpm build
pnpm --filter @tampiloka/web build
# dev (separate terminal): pnpm dev:tampiloka
# No root test; with the local web app up: pnpm verify:marketing
Pop-Location

# --- soezyxstt/tampiloka-core ---
Push-Location tampiloka-core
pnpm install
pnpm verify   # typecheck + test + build (this repo's official gate)
# dev (separate terminal): pnpm dev:identity   # http://127.0.0.1:8788
Pop-Location

# --- soezyxstt/tampiloka-app ---
Push-Location tampiloka-app
# Build siblings first: pnpm build in tampiloka-core and
# pnpm build:workspace-ui in tampiloka-cafe (see the PR flow below).
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
pnpm build
# dev (separate terminal): pnpm dev   # Vite, http://127.0.0.1:5175
Pop-Location

# --- soezyxstt/tampiloka-cafe ---
Push-Location tampiloka-cafe
pnpm install
pnpm --filter @tampiloka/cafe-core lint
pnpm typecheck
pnpm test:core
pnpm build:workspace-ui
pnpm build:starter
pnpm build:demo
# dev (separate terminal): pnpm dev:starter  |  pnpm dev:demo
Pop-Location

# --- soezyxstt/tampiloka-templates ---
Push-Location tampiloka-templates
pnpm install --frozen-lockfile
pnpm tampiloka list
pnpm lint:design
pnpm typecheck
pnpm test:cli
pnpm test:registry
pnpm build
pnpm build:cafe
pnpm build:commerce
pnpm build:school
pnpm build:booking
# dev (separate terminal, one at a time; school & booking both use 5176):
# pnpm dev:cafe | pnpm dev:commerce | pnpm dev:school | pnpm dev:booking
Pop-Location`,
            caption:
              "Every pnpm line is identical to the Bash block above; only the folder navigation is pure PowerShell (Push-Location/Pop-Location).",
          },
          {
            type: "paragraph",
            text: "The non-Cafe template statuses below come from the tampiloka-templates registry and its root README. An available status means the CLI may create projects from that template; it is not proof that its public demo is currently healthy. The public catalog reads the registry and public-demos.json separately, and the marketing gallery reads the catalog feed at runtime with no marketing rebuild.",
          },
          {
            type: "table",
            caption: "Non-Cafe template status (with operational notes)",
            headers: ["Template", "CLI status", "Public demo", "Root dev, test, and build", "Notes"],
            rows: [
              [
                "commerce",
                "available",
                "ecommerce.tampiloka.site",
                "pnpm dev:commerce; pnpm --filter @tampiloka/template-commerce test; pnpm build:commerce",
                "catalog, whatsapp, store, and advanced levels; the demo uses a separate session per visitor, never a client database",
              ],
              [
                "school",
                "available",
                "school.tampiloka.site",
                "pnpm dev:school; pnpm test:school; pnpm build:school",
                "Catalog metadata may mark it public and ready, but deployed Worker health and previews must be verified separately",
              ],
              [
                "booking",
                "available",
                "booking.tampiloka.site",
                "pnpm dev:booking; pnpm test:booking; pnpm build:booking",
                "Server-backed implementation; its publication gate is the deployed origin plus verified previews, not a local build",
              ],
              [
                "operations",
                "planned",
                "Not in the public catalog yet",
                "pnpm dev:operations is documented for a local demo; pnpm test:operations; typecheck and build remain verification gates on an adequate machine",
                "Domain, Worker, and generator fixtures exist; public create stays refused until standalone and runtime verification finish",
              ],
              [
                "dashboard",
                "planned",
                "None",
                "Not offered by the CLI",
                "Recorded so it is not confused with operations; never scaffold it through the CLI",
              ],
            ],
          },
          {
            type: "callout",
            tone: "info",
            title: "Local demo ports can collide",
            body: "Local commerce runs at http://127.0.0.1:5174 with its API on port 8787, the cafe demo on http://127.0.0.1:4173, while school and booking both default to port 5176 and must run one at a time. Dev commands prepare local SQLite for the families that need it; never point local dev at a demo or production database.",
          },
        ],
      },
      {
        id: "katalog-env-dan-sumber",
        heading: "Environment Variable Name Catalog by Service",
        blocks: [
          {
            type: "paragraph",
            text: "This section only maps key names to their Infisical prod folder or local source. Infisical is the source of truth for values; GitHub Environments receives copies only through the two-phase sync script; and values are never written to a repo. Variables prefixed VITE_ are browser build-time configuration, so they must never hold a secret.",
          },
          {
            type: "table",
            caption: "Main key names by service and their source (key names only)",
            headers: ["Service and Infisical prod folder", "Main key names", "Source and notes"],
            rows: [
              [
                "Shared platform, operators only",
                "/platform/secrets: CLOUDFLARE_API_TOKEN, TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN, TAMPILOKA_TURSO_PLATFORM_TOKEN; /platform/vars: CLOUDFLARE_ACCOUNT_ID",
                "The last two platform tokens are operator-only and never synced to GitHub",
              ],
              [
                "Identity, /identity/secrets",
                "DATABASE_URL, DATABASE_AUTH_TOKEN, BETTER_AUTH_SECRET, INTROSPECTION_API_KEY, CLIENT_LANDING_PROVISIONING_KEY, RESEND_API_KEY, GOOGLE_CLIENT_SECRET",
                "The first three session and introspection secrets were CSPRNG-filled at provisioning; the rest are manual per the checklist",
              ],
              [
                "Identity, /identity/vars",
                "BETTER_AUTH_URL, LOGIN_PAGE_URL, CONSENT_PAGE_URL, PORTAL_REDIRECT_URI, WEB_ADMIN_REDIRECT_URI, TRUSTED_ORIGINS, CLIENT_LANDING_DOMAIN_SUFFIXES, GOOGLE_SIGN_IN_ENABLED, GOOGLE_CLIENT_ID, EMAIL_FROM",
                "Public vars are auto-filled at provisioning; GOOGLE_CLIENT_ID and EMAIL_FROM still need manual action",
              ],
              [
                "Identity, native push",
                "NATIVE_PUSH_PUBLISHER_KEY, NATIVE_FCM_PROJECT_ID, NATIVE_FCM_CLIENT_EMAIL, NATIVE_FCM_PRIVATE_KEY, NATIVE_APNS_TEAM_ID, NATIVE_APNS_KEY_ID, NATIVE_APNS_PRIVATE_KEY, NATIVE_APNS_ENVIRONMENT, NATIVE_APNS_EXTERNAL_DISPATCHER",
                "The master push key lives only in Core; per-outlet Cafe backend credentials are issued per scope through Infisical",
              ],
              [
                "Portal and native builds, /portal/vars",
                "VITE_IDENTITY_BASE_URL, VITE_OAUTH_CLIENT_ID, VITE_OAUTH_REDIRECT_URI, VITE_NATIVE_OAUTH_CLIENT_ID, VITE_TRUSTED_SERVICE_ORIGINS, VITE_NATIVE_PUSH_ENABLED, VITE_MOBILE_UPDATE_MANIFEST",
                "Build-time vars for browser and installed apps; match staging or production origin pairs with Identity",
              ],
              [
                "Desktop updater and deploy",
                "/native/vars: TAMPILOKA_UPDATER_ENDPOINT, TAMPILOKA_UPDATER_PUBLIC_KEY; deploy process: CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN",
                "Build signed artifacts with infisical run; Cloudflare credentials are for the deploy CLI only, never embedded in the web bundle",
              ],
              [
                "Cafe per outlet, /clients/<client>/<outlet>/vars and secrets",
                "TAMPILOKA_PROJECT_ID, TAMPILOKA_IDENTITY_URL, TAMPILOKA_ORG_ID, TAMPILOKA_SERVICE_INSTANCE_ID, TAMPILOKA_OUTLET_ID, TAMPILOKA_INTROSPECTION_API_KEY, TAMPILOKA_PORTAL_ORIGIN, CAFE_RUNTIME_MODE, CAFE_DEMO_DB, DATABASE_PROVIDER, TURSO_DATABASE_URL, TURSO_AUTH_TOKEN",
                "One outlet, one folder; copy key names from the client app's .env.example into a local .env.local without inventing production values",
              ],
              [
                "Template releases, templates repo GitHub secrets",
                "CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN, TURSO_COMMERCE_AUTH_TOKEN, TURSO_SCHOOL_AUTH_TOKEN, TURSO_BOOKING_AUTH_TOKEN",
                "Used by the release-demos workflow; each family's database token belongs only to that family's demo database",
              ],
              [
                "Commerce runtime (template contract example)",
                "DEMO_MODE, COMMERCE_LEVEL, DATABASE_URL, TURSO_DATABASE_URL, TURSO_AUTH_TOKEN, MIDTRANS_ENVIRONMENT, RESEND_API_KEY, MEMBER_EMAIL_FROM, S3_BUCKET, S3_ENDPOINT, S3_REGION, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY, S3_PUBLIC_URL, UPLOADTHING_TOKEN",
                "Follow the commerce template README; client projects use their own database and credentials with DEMO_MODE off in production",
              ],
              [
                "Operations runtime (server only)",
                "OPERATIONS_AUTH, BACKUP_SECRET",
                "Operations server credentials; the frontend role selector is demo-only and never replaces authentication",
              ],
              [
                "Native signing, /native/vars and /native/secrets",
                "ANDROID_UPLOAD_KEY_ALIAS; APPLE_TEAM_ID, APPLE_API_KEY_ID, APPLE_API_ISSUER_ID; ANDROID_UPLOAD_KEYSTORE_BASE64, ANDROID_UPLOAD_KEYSTORE_PASSWORD, ANDROID_UPLOAD_KEY_PASSWORD, GOOGLE_SERVICES_JSON_BASE64, ANDROID_GOOGLE_SERVICES_JSON_BASE64, APPLE_CERTIFICATE_P12_BASE64, APPLE_CERTIFICATE_PASSWORD, APPLE_PROVISIONING_PROFILE_BASE64, APPLE_API_PRIVATE_KEY_BASE64, APPLE_PUSH_KEY_BASE64, TAURI_SIGNING_PRIVATE_KEY, TAURI_SIGNING_PRIVATE_KEY_PASSWORD, WINDOWS_CODE_SIGNING_CERTIFICATE_P12_BASE64, WINDOWS_CODE_SIGNING_CERTIFICATE_PASSWORD",
                "Two FCM config names are recorded across two guides; verify the name your target workflow uses before release, key files never enter a repo",
              ],
            ],
          },
          {
            type: "callout",
            tone: "security",
            title: "Hard rules for this catalog",
            body: "Docs, PRs, tickets, and chat may reference key names only. TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN and TAMPILOKA_TURSO_PLATFORM_TOKEN never enter GitHub secrets. VITE_ variables are embedded at build time and visible to the browser, so never put a token or password in a VITE_ variable. If a value ever lands in the wrong place, treat it as leaked: revoke or rotate it at the provider, rewrite it in Infisical, then re-sync.",
            items: [
              "Infisical prod = source of truth for values",
              "GitHub Environments = deploy copy, never the edit source",
              "Operator-only keys = never copied to GitHub",
              "VITE_ = public build-time config, never a secret store",
            ],
          },
          {
            type: "code",
            label: "Local key-name checklist (no values)",
            language: "text",
            code: `# Write these names in the app's .env.example or .env.local.
# Fill values only from Infisical or that template's own guide.
#
# Local Identity (Node, local SQLite by default):
#   DATABASE_URL, BETTER_AUTH_URL, LOGIN_PAGE_URL,
#   PORTAL_REDIRECT_URI, WEB_ADMIN_REDIRECT_URI
#
# Per-client Cafe (copy from the app's .env.example):
#   DATABASE_PROVIDER, TURSO_DATABASE_URL, TURSO_AUTH_TOKEN
#
# Local Portal:
#   VITE_IDENTITY_BASE_URL, VITE_OAUTH_REDIRECT_URI`,
            caption:
              "Identity Node mode uses a local SQLite database by default. Turso mode reads values via infisical run against a confirmed environment.",
          },
        ],
      },
      {
        id: "checklist-secret-manual",
        heading: "Manual Secret Checklist by Provider",
        blocks: [
          {
            type: "paragraph",
            text: "This summary follows the manual-secrets-guide for Infisical prod. Some secrets were auto-filled at provisioning and must not be overwritten casually: BETTER_AUTH_SECRET, INTROSPECTION_API_KEY, and CLIENT_LANDING_PROVISIONING_KEY in /identity/secrets, plus the public vars in /platform/vars, /identity/vars, and /portal/vars. The manual job is filling the empty placeholders below through the Infisical UI into the correct folders, then verifying the public vars are non-empty.",
          },
          {
            type: "table",
            caption: "Manual checklist by provider (key names and folders only)",
            headers: ["Provider chapter", "Filled manually", "Done when"],
            rows: [
              [
                "A. Cloudflare",
                "Two separate custom tokens in /platform/secrets: CLOUDFLARE_API_TOKEN for web deploys, and TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN for the per-client Cafe CLI with R2 permission",
                "Both are scoped to the correct account and the tampiloka.site zone; the Cafe token is never used to touch cafe.tampiloka.site",
              ],
              [
                "B. Turso",
                "DATABASE_URL and DATABASE_AUTH_TOKEN in /identity/secrets for the identity database; TAMPILOKA_TURSO_PLATFORM_TOKEN in /platform/secrets",
                "The active org is the Tampiloka org, the identity database lives in the production group, and the platform token has only read, db:create, and db:mint-token on that group",
              ],
              [
                "C. Resend",
                "RESEND_API_KEY in /identity/secrets and EMAIL_FROM in /identity/vars",
                "The tampiloka.site domain is Verified in Resend with DNS-only SPF, DKIM, and DMARC records; without this, email verification and password reset never send",
              ],
              [
                "D. Google OAuth (conditional)",
                "GOOGLE_CLIENT_ID in /identity/vars and GOOGLE_CLIENT_SECRET in /identity/secrets, only when Google Sign-In is enabled",
                "The privacy and terms pages are live, the consent screen is published to Production, the redirect matches the Identity Google callback exactly, then GOOGLE_SIGN_IN_ENABLED is set true",
              ],
              [
                "E. Native stores (optional)",
                "Android, Apple, Tauri updater, and Windows Authenticode signing keys in /native/vars and /native/secrets",
                "Does not block web and POS go-live; key files stay encrypted outside any repo and are handled only for store or signed desktop releases",
              ],
            ],
          },
          {
            type: "checklist",
            title: "Checklist before sync and go-live",
            items: [
              {
                label: "Verify public vars are non-empty",
                detail: "Check /platform/vars, /identity/vars, and /portal/vars; never invent new values for keys provisioning already filled.",
              },
              {
                label: "Fill the two Cloudflare tokens separately",
                detail: "CLOUDFLARE_API_TOKEN and TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN are not interchangeable; the second is never synced to GitHub.",
              },
              {
                label: "Verify the Turso org before creating resources",
                detail: "Never create a production group or database in another org and never use another org's token for Tampiloka provisioning.",
              },
              {
                label: "Confirm the Resend sender domain",
                detail: "EMAIL_FROM must use a verified domain; the Resend key needs sending permission only and a domain restriction where the UI offers one.",
              },
              {
                label: "Keep the Google toggle false until ready",
                detail: "While GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET is empty, leave GOOGLE_SIGN_IN_ENABLED false so the keys report as skipped, not missing.",
              },
              {
                label: "Don't rotate provisioning CSPRNG secrets without cause",
                detail: "Already-filled BETTER_AUTH_SECRET, INTROSPECTION_API_KEY, and CLIENT_LANDING_PROVISIONING_KEY rotate only through a deliberate rotation procedure.",
              },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Sync fails closed while required keys are empty",
            body: "The sync-prod-to-github.mjs script reads /platform, /identity, and /portal in the prod environment and fails closed while any required key is still empty, printing only the missing key names and folders. It runs in two phases: a read-only checklist first, then a prod-confirmed apply that writes via stdin. GOOGLE_SIGN_IN_ENABLED=false makes both Google keys report as skipped; true without both keys, or any value other than true or false, is rejected.",
          },
          {
            type: "code",
            label: "Readiness check and deploy order after secrets are filled",
            language: "bash",
            code: `# From the operator project root (not inside an app repo):
# needs the process env name TAMPILOKA_INFISICAL_PROJECT_ID; values are never printed.
node scripts/sync-prod-to-github.mjs --dry-run
node scripts/sync-prod-to-github.mjs --apply --confirm-prod

# Production deploys in order: Identity first, then Portal.
gh workflow run deploy-identity-production.yml --repo soezyxstt/tampiloka-core --ref main
gh workflow run deploy-portal-production.yml --repo soezyxstt/tampiloka-app --ref main`,
            caption:
              "Without prod confirmation, apply is refused before any network call. Verify the public hostnames before the first client onboarding.",
          },
        ],
      },
      {
        id: "alur-pr-verifikasi-lokal",
        heading: "PR Workflow, Required Local Verification, and Production Deploy",
        blocks: [
          {
            type: "paragraph",
            text: "Changes are made per repo on a branch from main, then verified locally with commands that actually exist in that repo before a PR opens. The ecosystem repos are separate, so cross-repo changes are stated explicitly in the PR: sibling packages to build first, the core revision the portal build pins, and the Identity-before-Portal deploy order. Production deploys never run from a feature branch or a local machine; production workflows are manual dispatches from main.",
          },
          {
            type: "steps",
            title: "PR flow from branch to merge",
            steps: [
              {
                title: "Branch from main and keep scope to one repo",
                description:
                  "Branch from main in the target repo. Never commit .env files, secret values, node_modules, build output, or signing key files. Changes touching sibling repos are declared as PR dependencies, never silently mixed in.",
              },
              {
                title: "Install and build linked siblings",
                description:
                  "Install with the target repo's lockfile. For the app portal, build the linked packages from tampiloka-core and tampiloka-cafe workspace-ui first; for core contract changes, state the core revision the portal build uses.",
                code: `# Sibling order for the portal:
# in tampiloka-core:   pnpm build
# in tampiloka-cafe:   pnpm build:workspace-ui
# in tampiloka-app:    pnpm install --frozen-lockfile`,
              },
              {
                title: "Run the target repo's local gates",
                description:
                  "Run lint where a script exists, then typecheck, test, and build. Where a repo has no root lint script, say so in the PR as-is instead of claiming a pass. For tampiloka web, also run verify:marketing with the local web app up and MARKETING_ORIGIN when the port is non-default.",
                code: `# Core gate example:
pnpm verify

# Templates gate example for CLI or registry changes:
pnpm test:cli
pnpm test:registry
pnpm typecheck`,
              },
              {
                title: "Verify behavior, not only builds",
                description:
                  "Run the customer-to-staff flow for templates and Cafe, test native app features on physical devices, and confirm the Cafe deployment endpoint checks project, organization, service, outlet, and schema markers. A green build alone verifies neither device features nor deployed demo health.",
              },
              {
                title: "Write an auditable PR",
                description:
                  "List the verification commands and their results, the repos and branches touched, the environments and domains affected, and an explicit statement that public demos were not touched. Name keys when configuration changes, never values. Include a short rollback note when a change touches deploys or migrations.",
              },
              {
                title: "Merge to main, then deploy manually and separately",
                description:
                  "The Identity and Portal production workflows dispatch manually from main with a confirmation input. Identity goes first because portal and web depend on it, then verify with the ordered probes: auth ready, portal, outlet health, and deployment proof.",
                code: `curl -s https://auth.tampiloka.site/ready
curl -s https://<client-slug>.clients.tampiloka.site/health
curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
              },
            ],
          },
          {
            type: "table",
            caption: "Minimum local gates per repo before a PR is review-ready",
            headers: ["Repo", "Minimum gate", "Often-missed specific verification"],
            rows: [
              [
                "tampiloka",
                "pnpm lint and pnpm typecheck on affected workspaces; pnpm build for web changes",
                "pnpm verify:marketing with the local web app running; MARKETING_ORIGIN when the port changes; marketing images follow the repo image manifest",
              ],
              [
                "tampiloka-core",
                "pnpm verify (typecheck, test, build)",
                "Provision only against a confirmed, backed-up database; native tests use local SQLite and one shared loopback origin set",
              ],
              [
                "tampiloka-app",
                "pnpm typecheck and pnpm test; pnpm build for portal changes",
                "OAuth links, biometrics, camera, location, and notifications tested on physical devices; browser receipt verification uses the local env names CAFE_E2E_BROWSER and RECEIPT_SCREENSHOT",
              ],
              [
                "tampiloka-cafe",
                "pnpm typecheck and pnpm test:core",
                "Worker bundle size checked with a Wrangler dry-run; the deployment endpoint verified before the CLI uses a POS backend",
              ],
              [
                "tampiloka-templates",
                "pnpm typecheck; pnpm test:cli and pnpm test:registry; affected template tests and builds",
                "Generator and doctor run on a created project; the browser customer-to-staff flow, not only a vite build",
              ],
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "No script does not mean stay silent",
            body: "Some repos have no root lint or root test script. In the PR, report each gate truthfully: run and passed, run and failed with findings, or unavailable in that repo. Reviewers judge the honest status of each gate, not the length of a claimed command list.",
          },
        ],
      },
      {
        id: "publikasi-demo-publik",
        heading: "Publishing Public Demos Without Disturbing Live Demos",
        blocks: [
          {
            type: "paragraph",
            text: "Public demos are a release track separate from client production operations. Demos use sample data and their own demo databases; client production configuration has its own database and secrets. Demo publishing runs from main through verified release workflows, while the public catalog publishes separately and is read by marketing at runtime. No operator production deploy command may ever target a demo hostname.",
          },
          {
            type: "steps",
            title: "Demo and catalog publication order",
            steps: [
              {
                title: "Deploy and verify the demo first",
                description:
                  "The target demo must actually be deployed and reachable before its catalog entry is marked public and ready. Capture its thumbnail from the live demo at a 1280 x 800 viewport as an 8:5 WebP, not from an unpublished local capture.",
              },
              {
                title: "Register in the registry and public-demos",
                description:
                  "Add the template, preset, family, and modes to the canonical templates.json registry and public-demos.json with stable IDs, bilingual copy, an absolute HTTPS thumbnail, the correct route, public visibility, ready true, and available status. Display names may change; IDs and demo URLs must not change silently.",
              },
              {
                title: "Validate and build the catalog, then inspect the JSON",
                description:
                  "Run the catalog test and build script. Inspect the generated JSON before merging: no private contacts, credentials, internal service URLs, unpublished client work, or repo paths. Validation errors or an empty catalog stop publication before any live update.",
                code: `node --test packages/registry/tests/public-catalog.test.mjs
node scripts/build-public-catalog.mjs`,
              },
              {
                title: "Merge to main and let the workflow publish",
                description:
                  "Demo source changes on main trigger release-demos to test, build, and publish the demos. publish-catalog validates PRs and publishes the catalog on main independently; a failed build leaves the previous catalog version serving.",
              },
              {
                title: "Verify the feed and the bilingual gallery",
                description:
                  "Check the feed at https://catalog.tampiloka.site/catalog.v1.json and the /templates gallery on tampiloka.site in Indonesian and English. The family, demo, thumbnail, and modes must appear with no marketing source change, and choosing a mode must open the intended preview.",
                code: `curl -s https://catalog.tampiloka.site/catalog.v1.json
# Then open the /templates gallery in id and en
# and click one demo plus one mode to confirm its URL.`,
              },
            ],
          },
          {
            type: "table",
            caption: "Three publication tracks that must not be confused",
            headers: ["Track", "Trigger", "Output", "Guardrail"],
            rows: [
              [
                "Templates demo release",
                "Push to main or manual dispatch from main",
                "Cafe Pages plus commerce, school, and booking Workers tested and published with build identity and customer-staff flow evidence",
                "Disable the legacy Cafe Git auto-deployment so it cannot overwrite a verified build",
              ],
              [
                "Legacy tampiloka-cafe demo workflow",
                "Push to main under apps/demo and packages, or manual dispatch",
                "The apps/demo showcase on Cloudflare Pages at cafe.tampiloka.site",
                "Never use a production operator token to touch the demo; fix demos through the demo release track, not the client deploy track",
              ],
              [
                "Templates public catalog",
                "Validated PR and push to main via publish-catalog",
                "The catalog.v1.json feed marketing reads at runtime",
                "Never maintain a second hand-written list in marketing; never mark ready from a local build or a fabricated preview URL",
              ],
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Never disturb cafe.tampiloka.site and sibling demos with the production track",
            body: "cafe.tampiloka.site, ecommerce.tampiloka.site, school.tampiloka.site, and booking.tampiloka.site are public demos. Production deploy tokens, tampiloka deploy with production confirmation, production secret syncs, and production load tests never target those hostnames. Client production targets are always explicit client domains such as <client>.clients.tampiloka.site. If a demo breaks, fix it through the demo release workflow on main; if a production outlet breaks, never fix the demo as a substitute and never treat the demo as production health evidence.",
            items: [
              "Demos use sample data and their own demo databases",
              "Client production uses DEMO_MODE off, its own database, and its own secrets",
              "Available status and ready flags are not proof a demo is healthy",
              "A failed catalog publish is safer than a wrong new catalog",
            ],
          },
          {
            type: "comparison",
            leftTitle: "Public demo track",
            rightTitle: "Client production track",
            leftBadge: "Release workflow",
            rightBadge: "Explicit confirmation",
            rows: [
              {
                topic: "Change source",
                left: "Merge to main in the repo owning the demo and catalog",
                right: "Operator CLI with --env production and --confirm-production",
              },
              {
                topic: "Data",
                left: "Sample data on an isolated demo runtime",
                right: "Per-client-outlet databases and private buckets",
              },
              {
                topic: "Done proof",
                left: "Deployed demo, correct previews, catalog feed, and the id-en gallery",
                right: "Healthy /health and /api/v1/deployment returning verified true",
              },
              {
                topic: "Forbidden",
                left: "Deploying production to a demo hostname",
                right: "Using demo databases, tokens, or buckets for a client",
              },
            ],
          },
        ],
      },
    ],
  },
};
