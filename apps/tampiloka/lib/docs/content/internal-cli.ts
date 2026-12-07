/**
 * Internal track content — `cli-reference` (admin-gated): `id` canonical, `en` mirror.
 *
 * Authoritative sources:
 *   - tampiloka-templates/packages/cli/src/index.mjs (HELP + parseArguments)
 *   - tampiloka-templates/packages/cli/README.md
 *   - docs/tampiloka-cli.md & docs/cli-production-spec.md
 *
 * SECURITY: key NAMES only (e.g. `TAMPILOKA_IDENTITY_ADMIN_TOKEN`), never values.
 * Placeholders only: `<org-id>`, `<client-slug>`, `<outlet-slug>`, `<uuid>`, `<hostname>`.
 */
import type { DocsLocale, DocsPageContent } from "../types";

/** Alias nama yang diminta brief; merujuk tipe kanonis di `types.ts`. */
export type DocPage = DocsPageContent;

export const cliReferencePageId: DocsPageContent = {
  slug: "cli-reference",
  track: "internal",
  locale: "id",
  title: "Referensi CLI `tampiloka`",
  summary:
    "Autentikasi CLI, pola infisical run multi-path, tabel flag lengkap per perintah, contoh operasional yang selaras dengan index.mjs, serta pemulihan lease/lock Turso dan retry idempoten.",
  readingTimeMinutes: 14,
  lastUpdated: "2026-12-07",
  leadVisual: "system-architecture",
  sections: [
    {
      id: "daftar-perintah",
      heading: "Daftar Perintah",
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
          text: "CLI tampiloka (soezyxstt/tampiloka-templates, bin tampiloka, versi 1.0.0) adalah jalur resmi operator untuk membuat proyek klien, memvalidasinya, men-deploy landing dan backend Cafe ke staging (bawaan) atau production, mengadopsi receipt Turso pada kegagalan pra-receipt terisolasi, dan rollback landing. Semua perintah produksi bersifat fail-closed: tanpa konfirmasi eksplisit, perintah berhenti sebelum perubahan apa pun. Bantuan global tersedia lewat tampiloka --help (-h) dan tampiloka --version (-v).",
        },
        {
          type: "table",
          caption: "Perintah CLI tampiloka (selaras HELP di packages/cli/src/index.mjs)",
          headers: ["Perintah", "Fungsi", "Kapan dipakai"],
          rows: [
            ["tampiloka list [--json]", "Lihat template dan statusnya (siap dibuat / direncanakan)", "Inventaris awal"],
            ["tampiloka presets [template] [--json]", "Lihat preset dan level fitur per template; bawaan commerce", "Memilih preset/template"],
            ["tampiloka create <nama> [opsi]", "Buat proyek klien baru secara umum, termasuk template non-Cafe", "Proyek commerce/school/booking/cafe baru"],
            ["tampiloka new-cafe <nama> [opsi]", "Alias create dengan template cafe terpaksa; preset bawaan menu-order-cashier", "Onboarding klien Cafe (langkah 3)"],
            ["tampiloka doctor [--dir <path>] [--json]", "Periksa struktur & konfigurasi proyek yang sudah dibuat", "Gate sebelum deploy"],
            ["tampiloka deploy --org <id> [--dir] [--domain] [--yes] [--env] [--confirm-production]", "Deploy landing (dan backend Cafe terkelola) ke environment terpilih; bawaan staging", "Rilis & upgrade outlet"],
            ["tampiloka adopt-turso --org <id> --domain <hostname> --evidence <file> --yes", "Pulihkan receipt Turso dari bukti kegagalan pra-receipt terisolasi; hanya menyimpan receipt", "Setelah DB terbuat tetapi receipt belum tersimpan (kasus sempit, lihat Pemulihan Lease/Lock)"],
            ["tampiloka rollback --org <id> [--dir] [--domain] [--yes] [--env] [--confirm-production]", "Kembalikan versi landing environment terpilih sebelumnya; bawaan staging", "Insiden pasca-deploy"],
            ["tampiloka --help / -h, --version / -v", "Tampilkan bantuan / versi CLI", "Referensi cepat di terminal"],
          ],
        },
        {
          type: "code",
          label: "Inventaris template, preset & diagnosis (Bash)",
          language: "bash",
          code: `# Inventaris template (tersedia vs direncanakan) dan preset per template:
tampiloka list
tampiloka list --json
tampiloka presets cafe
tampiloka presets commerce --json

# Doctor: gerbang struktur & konfigurasi proyek hasil create/new-cafe.
tampiloka doctor --dir ./<project-slug>
tampiloka doctor --dir ./<project-slug> --json`,
        },
        {
          type: "code",
          label: "Inventaris template, preset & diagnosis (PowerShell)",
          language: "powershell",
          code: `# Perintah satu baris ini sama persis di PowerShell (Windows):
tampiloka list
tampiloka presets cafe
tampiloka doctor --dir ./<project-slug>

# Di PowerShell, pindah folder memakai Set-Location, mis.:
# Set-Location ./<project-slug>`,
        },
        {
          type: "code",
          label: "Scaffold proyek baru: create / new-cafe (Bash & PowerShell)",
          language: "bash",
          code: `# Cafe: template dipaksa cafe, preset bawaan menu-order-cashier.
# Perintah satu baris berikut valid apa adanya juga di PowerShell:
tampiloka new-cafe <project-slug> --yes

# Cafe menu publik baca-saja (tanpa preset, tanpa database demo):
tampiloka new-cafe <project-slug> --modules catalog --yes

# Non-Cafe (contoh commerce & booking):
tampiloka create <project-slug> --template commerce --preset atelier --level store \\
  --features promotions,taxes --yes
tampiloka create <project-slug> --template booking --preset medical --level full \\
  --theme sage --yes

# Periksa pilihan tanpa menulis berkas apa pun, lalu scaffold sungguhan:
tampiloka create <project-slug> --template cafe --dry-run --yes --json
tampiloka doctor --dir ./<project-slug>`,
          caption: "Folder tujuan yang sudah ada tidak pernah ditimpa. Tanpa --yes pada terminal interaktif, CLI bertanya template/preset/desain; untuk skrip selalu pakai --yes eksplisit seperti contoh di atas. Di PowerShell, ganti trailing \\ pada baris bersambung dengan backtick atau gabungkan menjadi satu baris.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Perintah yang tidak ada dan flag yang ditolak",
          body: "Tidak ada sub-perintah tampiloka login (lihat seksi Autentikasi CLI). Parser juga menolak flag lintas-perintah: --client dan --outlet bukan flag CLI sama sekali, --turso-generation tidak berlaku untuk adopt-turso dan rollback, dan --env/--confirm-production hanya berlaku untuk deploy, adopt-turso, dan rollback (ditolak untuk create/new-cafe, doctor, list, presets).",
        },
      ],
    },
    {
      id: "autentikasi-cli",
      heading: "Autentikasi CLI",
      blocks: [
        {
          type: "paragraph",
          text: "Tidak ada sub-perintah tampiloka login terpisah. Autentikasi berjalan otomatis di dalam proses deploy/preflight: CLI membuka browser default pada mesin yang sama, operator masuk dengan akun owner/admin organisasi tujuan yang emailnya terverifikasi, lalu menyetujui permintaan akses (scope tampiloka:workspaces). CLI menerima callback OAuth lewat port loopback sementara di 127.0.0.1 dan menukar kode authorization dengan token memakai PKCE S256. Klien publiknya adalah tampiloka-deploy-cli yang terdaftar di Identity environment terpilih.",
        },
        {
          type: "table",
          caption: "Cara autentikasi CLI per skenario",
          headers: ["Skenario", "Mekanisme", "Token disimpan di mana"],
          rows: [
            ["Deploy/preflight interaktif", "Browser OAuth PKCE S256 via callback loopback; masuk sebagai owner/admin organisasi tujuan", "Hanya di memori proses; tidak ditulis ke disk, berkas proyek, atau state dir"],
            ["Token hampir habis saat deploy berjalan", "CLI membuka browser lagi dan memperbarui token otomatis", "Tetap hanya di memori proses"],
            ["--dry-run", "Tanpa login dan tanpa menghubungi provider mana pun", "Tidak ada token"],
            ["CI/otomasi yang sudah memiliki token OAuth singkat", "Pemanggil meneruskan token hanya ke proses CLI lewat env in-memory TAMPILOKA_IDENTITY_ADMIN_TOKEN", "Hanya di environment/memori proses CLI; jangan ditulis ke berkas, argumen, log, atau repo"],
          ],
        },
        {
          type: "code",
          label: "Injeksi token in-memory untuk otomasi/CI (Bash)",
          language: "bash",
          code: `# Otomasi saja: token OAuth berumur <=15 menit, hanya untuk proses CLI ini.
# Jangan tulis nilai ke berkas/argumen/log, dan jangan aktifkan shell tracing.

# (a) Suntikan in-memory: variabel hanya menempel pada proses tampiloka:
(
  set +x
  TAMPILOKA_IDENTITY_ADMIN_TOKEN="<short-lived-oauth-token-from-your-runtime>" \\
    tampiloka deploy --dir ./<project-slug> --org <org-id> \\
      --domain <client-slug>.<suffix-staging> --preflight --json
)

# (b) Alur browser interaktif: buang suntikan basi dari env proses ini,
# agar CLI login otomatis lewat browser (PKCE S256):
unset TAMPILOKA_IDENTITY_ADMIN_TOKEN
tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.<suffix-staging> --preflight --json`,
          caption: "Jangan memakai suntikan token untuk --dry-run (tidak butuh login). Nilai pada placeholder diganti runtime CI/secret manager saat proses berjalan, tidak pernah disimpan di repo atau skrip.",
        },
        {
          type: "code",
          label: "Injeksi token in-memory untuk otomasi/CI (PowerShell)",
          language: "powershell",
          code: `# Otomasi saja: token OAuth berumur <=15 menit, hanya untuk proses CLI ini.
# Jangan tulis nilai ke berkas/argumen/log.

# (a) Suntikan in-memory lewat $env: (setelah selesai langsung dibuang):
$env:TAMPILOKA_IDENTITY_ADMIN_TOKEN = "<short-lived-oauth-token-from-your-runtime>"
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.<suffix-staging> --preflight --json
Remove-Item Env:TAMPILOKA_IDENTITY_ADMIN_TOKEN -ErrorAction SilentlyContinue

# (b) Alur browser interaktif: buang suntikan basi dari sesi ini dulu,
# agar CLI login otomatis lewat browser (PKCE S256):
Remove-Item Env:TAMPILOKA_IDENTITY_ADMIN_TOKEN -ErrorAction SilentlyContinue
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.<suffix-staging> --preflight --json`,
          caption: "Di PowerShell tidak ada subshell otomatis seperti Bash: variabel $env: tetap ada di sesi sampai dihapus. Selalu jalankan Remove-Item Env:... setelah pemanggilan otomasi selesai (atau tutup sesi terminalnya).",
        },
        {
          type: "callout",
          tone: "security",
          title: "Access token berumur maksimal 15 menit dan hanya di memori",
          body: "Access token hasil OAuth CLI berlaku paling lama 15 menit dan tetap di memori proses — tidak pernah disimpan ke disk. Konsekuensinya: (1) jangan mencari berkas token CLI; (2) untuk alur browser interaktif, biarkan TAMPILOKA_IDENTITY_ADMIN_TOKEN kosong dengan menghapusnya dari environment proses, agar CLI tidak memakai token suntikan yang basi; (3) pemanggil otomasi hanya boleh meneruskan token OAuth berdurasi singkat yang diperoleh secara sah sebagai TAMPILOKA_IDENTITY_ADMIN_TOKEN khusus untuk proses CLI tersebut, bukan token permanen yang dibagikan.",
          items: [
            "Tidak ada file kredensial CLI di disk (state dir hanya receipt bukti build/versi, bukan access token)",
            "Issuer harus persis sama dengan environment: staging https://auth-staging.tampiloka.site, production https://auth.tampiloka.site (TAMPILOKA_IDENTITY_URL; issuer lain ditolak fail-closed)",
            "Sebut nama key TAMPILOKA_IDENTITY_ADMIN_TOKEN saja di dokumen/tiket/chat; nilainya hanya lewat runtime Infisical/injeksi proses",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "Masuk sekali per proses, bukan sekali per mesin",
          body: "Karena token hanya hidup di memori proses, setiap pemanggilan deploy/preflight baru mengulang alur browser (atau injeksi token otomasi baru). Itu disengaja: tidak ada sesi CLI persisten yang bisa bocor dari disk mesin operator.",
        },
      ],
    },
    {
      id: "infisical-run-dan-state-dir",
      heading: "Pola Resmi infisical run (Multi-Path) & State Dir",
      blocks: [
        {
          type: "paragraph",
          text: "Perintah deploy/adopt-turso/rollback dijalankan melalui infisical run dengan konfigurasi Infisical Tampiloka yang sudah diverifikasi, sehingga nama key (bukan nilainya) yang dibaca CLI berasal dari folder yang benar. Pola resmi memakai multi-path (vars + secrets platform dan vars + secrets outlet klien) dengan tiga flag wajib --include-imports=false --secret-overriding=false --expand=false agar tidak ada impor silang, tidak ada overriding senyap antar-path, dan tidak ada ekspansi referensi secret di shell.",
        },
        {
          type: "code",
          label: "Staging: infisical run multi-path (CLI --env staging adalah bawaan)",
          language: "bash",
          code: `# Nama key saja di dokumen; nilai hanya lewat runtime Infisical.
# Shell tidak memakai tracing (set +x) dan token machine identity
# diteruskan sebagai INFISICAL_TOKEN dari env TAMPILOKA_INFISICAL_ACCESS_TOKEN.
export TAMPILOKA_INFISICAL_DOMAIN=<origin-api-infisical-terkonfirmasi>
export TAMPILOKA_INFISICAL_PROJECT_ID=<uuid-proyek-infisical-tampiloka>
export TAMPILOKA_INFISICAL_CAFE_PATH=/clients/<client-slug>/<outlet-slug>/secrets

(
  set +x
  unset DEBUG NODE_DEBUG NODE_DEBUG_NATIVE NODE_OPTIONS TAMPILOKA_IDENTITY_ADMIN_TOKEN
  INFISICAL_TOKEN="$TAMPILOKA_INFISICAL_ACCESS_TOKEN" infisical run \\
    --silent --log-level=error --log-destination=stderr \\
    --domain "$TAMPILOKA_INFISICAL_DOMAIN" \\
    --projectId "$TAMPILOKA_INFISICAL_PROJECT_ID" \\
    --env staging \\
    --path /platform/vars --path /platform/secrets \\
    --path /clients/<client-slug>/<outlet-slug>/vars \\
    --path "$TAMPILOKA_INFISICAL_CAFE_PATH" \\
    --include-imports=false --secret-overriding=false --expand=false -- \\
    tampiloka deploy --dir ./<project-slug> --org <org-id> \\
      --domain <client-slug>.<suffix-staging> --yes --json
)`,
          caption: "Untuk alur browser, TAMPILOKA_IDENTITY_ADMIN_TOKEN sengaja di-unset di dalam proses; CLI login otomatis via browser. Hapus baris unset itu hanya untuk otomasi yang menyuntikkan token OAuth singkat.",
        },
        {
          type: "code",
          label: "Production: ganti slug Infisical menjadi prod + flag CLI production",
          language: "bash",
          code: `# Slug Infisical production adalah prod, tetapi id CLI tetap production
# (nilai prod ditolak parser CLI). Path & tiga flag wajib sama persis:
INFISICAL_TOKEN="$TAMPILOKA_INFISICAL_ACCESS_TOKEN" infisical run \\
  --silent --log-level=error --log-destination=stderr \\
  --domain "$TAMPILOKA_INFISICAL_DOMAIN" \\
  --projectId "$TAMPILOKA_INFISICAL_PROJECT_ID" \\
  --env prod \\
  --path /platform/vars --path /platform/secrets \\
  --path /clients/<client-slug>/<outlet-slug>/vars \\
  --path "$TAMPILOKA_INFISICAL_CAFE_PATH" \\
  --include-imports=false --secret-overriding=false --expand=false -- \\
  tampiloka deploy --dir ./<project-slug> --org <org-id> \\
    --domain <client-slug>.clients.tampiloka.site --yes \\
    --env production --confirm-production --json`,
          caption: "Setiap pemanggilan --env production (termasuk --dry-run dan --preflight) wajib --confirm-production; live deploy production juga wajib --domain dan --yes eksplisit tanpa prompt interaktif. Receipt Turso mengikat environment ini dan gagal tertutup bila scope tidak cocok.",
        },
        {
          type: "code",
          label: "Staging: infisical run multi-path (PowerShell)",
          language: "powershell",
          code: `# PowerShell (Windows): padanan persis pola Bash multi-path di atas.
# Token machine identity diteruskan sebagai INFISICAL_TOKEN dari env
# TAMPILOKA_INFISICAL_ACCESS_TOKEN; nilai tidak pernah dicetak.
$env:TAMPILOKA_INFISICAL_DOMAIN = "<origin-api-infisical-terkonfirmasi>"
$env:TAMPILOKA_INFISICAL_PROJECT_ID = "<uuid-proyek-infisical-tampiloka>"
$env:TAMPILOKA_INFISICAL_CAFE_PATH = "/clients/<client-slug>/<outlet-slug>/secrets"

# Alur browser: buang suntikan token basi & tracing dari sesi ini:
Remove-Item Env:TAMPILOKA_IDENTITY_ADMIN_TOKEN -ErrorAction SilentlyContinue
Remove-Item Env:DEBUG, Env:NODE_OPTIONS -ErrorAction SilentlyContinue
$env:INFISICAL_TOKEN = $env:TAMPILOKA_INFISICAL_ACCESS_TOKEN
infisical run \`
  --silent --log-level=error --log-destination=stderr \`
  --domain $env:TAMPILOKA_INFISICAL_DOMAIN \`
  --projectId $env:TAMPILOKA_INFISICAL_PROJECT_ID \`
  --env staging \`
  --path /platform/vars --path /platform/secrets \`
  --path /clients/<client-slug>/<outlet-slug>/vars \`
  --path $env:TAMPILOKA_INFISICAL_CAFE_PATH \`
  --include-imports=false --secret-overriding=false --expand=false -- \`
  tampiloka deploy --dir ./<project-slug> --org <org-id> \`
    --domain <client-slug>.<suffix-staging> --yes --json
Remove-Item Env:INFISICAL_TOKEN -ErrorAction SilentlyContinue`,
          caption: "Line continuation PowerShell adalah backtick di akhir baris (bukan backslash seperti Bash). Variabel $env:TAMPILOKA_INFISICAL_* hanya berisi nama/placeholder non-rahasia dan tetap ada di sesi sampai sesi ditutup atau dihapus manual.",
        },
        {
          type: "code",
          label: "Production: infisical run multi-path (PowerShell)",
          language: "powershell",
          code: `# Slug Infisical production adalah prod, tetapi id CLI tetap production
# (nilai prod ditolak parser CLI). Path & tiga flag wajib sama persis:
$env:INFISICAL_TOKEN = $env:TAMPILOKA_INFISICAL_ACCESS_TOKEN
infisical run \`
  --silent --log-level=error --log-destination=stderr \`
  --domain $env:TAMPILOKA_INFISICAL_DOMAIN \`
  --projectId $env:TAMPILOKA_INFISICAL_PROJECT_ID \`
  --env prod \`
  --path /platform/vars --path /platform/secrets \`
  --path /clients/<client-slug>/<outlet-slug>/vars \`
  --path $env:TAMPILOKA_INFISICAL_CAFE_PATH \`
  --include-imports=false --secret-overriding=false --expand=false -- \`
  tampiloka deploy --dir ./<project-slug> --org <org-id> \`
    --domain <client-slug>.clients.tampiloka.site --yes \`
    --env production --confirm-production --json
Remove-Item Env:INFISICAL_TOKEN -ErrorAction SilentlyContinue`,
          caption: "Sama seperti Bash: setiap pemanggilan --env production (termasuk --dry-run/--preflight) wajib --confirm-production, dan live deploy production juga wajib --domain + --yes eksplisit.",
        },
        {
          type: "table",
          caption: "Nama key per environment (nama saja; nilai hanya di Infisical)",
          headers: ["Kebutuhan", "Staging", "Production"],
          rows: [
            ["Slug Infisical vs id CLI", "Infisical staging = CLI staging (bawaan)", "Infisical prod = CLI production"],
            ["Identity issuer (TAMPILOKA_IDENTITY_URL)", "https://auth-staging.tampiloka.site", "https://auth.tampiloka.site"],
            ["Suffix domain", "TAMPILOKA_STAGING_DOMAIN_SUFFIX", "TAMPILOKA_PRODUCTION_DOMAIN_SUFFIX"],
            ["Origin Portal", "TAMPILOKA_STAGING_PORTAL_ORIGIN", "TAMPILOKA_PRODUCTION_PORTAL_ORIGIN"],
            ["Zone Cloudflare", "TAMPILOKA_STAGING_CLOUDFLARE_ZONE_ID", "TAMPILOKA_PRODUCTION_CLOUDFLARE_ZONE_ID"],
            ["Backend Cafe terhubung (opsional)", "TAMPILOKA_CAFE_STAGING_ORIGIN", "TAMPILOKA_CAFE_PRODUCTION_ORIGIN"],
            ["Bersama kedua environment", "CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN, CLIENT_LANDING_PROVISIONING_KEY, TAMPILOKA_IDENTITY_ADMIN_TOKEN, TAMPILOKA_TURSO_ORG, TAMPILOKA_TURSO_GROUP, TAMPILOKA_TURSO_PLATFORM_TOKEN, TAMPILOKA_INFISICAL_DOMAIN, TAMPILOKA_INFISICAL_PROJECT_ID, TAMPILOKA_INFISICAL_CAFE_PATH, TAMPILOKA_INFISICAL_ACCESS_TOKEN", "Sama (nilai production hanya berasal dari runtime Infisical env prod)"],
          ],
        },
        {
          type: "code",
          label: "Pengecekan state dir & env in-memory (Bash)",
          language: "bash",
          code: `# State dir lokal CLI: receipt bukti build/versi, BUKAN tempat token.
# Bawaan ~/.local/state/tampiloka bila XDG_STATE_HOME tidak diatur.
state_root="\${XDG_STATE_HOME:-$HOME/.local/state}"
ls -la "$state_root/tampiloka/landing-workers" \\
       "$state_root/tampiloka/cafe-workers"
# Folder proyek juga dapat memuat lock proses satu deploy:
ls -la ./<project-slug>/.tampiloka-deploy.lock

# Cek env in-memory TANPA mencetak nilai apa pun (nama key saja):
env | cut -d= -f1 | grep -E '^TAMPILOKA_' | sort
[ -n "$TAMPILOKA_IDENTITY_ADMIN_TOKEN" ] \\
  && echo "TAMPILOKA_IDENTITY_ADMIN_TOKEN: set" \\
  || echo "TAMPILOKA_IDENTITY_ADMIN_TOKEN: unset"`,
          caption: "Pakai state lokal yang SAMA untuk deploy ulang, retry, dan rollback; serialkan deployment satu proyek pada satu runner. Lock lokal .tampiloka-deploy.lock: hapus direktori kosongnya hanya setelah memastikan proses pemilik sebelumnya sudah berhenti. Jangan salin state dir antar-mesin/runner untuk melanjutkan deploy yang sama, dan jangan hapus receipt di dalamnya untuk memaksa jalur baru.",
        },
        {
          type: "code",
          label: "Pengecekan state dir & env in-memory (PowerShell)",
          language: "powershell",
          code: `# State dir lokal CLI: receipt bukti build/versi, BUKAN tempat token.
# Bawaan $HOME/.local/state bila XDG_STATE_HOME tidak diatur.
$stateRoot = if ($env:XDG_STATE_HOME) { $env:XDG_STATE_HOME } else { Join-Path $HOME ".local\\state" }
Get-ChildItem (Join-Path $stateRoot "tampiloka\\landing-workers"), \`
  (Join-Path $stateRoot "tampiloka\\cafe-workers") -ErrorAction SilentlyContinue
Get-ChildItem ./<project-slug>/.tampiloka-deploy.lock -ErrorAction SilentlyContinue

# Cek env in-memory TANPA mencetak nilai apa pun (nama key saja):
Get-ChildItem Env: | Where-Object Name -like "TAMPILOKA_*" |
  Select-Object -ExpandProperty Name | Sort-Object
if (Test-Path Env:TAMPILOKA_IDENTITY_ADMIN_TOKEN) {
  "TAMPILOKA_IDENTITY_ADMIN_TOKEN: set"
} else {
  "TAMPILOKA_IDENTITY_ADMIN_TOKEN: unset"
}`,
          caption: "Directory = receipt bukti build/versi, bukan tempat token. Pakai folder state yang sama untuk retry/rollback, dan hapus direktori lock lokal .tampiloka-deploy.lock yang kosong hanya setelah pemiliknya dipastikan berhenti.",
        },
      ],
    },
    {
      id: "flag-kritis",
      heading: "Tabel Flag Lengkap per Perintah & Perilaku Fail-Closed",
      blocks: [
        {
          type: "paragraph",
          text: "Tabel berikut adalah satu-satunya rujukan flag halaman ini dan diselaraskan dengan HELP serta allow-set parser di packages/cli/src/index.mjs: flag di luar allow-set sebuah perintah ditolak dengan pesan tidak berlaku untuk perintah tersebut, flag ganda ditolak, dan flag nilai tanpa nilai ditolak. Bentuk --flag=<nilai> diterima sama seperti --flag <nilai>.",
        },
        {
          type: "table",
          caption: "Flag lengkap per perintah",
          headers: ["Perintah", "Flag yang diterima", "Wajib & catatan fail-closed"],
          rows: [
            [
              "list",
              "--json; global --help/-h, --version/-v",
              "Tanpa flag wajib. --json menghasilkan daftar template untuk skrip.",
            ],
            [
              "presets [template]",
              "Argumen posisional [template] opsional (bawaan commerce); --json; global --help/--version",
              "Template direncanakan (mis. operations) ditolak sampai tersedia; gunakan tampiloka list untuk status.",
            ],
            [
              "doctor",
              "--dir <path>; --json; global --help/--version",
              "Tanpa --dir memakai direktori kerja. Memerlukan tampiloka.project.json di proyek hasil create (atau jalankan di root monorepo templates).",
            ],
            [
              "create <nama>",
              "--template <id>; --preset <id>; --level <id>; --layout <id>; --theme <id>; --card <id>; --button <id>; --typography <id>; --database <id>; --object-storage <id>; --modules catalog; --features <ids>; --name <text>; --phone <628...> / --whatsapp <628...>; --color <#RRGGBB>; --landing-theme <id>; --landing-accent <hex>; --logo <https-url>; --email <text>; --address <text>; --landing <path>; --outlets <path>; --out <path>; --yes; --dry-run; --json; --help",
              "Argumen <nama> adalah slug proyek 1-63 huruf kecil/angka/tanda hubung. Folder tujuan yang sudah ada TIDAK PERNAH ditimpa. Tanpa --yes pada terminal interaktif, CLI bertanya template/preset/desain. --phone dan --whatsapp tidak boleh bersamaan. Detail nilai per template ada pada tabel create di bawah.",
            ],
            [
              "new-cafe <nama>",
              "Subset create yang sama dengan --template cafe terpaksa; preset bawaan menu-order-cashier bila tanpa --modules; --modules catalog untuk menu baca-saja",
              "--template non-cafe ditolak. --preset dan --modules tidak boleh bersamaan, termasuk pada create cafe.",
            ],
            [
              "deploy",
              "--org <id>; --dir <path>; --domain <hostname>; --yes; --json; --env staging|production; --confirm-production; --dry-run; --preflight; --landing-only; --cafe-source <path>; --cafe-ref <sha>; --cafe-runtime containers|workers; --cafe-runtime-revision <id>; --init-database; --provision-turso; --turso-generation <outlet-id>:<id>; --reuse-cafe-worker-version <uuid>; --native-pos",
              "--org wajib. --env bawaan staging; hanya staging/production (prod/dev DITOLAK parser). --env production selalu wajib --confirm-production, termasuk --dry-run/--preflight; live production juga wajib --domain + --yes. --preflight dijalankan sebagai pemanggilan tersendiri tanpa --dry-run/--provision-turso/--turso-generation.",
            ],
            [
              "adopt-turso",
              "--org <id>; --dir <path>; --domain <hostname>; --evidence <file>; --yes; --json; --env staging|production; --confirm-production",
              "--org, --domain, --evidence, dan --yes wajib pada sintaks resmi. TIDAK menerima --turso-generation, --cafe-runtime, --provision-turso, --native-pos, atau --landing-only. Production wajib --env production --confirm-production dan bukti binding.environment production dalam scope Infisical prod.",
            ],
            [
              "rollback",
              "--org <id>; --dir <path>; --domain <hostname>; --yes; --json; --env staging|production; --confirm-production; --landing-only",
              "--org wajib; --domain/--yes direkomendasikan eksplisit (wajib untuk live production sesuai pola deploy). TIDAK menerima --client/--outlet dan tidak menerima flag backend Cafe (mis. --cafe-runtime, --provision-turso, --turso-generation).",
            ],
          ],
        },
        {
          type: "table",
          caption: "create/new-cafe: template tersedia & pilihan nilainya (termasuk non-Cafe)",
          headers: ["Template", "Preset", "Level / layout / tema / fitur"],
          rows: [
            [
              "cafe (bawaan new-cafe)",
              "menu-order-cashier (bawaan new-cafe); preset lain sesuai tampiloka presets cafe; ATAU --modules catalog (menu publik baca-saja dari content/menu.json, tanpa database demo)",
              "--theme: boxy, rounded, editorial, playful, airy; --color hanya cafe (#RRGGBB). --database bawaan cafe: postgresql; --object-storage bawaan: s3.",
            ],
            [
              "commerce",
              "Susunan preset commerce (editorial, market, atelier, compact dipakai juga sebagai pilihan --layout)",
              "--level: catalog, whatsapp, store, advanced. --layout: editorial/market/atelier/compact. --theme: sand/ink/forest. --card: open/framed/soft. --button: solid/outline. --features: promotions,taxes,service-fees,customer-accounts,loyalty-points,membership-tiers, atau none/all.",
            ],
            [
              "booking",
              "medical, aesthetic, detailing, consulting",
              "--level: catalog, whatsapp, booking, full. --layout: appointment-first, editorial, service-market, minimal-professional. --theme: sage, rose, slate, ochre. --card/--button/--features/--color tidak berlaku untuk booking.",
            ],
            [
              "school",
              "exam-prep, language, skills, institution",
              "--level: profile, whatsapp, enrollment, full. --layout: academic-editorial, course-discovery, contemporary-learning, institutional. --theme: cobalt, forest, neutral, burgundy. --typography: editorial, modern, humanist (hanya school). --features: progress-reports,additional-branches,notifications.",
            ],
            [
              "operations / dashboard",
              "Direncanakan (operations: preset food/retail/supplies direncanakan)",
              "tampiloka list menampilkannya sebagai direncanakan; presets operations dan create --template operations pada paket publik tetap DITOLAK sampai standalone terverifikasi. CLI tidak membuat proyek yang belum punya implementasi.",
            ],
          ],
        },
        {
          type: "table",
          caption: "create: flag bersama & batasannya",
          headers: ["Flag", "Makna", "Batasan"],
          rows: [
            ["--out <path>", "Folder induk proyek; bawaan direktori kerja", "Proyek dibuat di luar templates/ dan packages/ sumber; folder tujuan tidak ditimpa"],
            ["--database <id>", "turso, d1, atau postgresql", "Bawaan: cafe=postgresql, lainnya=turso"],
            ["--object-storage <id>", "uploadthing atau s3", "Bawaan s3"],
            ["--name/--email/--address/--logo/--landing/--outlets", "Identitas brand, kontak, logo https-url, JSON landing (headline/description/links), JSON daftar outlet (slug/name/timezone/address; outlet pertama = POS)", "Nama brand maks. 80 karakter; --phone/--whatsapp format 628... tanpa +/spasi"],
            ["--landing-theme/--landing-accent", "Tema landing: warm, minimal, editorial; warna aksi hex", "Detail lanjutan landing ada di landing/site.json hasil generator"],
            ["--yes / --dry-run / --json", "--yes memakai bawaan tanpa pertanyaan; --dry-run menampilkan rencana tanpa menulis berkas; --json untuk skrip", "--dry-run --json aman untuk otomasi pemeriksaan pilihan"],
          ],
        },
        {
          type: "table",
          caption: "deploy: flag kritis (perilaku & nilai yang benar)",
          headers: ["Flag", "Makna", "Catatan keamanan"],
          rows: [
            ["--org <id> (wajib)", "Organisasi Identity pemilik layanan", "Jangan menukar org antar-outlet; cocokkan dengan hasil --preflight"],
            ["--dir <path>", "Folder proyek hasil create/new-cafe", "Folder yang sama untuk dry-run, preflight, deploy, retry, rollback"],
            ["--domain <hostname>", "Hostname landing target di bawah suffix environment", "Production live wajib eksplisit bersama --yes; staging interaktif boleh memilih via prompt"],
            ["--yes", "Konfirmasi eksekusi tanpa prompt pilihan hostname", "CI selalu memakai --domain + --yes; production live wajib keduanya"],
            ["--env staging | production", "Environment CLI terpilih; bawaan staging", "prod/dev bukan id CLI (ditolak). Slug Infisical prod hanya untuk infisical run --env prod"],
            ["--confirm-production", "Konfirmasi wajib untuk production", "Wajib pada SETIAP pemanggilan production termasuk --dry-run/--preflight; ditolak tanpa --env production"],
            ["--dry-run", "Rencana + hash build deterministik tanpa login/provider", "Selalu mulai dari sini; baca outputnya sebelum preflight/deploy"],
            ["--preflight", "Baca ID publik proyek/outlet/layanan dari Core tanpa perubahan provider", "Jalankan tersendiri; jangan digabung --dry-run/--provision-turso/--turso-generation"],
            ["--landing-only", "Terbitkan landing/profil tanpa registrasi layanan POS", "Pakai ID proyek terpisah; tipe layanan/org/origin terikat pada ID proyek"],
            ["--cafe-source <path> + --cafe-ref <sha>", "Checkout & commit Cafe untuk backend terkelola (bawaan runtime containers)", "CLI mengarsipkan commit terpilih; perubahan lokal checkout yang belum ter-commit tidak ikut terbangun"],
            ["--cafe-runtime containers | workers", "containers (bawaan) atau workers (Turso + R2 privat via antarmuka S3)", "Workers butuh --cafe-source berisi entrypoint privat CafeBackend; bukan kewajiban universal semua deploy"],
            ["--cafe-runtime-revision <id>", "Revisi runtime baru saat receipt hilang, versi aktif berubah, atau secret rilis dirotasi", "Jangan dipakai untuk menghindari verifikasi receipt yang masih valid"],
            ["--init-database", "Inisialisasi skema+katalog pada Turso environment terpilih yang masih kosong", "Jalur terpisah dari --provision-turso; butuh TURSO_DATABASE_URL & TURSO_AUTH_TOKEN lewat runtime untuk DB yang sudah disiapkan"],
            ["--provision-turso", "Buat DB Turso khusus outlet + simpan receipt/kredensial SQL di Infisical", "Hanya untuk proyek database turso; receipt TAMPILOKA_TURSO_DATABASE_RECEIPT & kredensial TAMPILOKA_TURSO_DATABASE_CREDENTIALS dikelola CLI"],
            ["--turso-generation <outlet-id>:<id>", "Pin generasi Turso tetap (id 1-32 huruf kecil/angka/tanda hubung, diawali huruf/angka)", "Memerlukan --cafe-runtime workers --provision-turso; outlet-id dari --preflight; dipakai untuk upgrade same-DB & PITR ke generasi BARU"],
            ["--reuse-cafe-worker-version <uuid> (WAJIB nilai)", "Wajibkan reuse Worker privat & kredensial Turso yang sudah tersimpan", "UUID versi BACKEND privat dari receipt lokal, berbeda dari versionId landing; tanpa nilai parser menolak"],
            ["--native-pos", "Izinkan POS native (origin Capacitor/Tauri terdaftar di Core)", "Sertakan pada setiap deploy yang membutuhkan akses native; backend tetap verifikasi token & penugasan staf"],
          ],
        },
        {
          type: "callout",
          tone: "security",
          title: "--confirm-production wajib, termasuk untuk dry-run",
          body: "Di environment production, CLI menolak berjalan tanpa --confirm-production — termasuk untuk --dry-run dan --preflight — dan menolak sebaliknya (--confirm-production tanpa --env production). Urutan baku produksi adalah doctor -> dry-run -> preflight -> deploy, semuanya dengan --org/--domain/--yes dan scope Infisical prod yang sama. Jangan menyalin nilai staging ke production: issuer, suffix, prefix resource (tl-prd-*/tl-pos-prd-*), dan receipt saling mengikat secara fail-closed.",
        },
        {
          type: "callout",
          tone: "tip",
          title: "Urutan deploy yang wajib diikuti",
          body: "Selalu jalankan doctor -> dry-run -> preflight -> deploy dalam folder proyek, state dir (~/.local/state/tampiloka), Infisical scope, dan generasi yang sama. Jangan langsung menjalankan deploy produksi, dan jangan mengulang perintah produksi dengan flag berbeda sebelum membaca output dry-run/preflight.",
        },
      ],
    },
    {
      id: "contoh-operasional",
      heading: "Contoh Operasional yang Dapat Disalin",
      blocks: [
        {
          type: "code",
          label: "Fresh deploy staging (autentikasi browser otomatis, tanpa login terpisah)",
          language: "bash",
          code: `tampiloka doctor --dir ./<project-slug>
tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.<suffix-staging> --yes --dry-run --json
# Preflight tersendiri (butuh login browser PKCE saat proses berjalan):
infisical run --env staging --path /platform/vars --path /platform/secrets \\
  --path /clients/<client-slug>/<outlet-slug>/vars \\
  --path /clients/<client-slug>/<outlet-slug>/secrets \\
  --include-imports=false --secret-overriding=false --expand=false -- \\
  tampiloka deploy --dir ./<project-slug> --org <org-id> \\
    --domain <client-slug>.<suffix-staging> --preflight --json
# Deploy Workers terkelola (ganti dengan scope infisical run resmi di seksi Infisical):
tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.<suffix-staging> --yes \\
  --cafe-source <path-checkout-tampiloka-cafe> --cafe-ref <sha-commit-cafe> \\
  --cafe-runtime workers --provision-turso --native-pos --json`,
          caption: "Fresh deploy membuat Worker landing + backend privat + DB Turso outlet. Selalu dahului dengan doctor, dry-run, lalu preflight; otorisasi browser terjadi otomatis pada preflight/deploy, bukan lewat perintah login.",
        },
        {
          type: "code",
          label: "Fresh deploy staging (PowerShell)",
          language: "powershell",
          code: `# PowerShell: urutan yang sama seperti blok Bash di atas.
tampiloka doctor --dir ./<project-slug>
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.<suffix-staging> --yes --dry-run --json
# Preflight tersendiri (butuh login browser PKCE saat proses berjalan):
$env:INFISICAL_TOKEN = $env:TAMPILOKA_INFISICAL_ACCESS_TOKEN
infisical run \`
  --env staging \`
  --path /platform/vars --path /platform/secrets \`
  --path /clients/<client-slug>/<outlet-slug>/vars \`
  --path /clients/<client-slug>/<outlet-slug>/secrets \`
  --include-imports=false --secret-overriding=false --expand=false -- \`
  tampiloka deploy --dir ./<project-slug> --org <org-id> \`
    --domain <client-slug>.<suffix-staging> --preflight --json
Remove-Item Env:INFISICAL_TOKEN -ErrorAction SilentlyContinue
# Deploy Workers terkelola (pakai scope infisical run PowerShell resmi
# di seksi Infisical, BUKAN perintah polos di bawah ini tanpa wrapper):
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.<suffix-staging> --yes \`
  --cafe-source <path-checkout-tampiloka-cafe> --cafe-ref <sha-commit-cafe> \`
  --cafe-runtime workers --provision-turso --native-pos --json`,
          caption: "Jangan menjalankan baris deploy terakhir tanpa wrapper infisical run resmi dari seksi Infisical (PowerShell); baris itu hanya menunjukkan flag CLI-nya. Urutan wajib tetap doctor -> dry-run -> preflight -> deploy.",
        },
        {
          type: "code",
          label: "Fresh deploy production (setiap panggilan wajib --confirm-production)",
          language: "bash",
          code: `tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.clients.tampiloka.site --yes \\
  --env production --confirm-production --dry-run --json
tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.clients.tampiloka.site \\
  --env production --confirm-production --preflight --json
# Eksekusi hanya setelah dry-run/preflight diperiksa, lewat infisical run --env prod:
tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.clients.tampiloka.site --yes \\
  --cafe-source <path-checkout-tampiloka-cafe> --cafe-ref <sha-commit-cafe> \\
  --cafe-runtime workers --provision-turso --native-pos \\
  --env production --confirm-production --json`,
          caption: "Production live wajib --domain + --yes eksplisit (tanpa prompt). Infisical memakai --env prod, CLI memakai --env production; jangan tertukar.",
        },
        {
          type: "code",
          label: "Fresh deploy production (PowerShell)",
          language: "powershell",
          code: `# PowerShell: setiap pemanggilan production wajib --confirm-production.
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.clients.tampiloka.site --yes \`
  --env production --confirm-production --dry-run --json
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.clients.tampiloka.site \`
  --env production --confirm-production --preflight --json
# Eksekusi hanya setelah dry-run/preflight diperiksa, lewat wrapper resmi
# infisical run --env prod PowerShell di seksi Infisical, dengan flag CLI:
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.clients.tampiloka.site --yes \`
  --cafe-source <path-checkout-tampiloka-cafe> --cafe-ref <sha-commit-cafe> \`
  --cafe-runtime workers --provision-turso --native-pos \`
  --env production --confirm-production --json`,
          caption: "Baris terakhir hanya menunjukkan flag CLI production; jalankan lewat blok infisical run --env prod (PowerShell) di seksi Infisical. Infisical memakai --env prod, CLI memakai --env production; jangan tertukar.",
        },
        {
          type: "code",
          label: "Upgrade kode same-DB (generasi sama, receipt/kredensial dipakai ulang)",
          language: "bash",
          code: `tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.clients.tampiloka.site --yes \\
  --env production --confirm-production \\
  --cafe-source <path-checkout-tampiloka-cafe> --cafe-ref <sha-commit-cafe> \\
  --cafe-runtime workers --provision-turso \\
  --turso-generation <outlet-id>:<generation-id> \\
  --reuse-cafe-worker-version <uuid-versi-backend-privat> --native-pos --dry-run --json
# Ulangi perintah yang sama tanpa --dry-run untuk eksekusi setelah rencana diperiksa.`,
          caption: "Upgrade same-DB tidak membuat ulang database dan tidak menerbitkan kredensial baru. Nilai --reuse-cafe-worker-version adalah UUID versi backend privat yang aktif dari receipt lokal (~/.local/state/tampiloka/cafe-workers), bukan versionId landing.",
        },
        {
          type: "code",
          label: "Upgrade kode same-DB (PowerShell)",
          language: "powershell",
          code: `# PowerShell: jalankan lewat wrapper infisical run --env prod resmi
# (seksi Infisical) dengan flag CLI yang persis sama:
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.clients.tampiloka.site --yes \`
  --env production --confirm-production \`
  --cafe-source <path-checkout-tampiloka-cafe> --cafe-ref <sha-commit-cafe> \`
  --cafe-runtime workers --provision-turso \`
  --turso-generation <outlet-id>:<generation-id> \`
  --reuse-cafe-worker-version <uuid-versi-backend-privat> --native-pos --dry-run --json
# Ulangi perintah yang sama tanpa --dry-run untuk eksekusi setelah rencana diperiksa.`,
          caption: "UUID --reuse-cafe-worker-version adalah versi backend privat yang aktif dari receipt lokal, bukan versionId landing, sama seperti blok Bash di atas.",
        },
        {
          type: "code",
          label: "Rollback (benar: --org, bukan --client/--outlet)",
          language: "bash",
          code: `# Production:
tampiloka rollback --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.clients.tampiloka.site --yes \\
  --env production --confirm-production --json
# Staging: perintah yang sama tanpa --env production --confirm-production (bawaan staging).
# Verifikasi setelah rollback:
curl -s https://<client-slug>.clients.tampiloka.site/health
curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
          caption: "Rollback memakai org, domain, folder proyek, Infisical scope, environment, dan state dir yang SAMA dengan deploy terakhir, lalu mengaktifkan versi landing sebelumnya dan memverifikasi ulang origin Portal, snapshot staf outlet yang benar, dan fingerprint konfigurasi. Flag --client/--outlet tidak dikenal parser dan contoh lama yang memakainya salah.",
        },
        {
          type: "code",
          label: "Rollback (PowerShell)",
          language: "powershell",
          code: `# Production (PowerShell):
tampiloka rollback --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.clients.tampiloka.site --yes \`
  --env production --confirm-production --json
# Staging: perintah yang sama tanpa --env production --confirm-production.
# Verifikasi setelah rollback (curl di PowerShell adalah alias, pakai ini):
Invoke-RestMethod "https://<client-slug>.clients.tampiloka.site/health"
Invoke-RestMethod "https://<client-slug>.clients.tampiloka.site/api/v1/deployment"`,
          caption: "Di PowerShell, curl dapat menjadi alias Invoke-WebRequest dengan perilaku berbeda; Invoke-RestMethod di atas adalah bentuk verifikasi yang eksplisit. Sisanya sama seperti blok Bash: org/domain/folder/scope/state dir harus sama dengan deploy terakhir.",
        },
        {
          type: "code",
          label: "Adopsi Turso pra-receipt (benar: --domain + --evidence + --yes, tanpa --turso-generation)",
          language: "bash",
          code: `# Hanya untuk kegagalan terisolasi: DB terbuat (404 sebelum -> 200 sesudah),
# folder outlet kosong dari provisioning state, kegagalan terjadi sebelum
# receipt tersimpan dan sebelum permintaan mint pertama. Lihat seksi
# Pemulihan Lease/Lock untuk syarat bukti lengkapnya.
infisical run --env staging --path /platform/secrets \\
  --path /clients/<client-slug>/<outlet-slug>/secrets \\
  --include-imports=false --secret-overriding=false --expand=false -- \\
  tampiloka adopt-turso --dir ./<project-slug> --org <org-id> \\
    --domain <client-slug>.<suffix-staging> \\
    --evidence /path/privat/turso-evidence.json --yes --json
# Sukses adopt-turso HANYA menyimpan receipt. Ulangi deploy provision semula
# (perintah deploy --provision-turso yang sama) untuk memvalidasi receipt
# lalu membuat & menyimpan token SQL. Production: tambah
# --env production --confirm-production dan scope Infisical prod.`,
          caption: "adopt-turso menolak selector generasi; jangan menulis --turso-generation pada perintah ini. PITR umum tetap memakai restore ke generasi BARU lalu deploy dengan --turso-generation <outlet-id>:<gen-baru> pada target yang belum aktif.",
        },
        {
          type: "code",
          label: "Adopsi Turso pra-receipt (PowerShell)",
          language: "powershell",
          code: `# PowerShell: hanya untuk kegagalan terisolasi pra-receipt seperti di
# blok Bash di atas (DB terbuat 404 -> 200, folder outlet kosong dari
# provisioning state, gagal sebelum receipt & sebelum mint pertama):
$env:INFISICAL_TOKEN = $env:TAMPILOKA_INFISICAL_ACCESS_TOKEN
infisical run \`
  --env staging \`
  --path /platform/secrets \`
  --path /clients/<client-slug>/<outlet-slug>/secrets \`
  --include-imports=false --secret-overriding=false --expand=false -- \`
  tampiloka adopt-turso --dir ./<project-slug> --org <org-id> \`
    --domain <client-slug>.<suffix-staging> \`
    --evidence ./turso-evidence.json --yes --json
Remove-Item Env:INFISICAL_TOKEN -ErrorAction SilentlyContinue
# Sukses adopt-turso HANYA menyimpan receipt. Ulangi deploy provision semula
# untuk memvalidasi receipt lalu membuat & menyimpan token SQL.
# Production: --env prod pada infisical run + --env production
# --confirm-production pada CLI, scope Infisical prod.`,
          caption: "Path --evidence di atas relatif terhadap folder kerja operator; berkas bukti JSON privat itu hanya memuat metadata (tanpa nilai token) dan tidak pernah di-commit. Jangan menulis --turso-generation pada adopt-turso.",
        },
        {
          type: "steps",
          title: "Checklist sebelum menekan deploy produksi",
          steps: [
            {
              title: "Doctor bersih",
              description: "tampiloka doctor --dir <folder-proyek> tanpa error fail.",
            },
            {
              title: "Dry-run dibaca",
              description:
                "--dry-run dengan --env production --confirm-production (dan --org/--domain/--yes) sudah dijalankan dan rencananya — worker tl-prd-*, nama Turso, generasi — diperiksa satu per satu.",
            },
            {
              title: "Preflight lolos",
              description: "--preflight tersendiri terverifikasi dan cocok org/proyek/service/outlet dari Core.",
            },
            {
              title: "Target, scope & auth benar",
              description:
                "Domain <client>.clients.tampiloka.site (bukan staging/demo cafe.tampiloka.site), Infisical --env prod dengan path multi-path resmi, issuer persis https://auth.tampiloka.site, dan state dir ~/.local/state/tampiloka yang sama dengan retry sebelumnya.",
            },
          ],
        },
      ],
    },
    {
      id: "pemulihan-lease-lock",
      heading: "Pemulihan Lease/Lock (TAMPILOKA_TURSO_PROVISION_LOCK) & Retry Idempoten",
      blocks: [
        {
          type: "paragraph",
          text: "Provisioning Turso dilindungi lease di folder Infisical outlet: key TAMPILOKA_TURSO_PROVISION_LOCK (nilai Base64URL berisi ID operasi, waktu mulai UTC, nama runner, PID, dan nama database). Receipt hasil provisioning tersimpan sebagai TAMPILOKA_TURSO_DATABASE_RECEIPT dan pasangan URL+token SQL sebagai satu nilai TAMPILOKA_TURSO_DATABASE_CREDENTIALS. Ketiganya adalah bukti kepemilikan/pengikat scope — bukan sampah yang boleh dibersihkan untuk membuka jalan.",
        },
        {
          type: "steps",
          title: "Retry idempoten yang benar (urutan wajib)",
          steps: [
            {
              title: "Periksa lease pada folder & scope yang sama",
              description:
                "Baca TAMPILOKA_TURSO_PROVISION_LOCK di folder outlet Infisical yang dipakai deploy terakhir (env staging/prod yang sama). Nilai Base64URL-nya memuat ID operasi, waktu mulai UTC, nama runner, PID, dan nama database.",
            },
            {
              title: "Konfirmasi runner berhenti & hasil provider diketahui",
              description:
                "Pastikan runner pemilik lock sudah berhenti dan hasil write provider (create database / mint token) sudah diketahui dari riwayat provider untuk operasi yang sama. Jangan menebak status mint dari kegagalan lokal saja.",
            },
            {
              title: "Hapus HANYA key lock melalui Infisical CLI",
              description:
                "Setelah konfirmasi di atas, hapus hanya key lease TAMPILOKA_TURSO_PROVISION_LOCK lewat Infisical CLI, lalu ulangi perintah deploy yang semula persis (org, domain, folder, flag pin, Infisical scope, generasi, dan state dir ~/.local/state/tampiloka yang sama).",
            },
            {
              title: "Retry mengenali pekerjaan yang sudah tercatat",
              description:
                "CLI memeriksa state Cloudflare/Core dan receipt landing-workers/cafe-workers, mengenali versi dari hash build, dan memakai kembali receipt+kredensial Turso yang cocok. Bila operasi terakhir hanya membaca status, ulangi perintah yang sama adalah jalur yang benar.",
            },
          ],
        },
        {
          type: "code",
          label: "Pemulihan lease TAMPILOKA_TURSO_PROVISION_LOCK (Bash)",
          language: "bash",
          code: `# Lock proses lokal di folder proyek: pastikan pemiliknya sudah berhenti:
ls -la ./<project-slug>/.tampiloka-deploy.lock

# 1) Baca lease di folder & Infisical env yang SAMA dengan deploy terakhir
#    (ganti staging -> prod hanya untuk production). Jangan salin nilainya
#    ke tiket/chat/log; nilai Base64URL-nya memuat ID operasi, waktu mulai
#    UTC, nama runner, PID, dan nama database:
INFISICAL_TOKEN="$TAMPILOKA_INFISICAL_ACCESS_TOKEN" \\
  infisical secrets-manager secrets get TAMPILOKA_TURSO_PROVISION_LOCK \\
    --domain "$TAMPILOKA_INFISICAL_DOMAIN" \\
    --projectId "$TAMPILOKA_INFISICAL_PROJECT_ID" \\
    --env staging --path "$TAMPILOKA_INFISICAL_CAFE_PATH" \\
    --include-imports=false --secret-overriding=false --expand=false \\
    --output json --silent --log-level=error

# 2) Hanya setelah runner dipastikan berhenti & hasil write provider pasti,
#    hapus HANYA key lease ini (BUKAN receipt, BUKAN credentials):
INFISICAL_TOKEN="$TAMPILOKA_INFISICAL_ACCESS_TOKEN" \\
  infisical secrets-manager secrets delete TAMPILOKA_TURSO_PROVISION_LOCK \\
    --type shared --yes \\
    --domain "$TAMPILOKA_INFISICAL_DOMAIN" \\
    --projectId "$TAMPILOKA_INFISICAL_PROJECT_ID" \\
    --env staging --path "$TAMPILOKA_INFISICAL_CAFE_PATH" \\
    --silent --log-level=error

# 3) Ulangi perintah deploy semula PERSIS sama (org, domain, folder proyek,
#    flag pin/generasi, Infisical scope, dan state dir yang sama).`,
          caption: "Urutan di atas mengikuti langkah retry idempoten di atas. Bila hasil mint token belum pasti, berhenti di langkah 1: periksa riwayat Turso untuk ID database pada receipt, jangan lanjut ke adopt-turso dan jangan menebak status dari kegagalan lokal saja.",
        },
        {
          type: "code",
          label: "Pemulihan lease TAMPILOKA_TURSO_PROVISION_LOCK (PowerShell)",
          language: "powershell",
          code: `# Lock proses lokal di folder proyek: pastikan pemiliknya sudah berhenti:
Get-ChildItem ./<project-slug>/.tampiloka-deploy.lock -ErrorAction SilentlyContinue

# 1) Baca lease di folder & Infisical env yang SAMA dengan deploy terakhir
#    (ganti staging -> prod hanya untuk production). Jangan salin nilainya
#    ke tiket/chat/log:
$env:INFISICAL_TOKEN = $env:TAMPILOKA_INFISICAL_ACCESS_TOKEN
infisical secrets-manager secrets get TAMPILOKA_TURSO_PROVISION_LOCK \`
  --domain $env:TAMPILOKA_INFISICAL_DOMAIN \`
  --projectId $env:TAMPILOKA_INFISICAL_PROJECT_ID \`
  --env staging --path $env:TAMPILOKA_INFISICAL_CAFE_PATH \`
  --include-imports=false --secret-overriding=false --expand=false \`
  --output json --silent --log-level=error

# 2) Hanya setelah runner berhenti & hasil provider pasti, hapus HANYA
#    key lease ini (BUKAN receipt, BUKAN credentials):
infisical secrets-manager secrets delete TAMPILOKA_TURSO_PROVISION_LOCK \`
  --type shared --yes \`
  --domain $env:TAMPILOKA_INFISICAL_DOMAIN \`
  --projectId $env:TAMPILOKA_INFISICAL_PROJECT_ID \`
  --env staging --path $env:TAMPILOKA_INFISICAL_CAFE_PATH \`
  --silent --log-level=error
Remove-Item Env:INFISICAL_TOKEN -ErrorAction SilentlyContinue

# 3) Ulangi perintah deploy semula PERSIS sama (org, domain, folder,
#    flag pin/generasi, scope Infisical, dan state dir yang sama).`,
          caption: "Padanan PowerShell persis blok Bash di atas: --type shared wajib karena lease provisioning disimpan sebagai secret shared. Production hanya mengganti --env staging menjadi --env prod pada kedua perintah Infisical ini (flag CLI production tetap --env production --confirm-production).",
        },
        {
          type: "callout",
          tone: "security",
          title: "Jangan hapus receipt/credentials dan jangan langsung terbitkan token baru",
          body: "Jangan hapus TAMPILOKA_TURSO_DATABASE_RECEIPT atau TAMPILOKA_TURSO_DATABASE_CREDENTIALS untuk membuka lock, dan jangan langsung menerbitkan token SQL baru (mint) sebagai jalan pintas. Receipt mengikat nama/ID database pada scope Identity+Infisical; menghapusnya memutus bukti kepemilikan dan dapat membuat CLI membuat database duplikat atau menolak generasi yang benar. Bila receipt/kredensial terkelola sudah ada, pertahankan dan pakai ulang.",
          items: [
            "Hapus hanya TAMPILOKA_TURSO_PROVISION_LOCK setelah runner berhenti & hasil provider pasti — tidak ada key lain yang ikut dihapus",
            "Token SQL yang responsnya hilang sebelum sempat disimpan tidak dapat diambil kembali; periksa riwayat Turso untuk ID database di receipt sebelum retry",
            "Rotasi kredensial aktif dapat membatalkan token yang masih dipakai: perlu konfirmasi pengguna database terlebih dahulu, dan periksa metadata operasi tanpa menyalin nilai token ke log/berkas",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Hasil mint yang belum pasti: lock sengaja ditahan",
          body: "Setelah permintaan penerbitan token dikirim, respons gagal (termasuk HTTP 502, 503, atau 504) atau respons sukses tanpa JWT yang valid membuat CLI menahan lock. Hentikan retry buta: periksa riwayat Turso untuk ID database pada receipt, pastikan status kredensial SQL, dan selesaikan pengelolaan kredensial pada database itu sebelum melepas lock. Jika asal database atau status penerbitan token belum pasti, hentikan pemulihan — jangan lanjut ke adopt-turso.",
        },
        {
          type: "table",
          caption: "Artefak retry idempoten dan peran masing-masing",
          headers: ["Artefak (nama saja)", "Lokasi", "Peran saat retry"],
          rows: [
            ["$XDG_STATE_HOME/tampiloka/landing-workers (bawaan ~/.local/state/tampiloka/landing-workers)", "State dir lokal CLI", "Bukti reservasi Worker landing; CLI mengenali nama Worker yang sudah dipakai Cloudflare"],
            ["$XDG_STATE_HOME/tampiloka/cafe-workers (bawaan ~/.local/state/tampiloka/cafe-workers)", "State dir lokal CLI", "Receipt versi backend privat; dipakai --reuse-cafe-worker-version dan verifikasi versi aktif"],
            ["TAMPILOKA_TURSO_PROVISION_LOCK", "Folder Infisical outlet /secrets", "Lease provisioning; hanya key ini yang boleh dihapus setelah konfirmasi (lihat langkah di atas)"],
            ["TAMPILOKA_TURSO_DATABASE_RECEIPT", "Folder Infisical outlet /secrets", "Pengikat nama/ID DB dengan scope; JANGAN dihapus untuk membuka lock"],
            ["TAMPILOKA_TURSO_DATABASE_CREDENTIALS", "Folder Infisical outlet /secrets", "Pasangan URL+token SQL satu nilai; JANGAN dihapus/diganti token baru untuk membuka lock"],
            [".tampiloka-deploy.lock", "Folder proyek lokal", "Lock proses satu deploy; hapus direktori kosongnya hanya setelah pemilik dipastikan berhenti dan serialkan satu proyek per runner"],
          ],
        },
        {
          type: "paragraph",
          text: "Pengecualian receipt yang sempit: adopt-turso hanya berlaku bila bukti lengkap menunjukkan kegagalan terisolasi setelah database dibuat tetapi sebelum receipt tersimpan dan sebelum permintaan mint pertama — pembacaan nama database yang sama persis sebelum deploy menghasilkan HTTP 404, sesudahnya HTTP 200, kedua pemeriksaan menunjukkan folder outlet tanpa provisioning keys (termasuk lock, receipt, kredensial terkelola, TURSO_DATABASE_URL, TURSO_AUTH_TOKEN), tidak ada runner/penulis lain yang dapat membuat database atau meminta token, dan urutan operasi pada revisi CLI yang dijalankan membuktikan kegagalan terjadi sebelum penyimpanan receipt dan sebelum mint pertama. Berkas bukti JSON privat versi 1 memuat metadata itu (isolatedPreReceiptFailure: true, before/after http+provisioningKeys, binding environment/origin/issuer/organizationId/projectId/serviceId/outletSlug/outletId/infisicalDomain/infisicalProjectId/infisicalPath, dan database organization/group/name/id/hostname) — hanya metadata, tanpa nilai token. Bila syarat mana pun belum pasti, hentikan adopsi dan kembali ke alur periksa lock di atas.",
        },
      ],
    },
  ],
};

export const cliReferencePageEn: DocsPageContent = {
  slug: "cli-reference",
  track: "internal",
  locale: "en",
  title: "`tampiloka` CLI Reference",
  summary:
    "CLI authentication, the official multi-path infisical run pattern, the complete per-command flag tables, operational examples aligned with index.mjs, and Turso lease/lock recovery with idempotent retry.",
  readingTimeMinutes: 14,
  lastUpdated: "2026-12-07",
  leadVisual: "system-architecture",
  sections: [
    {
      id: "daftar-perintah",
      heading: "Command List",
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
          text: "The tampiloka CLI (soezyxstt/tampiloka-templates, bin tampiloka, version 1.0.0) is the official operator path to create client projects, validate them, deploy the landing and Cafe backend to staging (default) or production, adopt a Turso receipt on isolated pre-receipt failure, and roll back the landing. Every production command is fail-closed: without explicit confirmation the command stops before making any change. Global help is available via tampiloka --help (-h) and version via tampiloka --version (-v).",
        },
        {
          type: "table",
          caption: "tampiloka CLI commands (aligned with HELP in packages/cli/src/index.mjs)",
          headers: ["Command", "Purpose", "When to use"],
          rows: [
            ["tampiloka list [--json]", "List templates and their status (ready to create / planned)", "Initial inventory"],
            ["tampiloka presets [template] [--json]", "List presets and feature levels for a template; default commerce", "Choosing a preset/template"],
            ["tampiloka create <name> [options]", "Create a new client project in general, including non-Cafe templates", "New commerce/school/booking/cafe projects"],
            ["tampiloka new-cafe <name> [options]", "Alias of create with the cafe template forced; default preset menu-order-cashier", "Client Cafe onboarding (step 3)"],
            ["tampiloka doctor [--dir <path>] [--json]", "Check the structure & configuration of an existing generated project", "Gate before deploy"],
            ["tampiloka deploy --org <id> [--dir] [--domain] [--yes] [--env] [--confirm-production]", "Deploy the landing (and managed Cafe backend) to the selected environment; staging by default", "Outlet releases & upgrades"],
            ["tampiloka adopt-turso --org <id> --domain <hostname> --evidence <file> --yes", "Recover a Turso receipt from isolated pre-receipt-failure evidence; stores the receipt only", "After the DB was created but before its receipt was stored (narrow case, see Lease/Lock Recovery)"],
            ["tampiloka rollback --org <id> [--dir] [--domain] [--yes] [--env] [--confirm-production]", "Return to the selected environment's previous landing version; staging by default", "Post-deploy incidents"],
            ["tampiloka --help / -h, --version / -v", "Show CLI help / version", "Quick terminal reference"],
          ],
        },
        {
          type: "code",
          label: "Template, preset & diagnosis inventory (Bash)",
          language: "bash",
          code: `# Template inventory (available vs planned) and presets per template:
tampiloka list
tampiloka list --json
tampiloka presets cafe
tampiloka presets commerce --json

# Doctor: structure & configuration gate for generated projects.
tampiloka doctor --dir ./<project-slug>
tampiloka doctor --dir ./<project-slug> --json`,
        },
        {
          type: "code",
          label: "Template, preset & diagnosis inventory (PowerShell)",
          language: "powershell",
          code: `# These one-line commands are identical in PowerShell (Windows):
tampiloka list
tampiloka presets cafe
tampiloka doctor --dir ./<project-slug>

# In PowerShell, change folders with Set-Location, e.g.:
# Set-Location ./<project-slug>`,
        },
        {
          type: "code",
          label: "Scaffold a new project: create / new-cafe (Bash & PowerShell)",
          language: "bash",
          code: `# Cafe: template forced to cafe, default preset menu-order-cashier.
# These one-line commands are also valid as-is in PowerShell:
tampiloka new-cafe <project-slug> --yes

# Read-only public cafe menu (no preset, no demo database):
tampiloka new-cafe <project-slug> --modules catalog --yes

# Non-Cafe (commerce & booking examples):
tampiloka create <project-slug> --template commerce --preset atelier --level store \\
  --features promotions,taxes --yes
tampiloka create <project-slug> --template booking --preset medical --level full \\
  --theme sage --yes

# Check the choices without writing any files, then scaffold for real:
tampiloka create <project-slug> --template cafe --dry-run --yes --json
tampiloka doctor --dir ./<project-slug>`,
          caption: "An existing destination folder is never overwritten. Without --yes on an interactive terminal the CLI asks for template/preset/design; scripts should always pass explicit --yes as shown above. In PowerShell, replace the trailing \\ on continued lines with a backtick or join them into one line.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Commands that do not exist and flags that are rejected",
          body: "There is no standalone tampiloka login subcommand (see CLI Authentication). The parser also rejects cross-command flags: --client and --outlet are not CLI flags at all, --turso-generation does not apply to adopt-turso or rollback, and --env/--confirm-production are only valid for deploy, adopt-turso, and rollback (rejected for create/new-cafe, doctor, list, presets).",
        },
      ],
    },
    {
      id: "autentikasi-cli",
      heading: "CLI Authentication",
      blocks: [
        {
          type: "paragraph",
          text: "There is no separate tampiloka login subcommand. Authentication runs automatically inside the deploy/preflight process: the CLI opens the default browser on the same machine, the operator signs in with the target organization's owner/admin account whose email is verified, and approves the access request (scope tampiloka:workspaces). The CLI receives the OAuth callback over a temporary loopback port on 127.0.0.1 and exchanges the authorization code using PKCE S256. The public client is tampiloka-deploy-cli, registered in the selected environment's Identity.",
        },
        {
          type: "table",
          caption: "CLI authentication by scenario",
          headers: ["Scenario", "Mechanism", "Where the token is stored"],
          rows: [
            ["Interactive deploy/preflight", "Browser OAuth PKCE S256 via loopback callback; sign in as the target organization owner/admin", "Process memory only; never written to disk, project files, or the state dir"],
            ["Token nearly expired mid-deploy", "The CLI reopens the browser and refreshes the token automatically", "Still process memory only"],
            ["--dry-run", "No login and no contact with any provider", "No token"],
            ["CI/automation that already holds a short-lived OAuth token", "The caller forwards the token to the CLI process only, via the in-memory env TAMPILOKA_IDENTITY_ADMIN_TOKEN", "CLI process environment/memory only; never write it to files, argv, logs, or the repo"],
          ],
        },
        {
          type: "code",
          label: "In-memory token injection for automation/CI (Bash)",
          language: "bash",
          code: `# Automation only: an OAuth token valid <=15 minutes, for this CLI
# process only. Never write the value to files/argv/logs; no shell tracing.

# (a) In-memory injection: the variable attaches to the tampiloka process only:
(
  set +x
  TAMPILOKA_IDENTITY_ADMIN_TOKEN="<short-lived-oauth-token-from-your-runtime>" \\
    tampiloka deploy --dir ./<project-slug> --org <org-id> \\
      --domain <client-slug>.<staging-suffix> --preflight --json
)

# (b) Interactive browser flow: drop any stale injection from this env,
# so the CLI signs in automatically via the browser (PKCE S256):
unset TAMPILOKA_IDENTITY_ADMIN_TOKEN
tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.<staging-suffix> --preflight --json`,
          caption: "Do not use token injection for --dry-run (no sign-in needed). The placeholder value is substituted by the CI runtime/secret manager while the process runs; it is never stored in the repo or a script.",
        },
        {
          type: "code",
          label: "In-memory token injection for automation/CI (PowerShell)",
          language: "powershell",
          code: `# Automation only: an OAuth token valid <=15 minutes, for this CLI
# process only. Never write the value to files/argv/logs.

# (a) In-memory injection via $env: (remove it right after the run):
$env:TAMPILOKA_IDENTITY_ADMIN_TOKEN = "<short-lived-oauth-token-from-your-runtime>"
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.<staging-suffix> --preflight --json
Remove-Item Env:TAMPILOKA_IDENTITY_ADMIN_TOKEN -ErrorAction SilentlyContinue

# (b) Interactive browser flow: drop any stale injection from this session
# first, so the CLI signs in automatically via the browser (PKCE S256):
Remove-Item Env:TAMPILOKA_IDENTITY_ADMIN_TOKEN -ErrorAction SilentlyContinue
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.<staging-suffix> --preflight --json`,
          caption: "PowerShell has no automatic subshell like Bash: an $env: variable stays in the session until removed. Always run Remove-Item Env:... after an automation invocation (or close the terminal session).",
        },
        {
          type: "callout",
          tone: "security",
          title: "Access tokens live at most 15 minutes, in memory only",
          body: "The CLI OAuth access token is valid for at most 15 minutes and stays in process memory — it is never stored on disk. Consequences: (1) there is no CLI token file to look for; (2) for the interactive browser flow, leave TAMPILOKA_IDENTITY_ADMIN_TOKEN empty by unsetting it from the process environment, so the CLI does not reuse a stale injected token; (3) automation callers may only forward a legitimately obtained short-lived OAuth token as TAMPILOKA_IDENTITY_ADMIN_TOKEN for that CLI process, never a shared permanent token.",
          items: [
            "No CLI credential file on disk (the state dir holds build/version receipts, not access tokens)",
            "The issuer must match the environment exactly: staging https://auth-staging.tampiloka.site, production https://auth.tampiloka.site (TAMPILOKA_IDENTITY_URL; any other issuer is rejected fail-closed)",
            "Reference the key name TAMPILOKA_IDENTITY_ADMIN_TOKEN only in docs/tickets/chat; its value travels only via the Infisical runtime/process injection",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "Sign-in is per process, not per machine",
          body: "Because the token lives only in process memory, every new deploy/preflight invocation repeats the browser flow (or a fresh automation token injection). That is deliberate: there is no persistent CLI session on the operator's disk that could leak.",
        },
      ],
    },
    {
      id: "infisical-run-dan-state-dir",
      heading: "Official `infisical run` Pattern (Multi-Path) & State Dir",
      blocks: [
        {
          type: "paragraph",
          text: "Deploy/adopt-turso/rollback commands run through infisical run with the verified Tampiloka Infisical configuration, so the key names (never values) the CLI reads come from the right folders. The official pattern is multi-path (platform vars+secrets and client-outlet vars+secrets) with the three mandatory flags --include-imports=false --secret-overriding=false --expand=false, so there is no cross-importing, no silent overriding between paths, and no secret-reference expansion in the shell.",
        },
        {
          type: "code",
          label: "Staging: multi-path infisical run (CLI --env staging is the default)",
          language: "bash",
          code: `# Key names only in docs; values come only from the Infisical runtime.
# No shell tracing (set +x); the machine-identity token is forwarded as
# INFISICAL_TOKEN from the TAMPILOKA_INFISICAL_ACCESS_TOKEN env var.
export TAMPILOKA_INFISICAL_DOMAIN=<confirmed-infisical-api-origin>
export TAMPILOKA_INFISICAL_PROJECT_ID=<tampiloka-infisical-project-uuid>
export TAMPILOKA_INFISICAL_CAFE_PATH=/clients/<client-slug>/<outlet-slug>/secrets

(
  set +x
  unset DEBUG NODE_DEBUG NODE_DEBUG_NATIVE NODE_OPTIONS TAMPILOKA_IDENTITY_ADMIN_TOKEN
  INFISICAL_TOKEN="$TAMPILOKA_INFISICAL_ACCESS_TOKEN" infisical run \\
    --silent --log-level=error --log-destination=stderr \\
    --domain "$TAMPILOKA_INFISICAL_DOMAIN" \\
    --projectId "$TAMPILOKA_INFISICAL_PROJECT_ID" \\
    --env staging \\
    --path /platform/vars --path /platform/secrets \\
    --path /clients/<client-slug>/<outlet-slug>/vars \\
    --path "$TAMPILOKA_INFISICAL_CAFE_PATH" \\
    --include-imports=false --secret-overriding=false --expand=false -- \\
    tampiloka deploy --dir ./<project-slug> --org <org-id> \\
      --domain <client-slug>.<staging-suffix> --yes --json
)`,
          caption: "For the browser flow, TAMPILOKA_IDENTITY_ADMIN_TOKEN is deliberately unset inside the process; the CLI signs in automatically via the browser. Remove that unset line only for automation that injects a short-lived OAuth token.",
        },
        {
          type: "code",
          label: "Production: switch the Infisical slug to prod + the CLI production flags",
          language: "bash",
          code: `# The Infisical production slug is prod, but the CLI id stays production
# (the CLI parser rejects prod). Paths & the three mandatory flags are identical:
INFISICAL_TOKEN="$TAMPILOKA_INFISICAL_ACCESS_TOKEN" infisical run \\
  --silent --log-level=error --log-destination=stderr \\
  --domain "$TAMPILOKA_INFISICAL_DOMAIN" \\
  --projectId "$TAMPILOKA_INFISICAL_PROJECT_ID" \\
  --env prod \\
  --path /platform/vars --path /platform/secrets \\
  --path /clients/<client-slug>/<outlet-slug>/vars \\
  --path "$TAMPILOKA_INFISICAL_CAFE_PATH" \\
  --include-imports=false --secret-overriding=false --expand=false -- \\
  tampiloka deploy --dir ./<project-slug> --org <org-id> \\
    --domain <client-slug>.clients.tampiloka.site --yes \\
    --env production --confirm-production --json`,
          caption: "Every --env production invocation (including --dry-run and --preflight) requires --confirm-production; live production deploys also require explicit --domain and --yes with no interactive prompt. The Turso receipt binds this environment and fails closed on any scope mismatch.",
        },
        {
          type: "code",
          label: "Staging: multi-path infisical run (PowerShell)",
          language: "powershell",
          code: `# PowerShell (Windows): the exact counterpart of the Bash multi-path
# pattern above. The machine-identity token is forwarded as
# INFISICAL_TOKEN from the TAMPILOKA_INFISICAL_ACCESS_TOKEN env var;
# its value is never printed.
$env:TAMPILOKA_INFISICAL_DOMAIN = "<confirmed-infisical-api-origin>"
$env:TAMPILOKA_INFISICAL_PROJECT_ID = "<tampiloka-infisical-project-uuid>"
$env:TAMPILOKA_INFISICAL_CAFE_PATH = "/clients/<client-slug>/<outlet-slug>/secrets"

# Browser flow: drop a stale token injection & shell tracing from this session:
Remove-Item Env:TAMPILOKA_IDENTITY_ADMIN_TOKEN -ErrorAction SilentlyContinue
Remove-Item Env:DEBUG, Env:NODE_OPTIONS -ErrorAction SilentlyContinue
$env:INFISICAL_TOKEN = $env:TAMPILOKA_INFISICAL_ACCESS_TOKEN
infisical run \`
  --silent --log-level=error --log-destination=stderr \`
  --domain $env:TAMPILOKA_INFISICAL_DOMAIN \`
  --projectId $env:TAMPILOKA_INFISICAL_PROJECT_ID \`
  --env staging \`
  --path /platform/vars --path /platform/secrets \`
  --path /clients/<client-slug>/<outlet-slug>/vars \`
  --path $env:TAMPILOKA_INFISICAL_CAFE_PATH \`
  --include-imports=false --secret-overriding=false --expand=false -- \`
  tampiloka deploy --dir ./<project-slug> --org <org-id> \`
    --domain <client-slug>.<staging-suffix> --yes --json
Remove-Item Env:INFISICAL_TOKEN -ErrorAction SilentlyContinue`,
          caption: "PowerShell line continuation is a backtick at end of line (not a backslash like Bash). The $env:TAMPILOKA_INFISICAL_* variables hold only non-secret names/placeholders and stay in the session until the session closes or you remove them manually.",
        },
        {
          type: "code",
          label: "Production: multi-path infisical run (PowerShell)",
          language: "powershell",
          code: `# The Infisical production slug is prod, but the CLI id stays production
# (the CLI parser rejects prod). Paths & the three mandatory flags are identical:
$env:INFISICAL_TOKEN = $env:TAMPILOKA_INFISICAL_ACCESS_TOKEN
infisical run \`
  --silent --log-level=error --log-destination=stderr \`
  --domain $env:TAMPILOKA_INFISICAL_DOMAIN \`
  --projectId $env:TAMPILOKA_INFISICAL_PROJECT_ID \`
  --env prod \`
  --path /platform/vars --path /platform/secrets \`
  --path /clients/<client-slug>/<outlet-slug>/vars \`
  --path $env:TAMPILOKA_INFISICAL_CAFE_PATH \`
  --include-imports=false --secret-overriding=false --expand=false -- \`
  tampiloka deploy --dir ./<project-slug> --org <org-id> \`
    --domain <client-slug>.clients.tampiloka.site --yes \`
    --env production --confirm-production --json
Remove-Item Env:INFISICAL_TOKEN -ErrorAction SilentlyContinue`,
          caption: "Same as Bash: every --env production invocation (including --dry-run/--preflight) requires --confirm-production, and live production deploys also require explicit --domain + --yes.",
        },
        {
          type: "table",
          caption: "Key names per environment (names only; values live in Infisical)",
          headers: ["Concern", "Staging", "Production"],
          rows: [
            ["Infisical slug vs CLI id", "Infisical staging = CLI staging (default)", "Infisical prod = CLI production"],
            ["Identity issuer (TAMPILOKA_IDENTITY_URL)", "https://auth-staging.tampiloka.site", "https://auth.tampiloka.site"],
            ["Domain suffix", "TAMPILOKA_STAGING_DOMAIN_SUFFIX", "TAMPILOKA_PRODUCTION_DOMAIN_SUFFIX"],
            ["Portal origin", "TAMPILOKA_STAGING_PORTAL_ORIGIN", "TAMPILOKA_PRODUCTION_PORTAL_ORIGIN"],
            ["Cloudflare zone", "TAMPILOKA_STAGING_CLOUDFLARE_ZONE_ID", "TAMPILOKA_PRODUCTION_CLOUDFLARE_ZONE_ID"],
            ["Connected Cafe backend (optional)", "TAMPILOKA_CAFE_STAGING_ORIGIN", "TAMPILOKA_CAFE_PRODUCTION_ORIGIN"],
            ["Shared by both environments", "CLOUDFLARE_ACCOUNT_ID, CLOUDFLARE_API_TOKEN, CLIENT_LANDING_PROVISIONING_KEY, TAMPILOKA_IDENTITY_ADMIN_TOKEN, TAMPILOKA_TURSO_ORG, TAMPILOKA_TURSO_GROUP, TAMPILOKA_TURSO_PLATFORM_TOKEN, TAMPILOKA_INFISICAL_DOMAIN, TAMPILOKA_INFISICAL_PROJECT_ID, TAMPILOKA_INFISICAL_CAFE_PATH, TAMPILOKA_INFISICAL_ACCESS_TOKEN", "Same (production values come only from the Infisical prod runtime)"],
          ],
        },
        {
          type: "code",
          label: "State dir & in-memory env checks (Bash)",
          language: "bash",
          code: `# Local CLI state dir: build/version receipts, NOT a token store.
# Default ~/.local/state/tampiloka when XDG_STATE_HOME is unset.
state_root="\${XDG_STATE_HOME:-$HOME/.local/state}"
ls -la "$state_root/tampiloka/landing-workers" \\
       "$state_root/tampiloka/cafe-workers"
# The project folder may also hold the single-deploy process lock:
ls -la ./<project-slug>/.tampiloka-deploy.lock

# Check the in-memory env WITHOUT printing any values (key names only):
env | cut -d= -f1 | grep -E '^TAMPILOKA_' | sort
[ -n "$TAMPILOKA_IDENTITY_ADMIN_TOKEN" ] \\
  && echo "TAMPILOKA_IDENTITY_ADMIN_TOKEN: set" \\
  || echo "TAMPILOKA_IDENTITY_ADMIN_TOKEN: unset"`,
          caption: "Use the SAME local state for redeploys, retries, and rollback; serialize one project's deploys on a single runner. Local lock .tampiloka-deploy.lock: delete its empty directory only after confirming the owning process has stopped. Do not copy the state dir between machines/runners to continue the same deploy, and do not delete the receipts inside it to force a new path.",
        },
        {
          type: "code",
          label: "State dir & in-memory env checks (PowerShell)",
          language: "powershell",
          code: `# Local CLI state dir: build/version receipts, NOT a token store.
# Default $HOME/.local/state when XDG_STATE_HOME is unset.
$stateRoot = if ($env:XDG_STATE_HOME) { $env:XDG_STATE_HOME } else { Join-Path $HOME ".local\\state" }
Get-ChildItem (Join-Path $stateRoot "tampiloka\\landing-workers"), \`
  (Join-Path $stateRoot "tampiloka\\cafe-workers") -ErrorAction SilentlyContinue
Get-ChildItem ./<project-slug>/.tampiloka-deploy.lock -ErrorAction SilentlyContinue

# Check the in-memory env WITHOUT printing any values (key names only):
Get-ChildItem Env: | Where-Object Name -like "TAMPILOKA_*" |
  Select-Object -ExpandProperty Name | Sort-Object
if (Test-Path Env:TAMPILOKA_IDENTITY_ADMIN_TOKEN) {
  "TAMPILOKA_IDENTITY_ADMIN_TOKEN: set"
} else {
  "TAMPILOKA_IDENTITY_ADMIN_TOKEN: unset"
}`,
          caption: "Use the same state folder for retries/rollback, and delete the empty local .tampiloka-deploy.lock directory only after its owner is confirmed stopped.",
        },
      ],
    },
    {
      id: "flag-kritis",
      heading: "Complete Per-Command Flag Tables & Fail-Closed Behavior",
      blocks: [
        {
          type: "paragraph",
          text: "The tables below are this page's single flag reference, aligned with the HELP text and the parser allow-sets in packages/cli/src/index.mjs: a flag outside a command's allow-set is rejected as not applicable to that command, duplicate flags are rejected, and value flags without a value are rejected. The --flag=<value> form is accepted just like --flag <value>.",
        },
        {
          type: "table",
          caption: "Complete flags per command",
          headers: ["Command", "Accepted flags", "Required & fail-closed notes"],
          rows: [
            [
              "list",
              "--json; global --help/-h, --version/-v",
              "No required flags. --json emits the template list for scripts.",
            ],
            [
              "presets [template]",
              "Optional positional [template] (default commerce); --json; global --help/--version",
              "Planned templates (e.g. operations) are rejected until available; use tampiloka list for status.",
            ],
            [
              "doctor",
              "--dir <path>; --json; global --help/--version",
              "Without --dir it uses the working directory. Requires tampiloka.project.json in a generated project (or run it from the templates monorepo root).",
            ],
            [
              "create <name>",
              "--template <id>; --preset <id>; --level <id>; --layout <id>; --theme <id>; --card <id>; --button <id>; --typography <id>; --database <id>; --object-storage <id>; --modules catalog; --features <ids>; --name <text>; --phone <628...> / --whatsapp <628...>; --color <#RRGGBB>; --landing-theme <id>; --landing-accent <hex>; --logo <https-url>; --email <text>; --address <text>; --landing <path>; --outlets <path>; --out <path>; --yes; --dry-run; --json; --help",
              "The <name> argument is the project slug: 1-63 lowercase letters/digits/hyphens. An existing destination folder is NEVER overwritten. Without --yes on an interactive terminal the CLI asks template/preset/design. --phone and --whatsapp must not be combined. Per-template values are in the create table below.",
            ],
            [
              "new-cafe <name>",
              "The same create subset with --template cafe forced; default preset menu-order-cashier when --modules is absent; --modules catalog for the read-only menu",
              "A non-cafe --template is rejected. --preset and --modules must not be combined, including on create cafe.",
            ],
            [
              "deploy",
              "--org <id>; --dir <path>; --domain <hostname>; --yes; --json; --env staging|production; --confirm-production; --dry-run; --preflight; --landing-only; --cafe-source <path>; --cafe-ref <sha>; --cafe-runtime containers|workers; --cafe-runtime-revision <id>; --init-database; --provision-turso; --turso-generation <outlet-id>:<id>; --reuse-cafe-worker-version <uuid>; --native-pos",
              "--org is required. --env defaults to staging; only staging/production are accepted (prod/dev are REJECTED by the parser). --env production always requires --confirm-production, including --dry-run/--preflight; live production also requires --domain + --yes. Run --preflight as its own invocation without --dry-run/--provision-turso/--turso-generation.",
            ],
            [
              "adopt-turso",
              "--org <id>; --dir <path>; --domain <hostname>; --evidence <file>; --yes; --json; --env staging|production; --confirm-production",
              "--org, --domain, --evidence, and --yes are required by the official syntax. Does NOT accept --turso-generation, --cafe-runtime, --provision-turso, --native-pos, or --landing-only. Production requires --env production --confirm-production and evidence binding.environment production inside the Infisical prod scope.",
            ],
            [
              "rollback",
              "--org <id>; --dir <path>; --domain <hostname>; --yes; --json; --env staging|production; --confirm-production; --landing-only",
              "--org is required; --domain/--yes are recommended explicitly (required for live production, matching the deploy pattern). Does NOT accept --client/--outlet and does not accept Cafe backend flags (e.g. --cafe-runtime, --provision-turso, --turso-generation).",
            ],
          ],
        },
        {
          type: "table",
          caption: "create/new-cafe: available templates & their choices (including non-Cafe)",
          headers: ["Template", "Presets", "Level / layout / theme / features"],
          rows: [
            [
              "cafe (new-cafe default)",
              "menu-order-cashier (new-cafe default); other presets via tampiloka presets cafe; OR --modules catalog (read-only public menu from content/menu.json, no demo database)",
              "--theme: boxy, rounded, editorial, playful, airy; --color is cafe-only (#RRGGBB). --database default for cafe: postgresql; --object-storage default: s3.",
            ],
            [
              "commerce",
              "Commerce arrangement presets (editorial, market, atelier, compact are also used as --layout choices)",
              "--level: catalog, whatsapp, store, advanced. --layout: editorial/market/atelier/compact. --theme: sand/ink/forest. --card: open/framed/soft. --button: solid/outline. --features: promotions,taxes,service-fees,customer-accounts,loyalty-points,membership-tiers, or none/all.",
            ],
            [
              "booking",
              "medical, aesthetic, detailing, consulting",
              "--level: catalog, whatsapp, booking, full. --layout: appointment-first, editorial, service-market, minimal-professional. --theme: sage, rose, slate, ochre. --card/--button/--features/--color do not apply to booking.",
            ],
            [
              "school",
              "exam-prep, language, skills, institution",
              "--level: profile, whatsapp, enrollment, full. --layout: academic-editorial, course-discovery, contemporary-learning, institutional. --theme: cobalt, forest, neutral, burgundy. --typography: editorial, modern, humanist (school only). --features: progress-reports,additional-branches,notifications.",
            ],
            [
              "operations / dashboard",
              "Planned (operations: food/retail/supplies presets planned)",
              "tampiloka list shows them as planned; presets operations and create --template operations stay REJECTED in the public package until the standalone build is verified. The CLI never creates a project that has no implementation.",
            ],
          ],
        },
        {
          type: "table",
          caption: "create: shared flags & their limits",
          headers: ["Flag", "Meaning", "Limits"],
          rows: [
            ["--out <path>", "Parent folder for the project; default is the working directory", "Projects are created outside the source templates/ and packages/ dirs; the destination folder is never overwritten"],
            ["--database <id>", "turso, d1, or postgresql", "Defaults: cafe=postgresql, everything else=turso"],
            ["--object-storage <id>", "uploadthing or s3", "Default s3"],
            ["--name/--email/--address/--logo/--landing/--outlets", "Brand identity, contact, https-url logo, landing JSON (headline/description/links), outlets JSON (slug/name/timezone/address; first outlet = POS)", "Brand name max. 80 characters; --phone/--whatsapp in 628... format without +/spaces"],
            ["--landing-theme/--landing-accent", "Landing theme: warm, minimal, editorial; hex action color", "Further landing detail lives in the generated landing/site.json"],
            ["--yes / --dry-run / --json", "--yes uses defaults without asking; --dry-run shows the plan without writing files; --json for scripts", "--dry-run --json is safe for choice-checking automation"],
          ],
        },
        {
          type: "table",
          caption: "deploy: critical flags (correct behavior & values)",
          headers: ["Flag", "Meaning", "Security note"],
          rows: [
            ["--org <id> (required)", "Identity organization owning the service", "Never swap orgs between outlets; match the --preflight output"],
            ["--dir <path>", "Folder of the generated create/new-cafe project", "The same folder for dry-run, preflight, deploy, retry, rollback"],
            ["--domain <hostname>", "Target landing hostname under the environment suffix", "Live production requires it explicitly together with --yes; interactive staging may choose via prompt"],
            ["--yes", "Confirm execution without the hostname-choice prompt", "CI always uses --domain + --yes; live production requires both"],
            ["--env staging | production", "Selected CLI environment; default staging", "prod/dev are not CLI ids (rejected). The Infisical prod slug is only for infisical run --env prod"],
            ["--confirm-production", "Mandatory confirmation for production", "Required on EVERY production invocation including --dry-run/--preflight; rejected without --env production"],
            ["--dry-run", "Plan + deterministic build hash with no login/provider calls", "Always start here; read the output before preflight/deploy"],
            ["--preflight", "Read public project/outlet/service IDs from Core with no provider changes", "Run it on its own; do not combine with --dry-run/--provision-turso/--turso-generation"],
            ["--landing-only", "Publish the landing/profile with no POS service registration", "Use a separate project ID; service type/org/origin are bound to the project ID"],
            ["--cafe-source <path> + --cafe-ref <sha>", "Cafe checkout & commit for the managed backend (default runtime containers)", "The CLI archives the selected commit; uncommitted local checkout changes are not built"],
            ["--cafe-runtime containers | workers", "containers (default) or workers (Turso + private R2 via the S3 interface)", "Workers needs a --cafe-source containing the private CafeBackend entrypoint; not a universal deploy requirement"],
            ["--cafe-runtime-revision <id>", "New runtime revision when a receipt is lost, the active version changed, or release secrets were rotated", "Not a way to bypass verification of a still-valid receipt"],
            ["--init-database", "Initialize schema+catalog on the selected environment's still-empty Turso DB", "Separate path from --provision-turso; needs TURSO_DATABASE_URL & TURSO_AUTH_TOKEN via the runtime for a prepared DB"],
            ["--provision-turso", "Create the outlet-specific Turso DB + store its receipt/SQL credentials in Infisical", "For database: turso projects only; CLI-managed TAMPILOKA_TURSO_DATABASE_RECEIPT & TAMPILOKA_TURSO_DATABASE_CREDENTIALS"],
            ["--turso-generation <outlet-id>:<id>", "Pin a fixed Turso generation (id: 1-32 lowercase/digits/hyphens, starting with a letter or digit)", "Requires --cafe-runtime workers --provision-turso; outlet-id from --preflight; used for same-DB upgrades & PITR into a NEW generation"],
            ["--reuse-cafe-worker-version <uuid> (value REQUIRED)", "Force reuse of the stored private Worker version and Turso credentials", "The private BACKEND version UUID from the local receipt, different from the landing versionId; the parser rejects it without a value"],
            ["--native-pos", "Allow the native POS (Capacitor/Tauri origins registered in Core)", "Include it on every deploy that needs native access; the backend still verifies tokens and staff assignment"],
          ],
        },
        {
          type: "callout",
          tone: "security",
          title: "--confirm-production is required, even for dry runs",
          body: "In production the CLI refuses to run without --confirm-production — including for --dry-run and --preflight — and refuses the reverse (--confirm-production without --env production). The standard production sequence is doctor -> dry-run -> preflight -> deploy, all with the same --org/--domain/--yes and Infisical prod scope. Never copy staging values into production: issuer, suffix, resource prefixes (tl-prd-*/tl-pos-prd-*), and receipts are bound together fail-closed.",
        },
        {
          type: "callout",
          tone: "tip",
          title: "Required deploy sequence",
          body: "Always run doctor -> dry-run -> preflight -> deploy in the same project folder, state dir (~/.local/state/tampiloka), Infisical scope, and generation. Never jump straight to a production deploy, and don't re-run a production command with different flags before reading the dry-run/preflight output.",
        },
      ],
    },
    {
      id: "contoh-operasional",
      heading: "Copyable Operational Examples",
      blocks: [
        {
          type: "code",
          label: "Fresh staging deploy (automatic browser auth, no separate login)",
          language: "bash",
          code: `tampiloka doctor --dir ./<project-slug>
tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.<staging-suffix> --yes --dry-run --json
# Preflight on its own (browser PKCE sign-in happens during this process):
infisical run --env staging --path /platform/vars --path /platform/secrets \\
  --path /clients/<client-slug>/<outlet-slug>/vars \\
  --path /clients/<client-slug>/<outlet-slug>/secrets \\
  --include-imports=false --secret-overriding=false --expand=false -- \\
  tampiloka deploy --dir ./<project-slug> --org <org-id> \\
    --domain <client-slug>.<staging-suffix> --preflight --json
# Managed Workers deploy (use the official infisical run scope from the Infisical section):
tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.<staging-suffix> --yes \\
  --cafe-source <tampiloka-cafe-checkout-path> --cafe-ref <cafe-commit-sha> \\
  --cafe-runtime workers --provision-turso --native-pos --json`,
          caption: "A fresh deploy creates the landing Worker + private backend + outlet Turso DB. Always precede it with doctor, dry-run, then preflight; browser authorization happens automatically during preflight/deploy, not via a login command.",
        },
        {
          type: "code",
          label: "Fresh staging deploy (PowerShell)",
          language: "powershell",
          code: `# PowerShell: the same sequence as the Bash block above.
tampiloka doctor --dir ./<project-slug>
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.<staging-suffix> --yes --dry-run --json
# Preflight on its own (browser PKCE sign-in happens during this process):
$env:INFISICAL_TOKEN = $env:TAMPILOKA_INFISICAL_ACCESS_TOKEN
infisical run \`
  --env staging \`
  --path /platform/vars --path /platform/secrets \`
  --path /clients/<client-slug>/<outlet-slug>/vars \`
  --path /clients/<client-slug>/<outlet-slug>/secrets \`
  --include-imports=false --secret-overriding=false --expand=false -- \`
  tampiloka deploy --dir ./<project-slug> --org <org-id> \`
    --domain <client-slug>.<staging-suffix> --preflight --json
Remove-Item Env:INFISICAL_TOKEN -ErrorAction SilentlyContinue
# Managed Workers deploy (use the official PowerShell infisical run scope
# from the Infisical section, NOT the bare command below without a wrapper):
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.<staging-suffix> --yes \`
  --cafe-source <tampiloka-cafe-checkout-path> --cafe-ref <cafe-commit-sha> \`
  --cafe-runtime workers --provision-turso --native-pos --json`,
          caption: "Do not run the last deploy line without the official infisical run wrapper from the Infisical (PowerShell) section; that line only shows the CLI flags. The required sequence stays doctor -> dry-run -> preflight -> deploy.",
        },
        {
          type: "code",
          label: "Fresh production deploy (every invocation requires --confirm-production)",
          language: "bash",
          code: `tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.clients.tampiloka.site --yes \\
  --env production --confirm-production --dry-run --json
tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.clients.tampiloka.site \\
  --env production --confirm-production --preflight --json
# Execute only after reviewing dry-run/preflight, via infisical run --env prod:
tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.clients.tampiloka.site --yes \\
  --cafe-source <tampiloka-cafe-checkout-path> --cafe-ref <cafe-commit-sha> \\
  --cafe-runtime workers --provision-turso --native-pos \\
  --env production --confirm-production --json`,
          caption: "Live production requires explicit --domain + --yes (no prompt). Infisical uses --env prod, the CLI uses --env production; do not mix them up.",
        },
        {
          type: "code",
          label: "Fresh production deploy (PowerShell)",
          language: "powershell",
          code: `# PowerShell: every production invocation requires --confirm-production.
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.clients.tampiloka.site --yes \`
  --env production --confirm-production --dry-run --json
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.clients.tampiloka.site \`
  --env production --confirm-production --preflight --json
# Execute only after reviewing dry-run/preflight, through the official
# PowerShell infisical run --env prod wrapper (Infisical section),
# with exactly these CLI flags:
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.clients.tampiloka.site --yes \`
  --cafe-source <tampiloka-cafe-checkout-path> --cafe-ref <cafe-commit-sha> \`
  --cafe-runtime workers --provision-turso --native-pos \`
  --env production --confirm-production --json`,
          caption: "The last line only shows the production CLI flags; run it through the Infisical (PowerShell) infisical run --env prod block. Infisical uses --env prod, the CLI uses --env production; do not mix them up.",
        },
        {
          type: "code",
          label: "Same-DB code upgrade (same generation, receipt/credentials reused)",
          language: "bash",
          code: `tampiloka deploy --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.clients.tampiloka.site --yes \\
  --env production --confirm-production \\
  --cafe-source <tampiloka-cafe-checkout-path> --cafe-ref <cafe-commit-sha> \\
  --cafe-runtime workers --provision-turso \\
  --turso-generation <outlet-id>:<generation-id> \\
  --reuse-cafe-worker-version <private-backend-version-uuid> --native-pos --dry-run --json
# Repeat the same command without --dry-run to execute after reviewing the plan.`,
          caption: "A same-DB upgrade does not recreate the database and issues no new credentials. --reuse-cafe-worker-version takes the active private backend version UUID from the local receipt (~/.local/state/tampiloka/cafe-workers), not the landing versionId.",
        },
        {
          type: "code",
          label: "Same-DB code upgrade (PowerShell)",
          language: "powershell",
          code: `# PowerShell: run through the official infisical run --env prod wrapper
# (Infisical section) with exactly these CLI flags:
tampiloka deploy --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.clients.tampiloka.site --yes \`
  --env production --confirm-production \`
  --cafe-source <tampiloka-cafe-checkout-path> --cafe-ref <cafe-commit-sha> \`
  --cafe-runtime workers --provision-turso \`
  --turso-generation <outlet-id>:<generation-id> \`
  --reuse-cafe-worker-version <private-backend-version-uuid> --native-pos --dry-run --json
# Repeat the same command without --dry-run to execute after reviewing the plan.`,
          caption: "The --reuse-cafe-worker-version UUID is the active private backend version from the local receipt, not the landing versionId, exactly as in the Bash block above.",
        },
        {
          type: "code",
          label: "Rollback (correct: --org, not --client/--outlet)",
          language: "bash",
          code: `# Production:
tampiloka rollback --dir ./<project-slug> --org <org-id> \\
  --domain <client-slug>.clients.tampiloka.site --yes \\
  --env production --confirm-production --json
# Staging: the same command without --env production --confirm-production (staging is the default).
# Verify after rollback:
curl -s https://<client-slug>.clients.tampiloka.site/health
curl -s https://<client-slug>.clients.tampiloka.site/api/v1/deployment`,
          caption: "Rollback uses the same org, domain, project folder, Infisical scope, environment, and state dir as the last deploy, reactivates the previous landing version, and re-verifies the Portal origin, the correct outlet's staff snapshot, and the configuration fingerprint. The --client/--outlet flags are unknown to the parser and old examples using them are wrong.",
        },
        {
          type: "code",
          label: "Rollback (PowerShell)",
          language: "powershell",
          code: `# Production (PowerShell):
tampiloka rollback --dir ./<project-slug> --org <org-id> \`
  --domain <client-slug>.clients.tampiloka.site --yes \`
  --env production --confirm-production --json
# Staging: the same command without --env production --confirm-production.
# Verify after rollback (curl in PowerShell is an alias; use this instead):
Invoke-RestMethod "https://<client-slug>.clients.tampiloka.site/health"
Invoke-RestMethod "https://<client-slug>.clients.tampiloka.site/api/v1/deployment"`,
          caption: "In PowerShell, curl can alias Invoke-WebRequest with different behavior; Invoke-RestMethod above is the explicit verification form. Everything else matches the Bash block: org/domain/folder/scope/state dir must match the last deploy.",
        },
        {
          type: "code",
          label: "Pre-receipt Turso adoption (correct: --domain + --evidence + --yes, no --turso-generation)",
          language: "bash",
          code: `# Only for isolated pre-receipt failure: DB created (404 before -> 200 after),
# outlet folder empty of provisioning state, failure before any receipt was
# stored and before the first mint request. See Lease/Lock Recovery for the
# full evidence requirements.
infisical run --env staging --path /platform/secrets \\
  --path /clients/<client-slug>/<outlet-slug>/secrets \\
  --include-imports=false --secret-overriding=false --expand=false -- \\
  tampiloka adopt-turso --dir ./<project-slug> --org <org-id> \\
    --domain <client-slug>.<staging-suffix> \\
    --evidence /path/private/turso-evidence.json --yes --json
# A successful adopt-turso stores ONLY the receipt. Re-run the original
# --provision-turso deploy to validate the receipt, then mint & store the
# SQL token. Production: add --env production --confirm-production and the
# Infisical prod scope.`,
          caption: "adopt-turso rejects generation selectors; do not put --turso-generation on this command. General PITR still restores into a NEW generation, then deploys with --turso-generation <outlet-id>:<new-gen> on a not-yet-active target.",
        },
        {
          type: "code",
          label: "Pre-receipt Turso adoption (PowerShell)",
          language: "powershell",
          code: `# PowerShell: isolated pre-receipt failure only, as in the Bash block
# above (DB created 404 -> 200, outlet folder free of provisioning
# state, failure before receipt storage & before the first mint):
$env:INFISICAL_TOKEN = $env:TAMPILOKA_INFISICAL_ACCESS_TOKEN
infisical run \`
  --env staging \`
  --path /platform/secrets \`
  --path /clients/<client-slug>/<outlet-slug>/secrets \`
  --include-imports=false --secret-overriding=false --expand=false -- \`
  tampiloka adopt-turso --dir ./<project-slug> --org <org-id> \`
    --domain <client-slug>.<staging-suffix> \`
    --evidence ./turso-evidence.json --yes --json
Remove-Item Env:INFISICAL_TOKEN -ErrorAction SilentlyContinue
# A successful adopt-turso stores ONLY the receipt. Re-run the original
# --provision-turso deploy to validate it, then mint & store the SQL token.
# Production: infisical run --env prod + CLI --env production
# --confirm-production, Infisical prod scope.`,
          caption: "The --evidence path above is relative to the operator's working folder; the private evidence JSON carries metadata only (no token values) and is never committed. Do not put --turso-generation on adopt-turso.",
        },
        {
          type: "steps",
          title: "Checklist before pressing production deploy",
          steps: [
            {
              title: "Doctor is clean",
              description: "tampiloka doctor --dir <project-folder> with no failing checks.",
            },
            {
              title: "Dry run has been read",
              description:
                "--dry-run with --env production --confirm-production (and --org/--domain/--yes) has run and its plan — tl-prd-* worker, Turso name, generation — reviewed line by line.",
            },
            {
              title: "Preflight passes",
              description: "Standalone --preflight is verified and org/project/service/outlet match Core.",
            },
            {
              title: "Target, scope & auth are correct",
              description:
                "Domain is <client>.clients.tampiloka.site (not staging, not the cafe.tampiloka.site demo), Infisical --env prod with the official multi-path pattern, issuer exactly https://auth.tampiloka.site, and the same ~/.local/state/tampiloka state dir as previous retries.",
            },
          ],
        },
      ],
    },
    {
      id: "pemulihan-lease-lock",
      heading: "Lease/Lock Recovery (`TAMPILOKA_TURSO_PROVISION_LOCK`) & Idempotent Retry",
      blocks: [
        {
          type: "paragraph",
          text: "Turso provisioning is guarded by a lease in the outlet's Infisical folder: the TAMPILOKA_TURSO_PROVISION_LOCK key (a Base64URL value carrying the operation ID, UTC start time, runner name, PID, and database name). The provisioning receipt is stored as TAMPILOKA_TURSO_DATABASE_RECEIPT and the URL+SQL-token pair as a single TAMPILOKA_TURSO_DATABASE_CREDENTIALS value. All three are ownership/scope-binding evidence — not clutter to clean up in order to force a path through.",
        },
        {
          type: "steps",
          title: "Correct idempotent retry (required order)",
          steps: [
            {
              title: "Inspect the lease in the same folder & scope",
              description:
                "Read TAMPILOKA_TURSO_PROVISION_LOCK in the same outlet Infisical folder used by the last deploy (same staging/prod env). Its Base64URL value carries the operation ID, UTC start time, runner name, PID, and database name.",
            },
            {
              title: "Confirm the runner stopped & the provider outcome is known",
              description:
                "Confirm the owning runner has stopped and the provider write outcome (database create / token mint) is known from provider history for that same operation. Never infer mint status from the local failure alone.",
            },
            {
              title: "Delete ONLY the lock key via the Infisical CLI",
              description:
                "After the confirmation above, delete only the TAMPILOKA_TURSO_PROVISION_LOCK lease key via the Infisical CLI, then repeat the original deploy command exactly (org, domain, folder, pin flags, Infisical scope, generation, and the same ~/.local/state/tampiloka state dir).",
            },
            {
              title: "Retry recognizes already-recorded work",
              description:
                "The CLI cross-checks Cloudflare/Core state and the landing-workers/cafe-workers receipts, recognizes versions from the build hash, and reuses a matching Turso receipt+credentials. If the last operation only read status, repeating the same command is the correct path.",
            },
          ],
        },
        {
          type: "code",
          label: "TAMPILOKA_TURSO_PROVISION_LOCK lease recovery (Bash)",
          language: "bash",
          code: `# Local process lock in the project folder: confirm its owner has stopped:
ls -la ./<project-slug>/.tampiloka-deploy.lock

# 1) Read the lease in the SAME folder & Infisical env as the last deploy
#    (staging -> prod only for production). Never copy its value into
#    tickets/chat/logs; the Base64URL value carries the operation ID,
#    UTC start time, runner name, PID, and database name:
INFISICAL_TOKEN="$TAMPILOKA_INFISICAL_ACCESS_TOKEN" \\
  infisical secrets-manager secrets get TAMPILOKA_TURSO_PROVISION_LOCK \\
    --domain "$TAMPILOKA_INFISICAL_DOMAIN" \\
    --projectId "$TAMPILOKA_INFISICAL_PROJECT_ID" \\
    --env staging --path "$TAMPILOKA_INFISICAL_CAFE_PATH" \\
    --include-imports=false --secret-overriding=false --expand=false \\
    --output json --silent --log-level=error

# 2) Only after the runner is confirmed stopped & the provider write
#    outcome is certain, delete ONLY this lease key (NOT the receipt,
#    NOT the credentials):
INFISICAL_TOKEN="$TAMPILOKA_INFISICAL_ACCESS_TOKEN" \\
  infisical secrets-manager secrets delete TAMPILOKA_TURSO_PROVISION_LOCK \\
    --type shared --yes \\
    --domain "$TAMPILOKA_INFISICAL_DOMAIN" \\
    --projectId "$TAMPILOKA_INFISICAL_PROJECT_ID" \\
    --env staging --path "$TAMPILOKA_INFISICAL_CAFE_PATH" \\
    --silent --log-level=error

# 3) Repeat the original deploy command EXACTLY (same org, domain,
#    project folder, pin flags/generation, Infisical scope, state dir).`,
          caption: "This follows the idempotent-retry steps above. If the token-mint outcome is still uncertain, stop at step 1: check Turso history for the receipt's database ID, do not proceed to adopt-turso, and never infer mint status from the local failure alone.",
        },
        {
          type: "code",
          label: "TAMPILOKA_TURSO_PROVISION_LOCK lease recovery (PowerShell)",
          language: "powershell",
          code: `# Local process lock in the project folder: confirm its owner has stopped:
Get-ChildItem ./<project-slug>/.tampiloka-deploy.lock -ErrorAction SilentlyContinue

# 1) Read the lease in the SAME folder & Infisical env as the last deploy
#    (staging -> prod only for production). Never copy its value into
#    tickets/chat/logs:
$env:INFISICAL_TOKEN = $env:TAMPILOKA_INFISICAL_ACCESS_TOKEN
infisical secrets-manager secrets get TAMPILOKA_TURSO_PROVISION_LOCK \`
  --domain $env:TAMPILOKA_INFISICAL_DOMAIN \`
  --projectId $env:TAMPILOKA_INFISICAL_PROJECT_ID \`
  --env staging --path $env:TAMPILOKA_INFISICAL_CAFE_PATH \`
  --include-imports=false --secret-overriding=false --expand=false \`
  --output json --silent --log-level=error

# 2) Only after the runner stopped & the provider outcome is certain,
#    delete ONLY this lease key (NOT the receipt, NOT the credentials):
infisical secrets-manager secrets delete TAMPILOKA_TURSO_PROVISION_LOCK \`
  --type shared --yes \`
  --domain $env:TAMPILOKA_INFISICAL_DOMAIN \`
  --projectId $env:TAMPILOKA_INFISICAL_PROJECT_ID \`
  --env staging --path $env:TAMPILOKA_INFISICAL_CAFE_PATH \`
  --silent --log-level=error
Remove-Item Env:INFISICAL_TOKEN -ErrorAction SilentlyContinue

# 3) Repeat the original deploy command EXACTLY (same org, domain,
#    folder, pin flags/generation, Infisical scope, state dir).`,
          caption: "Exact PowerShell counterpart of the Bash block above: --type shared is required because the provisioning lease is stored as a shared secret. Production only switches --env staging to --env prod in these two Infisical commands (the CLI flags stay --env production --confirm-production).",
        },
        {
          type: "callout",
          tone: "security",
          title: "Never delete receipt/credentials, and never just mint a fresh token",
          body: "Do not delete TAMPILOKA_TURSO_DATABASE_RECEIPT or TAMPILOKA_TURSO_DATABASE_CREDENTIALS to clear a lock, and do not simply mint a new SQL token as a shortcut. The receipt binds the database name/ID to the Identity+Infisical scope; deleting it breaks ownership evidence and can make the CLI create a duplicate database or reject the correct generation. When CLI-managed receipt/credentials already exist, keep and reuse them.",
          items: [
            "Delete only TAMPILOKA_TURSO_PROVISION_LOCK after the runner stopped and the provider outcome is certain — no other key gets deleted",
            "A SQL token whose response was lost before it could be stored cannot be retrieved; check Turso history for the receipt's database ID before retrying",
            "Rotating live credentials can invalidate in-use tokens: get the database users' confirmation first, and inspect operation metadata without copying token values into logs/files",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Uncertain mint outcome: the lock is deliberately held",
          body: "Once a token-mint request has been sent, a failed response (HTTP 502, 503, or 504 included) or a success response without a valid JWT makes the CLI hold the lock. Stop blind retries: check Turso history for the database ID in the receipt, confirm the SQL credential status, and settle credential management for that database before releasing the lock. If the database origin or mint status is still uncertain, stop the recovery — do not proceed to adopt-turso.",
        },
        {
          type: "table",
          caption: "Idempotent-retry artifacts and their roles",
          headers: ["Artifact (name only)", "Location", "Role during retry"],
          rows: [
            ["$XDG_STATE_HOME/tampiloka/landing-workers (default ~/.local/state/tampiloka/landing-workers)", "Local CLI state dir", "Landing Worker reservation proof; the CLI recognizes a Worker name already used in Cloudflare"],
            ["$XDG_STATE_HOME/tampiloka/cafe-workers (default ~/.local/state/tampiloka/cafe-workers)", "Local CLI state dir", "Private backend version receipts; backs --reuse-cafe-worker-version and active-version verification"],
            ["TAMPILOKA_TURSO_PROVISION_LOCK", "Outlet Infisical /secrets folder", "Provisioning lease; the only key that may be deleted, after confirmation (see steps above)"],
            ["TAMPILOKA_TURSO_DATABASE_RECEIPT", "Outlet Infisical /secrets folder", "DB name/ID-to-scope binding; NEVER delete it to clear a lock"],
            ["TAMPILOKA_TURSO_DATABASE_CREDENTIALS", "Outlet Infisical /secrets folder", "Single-value URL+SQL-token pair; NEVER delete it or swap in a fresh token to clear a lock"],
            [".tampiloka-deploy.lock", "Local project folder", "Single-deploy process lock; delete its empty directory only after its owner is confirmed stopped, and serialize one project per runner"],
          ],
        },
        {
          type: "paragraph",
          text: "The narrow receipt exception: adopt-turso applies only when complete evidence shows an isolated failure after the database was created but before any receipt was stored and before the first mint request — an exact-name read of the same database returned HTTP 404 before the deploy and HTTP 200 after it, both checks showed the outlet folder empty of provisioning keys (lease, receipt, managed credentials, TURSO_DATABASE_URL, TURSO_AUTH_TOKEN), no other runner/writer could create the database or request a token, and the operation order of the CLI revision that ran proves the failure happened before receipt storage and before the first mint. The private version-1 evidence JSON carries only that metadata (isolatedPreReceiptFailure: true, before/after http+provisioningKeys, binding environment/origin/issuer/organizationId/projectId/serviceId/outletSlug/outletId/infisicalDomain/infisicalProjectId/infisicalPath, and database organization/group/name/id/hostname) — metadata only, no token values. If any condition is uncertain, stop the adoption and return to the lock-inspection flow above.",
        },
      ],
    },
  ],
};

/**
 * Bilingual bundle, satu-satunya ekspor yang perlu diimpor bila pemakai
 * ingin kedua locale sekaligus. Untuk drop-in ke `INTERNAL_PAGES`,
 * petakan per locale seperti pada komentar header file ini.
 */
export const cliReferencePage: Record<DocsLocale, DocsPageContent> = {
  id: cliReferencePageId,
  en: cliReferencePageEn,
};

export default cliReferencePage;
