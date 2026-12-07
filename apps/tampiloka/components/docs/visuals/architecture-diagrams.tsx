import { Check, MonitorDown, ShieldCheck, Smartphone, Globe } from "lucide-react";
import type { DocsLocale } from "@/lib/docs/types";
import {
  LegendChip,
  MarkerDefs,
  SvgArrow,
  SvgDiagram,
  SvgLabel,
  SvgNode,
  pick,
  type L,
} from "./shared";
import {
  AnnotatedScreenshot,
  CustomerMenuMock,
  LiveScreenshotThumb,
  PortalSigninMock,
  type ScreenshotAnnotation,
} from "./annotated-screenshot";

/* ── system-architecture ───────────────────────────────────────────────── */

export function SystemArchitecture({ locale }: { locale: DocsLocale }) {
  const t = (id: string, en: string) => pick(locale, { id, en });
  const clientDomain = "<client>.clients.tampiloka.site";
  return (
    <div>
      <SvgDiagram
        viewBox="0 0 960 480"
        label={t(
          "Diagram arsitektur Tampiloka: pelanggan memindai QR ke client landing, terhubung lewat CafeBackend privat ke Turso dan R2 per outlet, dilayani Portal universal dan Identity.",
          "Tampiloka architecture diagram: customers scan a QR to the client landing page, connected via private CafeBackend to per-outlet Turso and R2, served by the universal Portal and Identity.",
        )}
      >
        <MarkerDefs idPrefix="arch" />
        {/* Zones */}
        <rect x={10} y={10} width={940} height={246} rx={18} fill="#f0fdf4" stroke="#bbf7d0" strokeWidth={1.6} />
        <rect x={10} y={268} width={940} height={198} rx={18} fill="#eff6ff" stroke="#bfdbfe" strokeWidth={1.6} />
        <SvgLabel x={30} y={34} text={t("JALUR PELANGGAN & DATA OUTLET", "CUSTOMER PATH & OUTLET DATA")} size={11} weight={800} anchor="start" fill="#15803d" letterSpacing={1.4} />
        <SvgLabel x={30} y={292} text={t("PORTAL UNIVERSAL & IDENTITY BERSAMA", "UNIVERSAL PORTAL & SHARED IDENTITY")} size={11} weight={800} anchor="start" fill="#1d4ed8" letterSpacing={1.4} />

        {/* Customer path */}
        <SvgNode
          x={24} y={58} w={176} h={92}
          title={t("Pelanggan", "Customer")}
          lines={[t("Pindai QR di meja", "Scans the table QR"), t("tanpa aplikasi", "no app needed")]}
          fill="#ffffff" stroke="#22c55e" titleSize={16}
        />
        <SvgNode
          x={252} y={58} w={244} h={92}
          title={t("Client Landing", "Client Landing")}
          lines={[clientDomain, t("Katalog & menu outlet ini", "This outlet's catalog & menu")]}
          fill="#ffffff" stroke="#3b82f6" titleSize={15} lineSize={11} monoLines
        />
        <SvgNode
          x={548} y={58} w={196} h={92}
          title="CafeBackend"
          lines={[t("Private Service Binding", "Private Service Binding"), t("bukan layanan publik", "not a public service")]}
          fill="#fffbeb" stroke="#f59e0b" titleSize={16} dashed
        />

        {/* Per-outlet data cell */}
        <rect x={764} y={46} width={176} height={184} rx={14} fill="#ffffff" fillOpacity={0.65} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="6 5" />
        <SvgNode
          x={776} y={60} w={152} h={62}
          title="Turso DB" lines={[t("per outlet", "per outlet")]}
          fill="#f0fdf4" stroke="#22c55e" titleSize={15} lineSize={11}
        />
        <SvgNode
          x={776} y={136} w={152} h={62}
          title="Private R2" lines={[t("foto per outlet", "per-outlet photos")]}
          fill="#f0fdf4" stroke="#22c55e" titleSize={15} lineSize={11}
        />
        <SvgLabel x={852} y={222} text={t("1 sel data / outlet", "1 data cell / outlet")} size={11} weight={700} fill="#15803d" />

        {/* Arrows: customer path */}
        <SvgArrow idPrefix="arch" d="M 200 104 L 244 104" color="green" />
        <SvgLabel x={222} y={94} text="QR" size={11} weight={800} fill="#15803d" mono />
        <SvgArrow idPrefix="arch" d="M 496 104 L 540 104" color="blue" />
        <SvgArrow idPrefix="arch" d="M 744 82 Q 762 66 772 86" color="slate" />
        <SvgArrow idPrefix="arch" d="M 744 128 Q 762 148 772 164" color="slate" />
        <SvgLabel x={740} y={64} text={t("data", "data")} size={10} weight={700} anchor="end" fill="#475569" />

        {/* Universal portal + identity */}
        <SvgNode
          x={130} y={318} w={360} h={108}
          title={t("Universal Portal", "Universal Portal")}
          lines={["app.tampiloka.site", t("Android APK · Windows Tauri", "Android APK · Windows Tauri")]}
          fill="#ffffff" stroke="#3b82f6" titleSize={17} lineSize={12} monoLines
        />
        <SvgNode
          x={580} y={318} w={300} h={108}
          title="Identity"
          lines={["auth.tampiloka.site", t("PKCE · sesi staf", "PKCE · staff sessions")]}
          fill="#ffffff" stroke="#22c55e" titleSize={17} lineSize={12} monoLines
        />
        <SvgArrow idPrefix="arch" d="M 490 352 L 572 352" color="green" />
        <SvgLabel x={531} y={344} text="PKCE" size={11} weight={800} mono fill="#15803d" />
        <SvgArrow idPrefix="arch" d="M 572 392 L 498 392" color="blue" />
        <SvgLabel x={531} y={408} text={t("sesi", "session")} size={11} weight={700} fill="#2563eb" />
        {/* Portal → CafeBackend (up the left, then along the bottom of the binding) */}
        <SvgArrow idPrefix="arch" d="M 260 318 L 260 164 Q 260 150 276 150 L 540 150" color="blue" />
        <SvgLabel x={272} y={248} text={t("API per outlet", "Per-outlet API")} size={11} weight={700} fill="#2563eb" anchor="start" />
        <SvgArrow idPrefix="arch" d="M 760 318 L 760 91 L 772 91" color="green" opacity={0.75} />
        <SvgLabel x={752} y={238} text={t("provisioning", "provisioning")} size={10} weight={700} fill="#15803d" anchor="end" />
      </SvgDiagram>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <LegendChip swatch="#bfdbfe" label={t("Publik (browser pelanggan)", "Public (customer browser)")} />
        <LegendChip swatch="#f59e0b" dashed label={t("Privat — hanya lewat Binding", "Private — Binding only")} />
        <LegendChip swatch="#22c55e" label={t("Data terisolasi per outlet", "Per-outlet isolated data")} />
        <LegendChip swatch="#3b82f6" label={t("Dibagikan semua outlet", "Shared by every outlet")} />
      </div>
    </div>
  );
}

/* ── multi-tenant-isolation ────────────────────────────────────────────── */

export function MultiTenantIsolation({ locale }: { locale: DocsLocale }) {
  const t = (id: string, en: string) => pick(locale, { id, en });
  return (
    <div>
      <SvgDiagram
        viewBox="0 0 960 470"
        label={t(
          "Perbandingan shared control plane satu Identity dan satu Portal dengan sel tenant terisolasi per outlet, dipisahkan firewall merah dari demo publik.",
          "Comparing one shared Identity and Portal control plane with strictly isolated per-outlet tenant cells, separated by a red firewall from the public demo.",
        )}
      >
        <MarkerDefs idPrefix="mt" />
        {/* Shared control plane */}
        <rect x={16} y={36} width={360} height={336} rx={18} fill="#eff6ff" stroke="#bfdbfe" strokeWidth={1.8} />
        <SvgLabel x={36} y={64} text={t("SHARED CONTROL PLANE", "SHARED CONTROL PLANE")} size={12} weight={800} anchor="start" fill="#1d4ed8" letterSpacing={1.2} />
        <SvgLabel x={36} y={82} text={t("1× untuk semua outlet", "1× for every outlet")} size={11} weight={600} anchor="start" fill="#2563eb" />
        <SvgNode x={48} y={100} w={296} h={92} title="Identity · 1×" lines={["auth.tampiloka.site", t("akun & sesi staf", "staff accounts & sessions")]} fill="#ffffff" stroke="#22c55e" lineSize={11} monoLines />
        <SvgNode x={48} y={216} w={296} h={92} title="Portal · 1×" lines={["app.tampiloka.site", t("POS kasir, dapur, laporan", "cashier POS, kitchen, reports")]} fill="#ffffff" stroke="#3b82f6" lineSize={11} monoLines />
        <SvgLabel x={196} y={340} text={t("tanpa data penjualan outlet", "holds no outlet sales data")} size={11} weight={600} fill="#2563eb" />
        <SvgLabel x={196} y={358} text={t("di dalamnya", "inside it")} size={11} weight={600} fill="#2563eb" />

        {/* Tenant cells */}
        {[
          { y: 36, name: t("Outlet A", "Outlet A"), db: "Turso A", r2: "R2 A", note: t("kredensial & bucket sendiri", "own credentials & bucket") },
          { y: 216, name: t("Outlet B", "Outlet B"), db: "Turso B", r2: "R2 B", note: t("kredensial & bucket sendiri", "own credentials & bucket") },
        ].map((cell, i) => (
          <g key={cell.name}>
            <rect x={424} y={cell.y} width={268} height={156} rx={16} fill={i === 0 ? "#f0fdf4" : "#ffffff"} stroke="#22c55e" strokeWidth={1.8} />
            <SvgLabel x={444} y={cell.y + 28} text={cell.name} size={14} weight={800} anchor="start" fill="#15803d" />
            <SvgNode x={444} y={cell.y + 42} w={228} h={44} title={cell.db} lines={[]} fill="#ffffff" stroke="#94a3b8" titleSize={13} />
            <SvgNode x={444} y={cell.y + 94} w={228} h={44} title={cell.r2} lines={[]} fill="#ffffff" stroke="#94a3b8" titleSize={13} />
            <SvgLabel x={558} y={cell.y + 150} text={cell.note} size={10.5} weight={600} fill="#475569" />
          </g>
        ))}

        {/* Public demo behind firewall */}
        <rect x={736} y={36} width={208} height={336} rx={18} fill="#fef2f2" stroke="#ef4444" strokeWidth={2} strokeDasharray="8 6" />
        <SvgLabel x={840} y={68} text={t("DEMO PUBLIK", "PUBLIC DEMO")} size={13} weight={800} fill="#b91c1c" letterSpacing={1} />
        <SvgLabel x={840} y={92} text="cafe.tampiloka.site" size={11} weight={700} mono fill="#dc2626" />
        <circle cx={840} cy={142} r={26} fill="#fee2e2" stroke="#ef4444" strokeWidth={2} />
        <path d="M 828 142 L 852 142 M 840 128 L 840 156" stroke="#dc2626" strokeWidth={5} strokeLinecap="round" />
        <SvgLabel x={840} y={196} text={t("data contoh", "sample data")} size={12} weight={700} fill="#991b1b" />
        <SvgLabel x={840} y={216} text={t("terpisah total", "fully separate")} size={12} weight={700} fill="#991b1b" />
        <SvgLabel x={840} y={252} text={t("tidak menyentuh", "never touches")} size={11} weight={600} fill="#7f1d1d" />
        <SvgLabel x={840} y={269} text={t("data produksi outlet", "production outlet data")} size={11} weight={600} fill="#7f1d1d" />
        <SvgLabel x={840} y={312} text={t("firewall", "firewall")} size={11} weight={800} mono fill="#be123c" />
        <SvgLabel x={840} y={332} text={t("tanpa jalur data", "no data path")} size={11} weight={600} mono fill="#be123c" />

        {/* Arrows control plane → cells; blocked demo path */}
        <SvgArrow idPrefix="mt" d="M 376 140 Q 400 116 418 112" color="green" />
        <SvgArrow idPrefix="mt" d="M 376 256 Q 400 286 418 290" color="green" />
        <SvgArrow idPrefix="mt" d="M 692 114 L 728 114" color="red" dashed width={2} />
        <path d="M 704 104 L 714 124 M 714 104 L 704 124" fill="none" stroke="#dc2626" strokeWidth={3} strokeLinecap="round" />
        <SvgLabel x={714} y={142} text={t("putus", "cut")} size={10.5} weight={800} fill="#b91c1c" />

        {/* Bottom takeaway */}
        <rect x={16} y={400} width={928} height={48} rx={12} fill="#0f172a" />
        <text x={480} y={421} textAnchor="middle" fill="#ffffff" fontSize={14.5} fontWeight={700}>
          {t("Satu outlet bermasalah tidak menyeret outlet lain — kredensialnya pun berbeda.", "One troubled outlet never drags the others down — its credentials differ too.")}
        </text>
        <text x={480} y={440} textAnchor="middle" fill="#94a3b8" fontSize={11.5} fontWeight={600}>
          {t("Ganti kredensial satu sel tanpa menyentuh sel lain.", "Rotate one cell's credentials without touching the others.")}
        </text>
      </SvgDiagram>
    </div>
  );
}

/* ── install-channels ──────────────────────────────────────────────────── */

const PORTAL_ANNOTATIONS: ScreenshotAnnotation[] = [
  {
    n: 1,
    tone: "emerald",
    title: { id: "Ruang kerja Tampiloka", en: "Tampiloka workspace" },
    body: {
      id: "Pastikan judul ini muncul — artinya Anda di Portal yang benar, bukan halaman demo.",
      en: "Make sure this heading appears — it means you are on the real Portal, not the demo page.",
    },
    box: { x: 29, y: 29, w: 31, h: 9 },
    pin: { x: 24, y: 25 },
  },
  {
    n: 2,
    tone: "blue",
    title: { id: "Kartu masuk", en: "Sign-in card" },
    body: {
      id: "Satu kartu untuk semua outlet. Halaman ini tidak punya formulir email/kata sandi — masuk dilanjutkan lewat OAuth.",
      en: "One card for every outlet. This page has no email/password form — sign-in continues via OAuth.",
    },
    box: { x: 30, y: 46, w: 40, h: 26 },
    pin: { x: 75, y: 58 },
  },
  {
    n: 3,
    tone: "amber",
    title: { id: "Tombol Masuk", en: "Sign-in button" },
    body: {
      id: "Ketuk Masuk. Jika email belum terdaftar, hubungi pemilik untuk undangan — jangan daftar mandiri.",
      en: "Tap Sign in. If your email is not registered yet, ask the owner for an invite — do not self-register.",
    },
    box: { x: 30, y: 75, w: 40, h: 10 },
    pin: { x: 24, y: 80 },
    detail: "PKCE · auth.tampiloka.site",
  },
];

export function InstallChannels({ locale }: { locale: DocsLocale }) {
  const t = (v: L) => pick(locale, v);
  const channels = [
    {
      icon: Globe,
      accent: "bg-blue-100 text-blue-700",
      title: t({ id: "Web — PKCE", en: "Web — PKCE" }),
      lines: [
        t({ id: "Buka app.tampiloka.site di browser kasir", en: "Open app.tampiloka.site in the cashier browser" }),
        t({ id: "Masuk dengan alur PKCE yang aman", en: "Sign in with the secure PKCE flow" }),
        t({ id: "Pasang sebagai PWA agar cepat dibuka", en: "Install it as a PWA for quick launches" }),
      ],
    },
    {
      icon: Smartphone,
      accent: "bg-emerald-100 text-emerald-700",
      title: t({ id: "Android — Direct APK", en: "Android — Direct APK" }),
      lines: [
        t({ id: "APK langsung dari Tampiloka, verifikasi SHA256SUMS", en: "Direct APK from Tampiloka, verify SHA256SUMS" }),
        t({ id: "Notifikasi FCM untuk pesanan baru", en: "FCM notifications for new orders" }),
        t({ id: "Kunci biometrik untuk buka aplikasi", en: "Biometric lock to open the app" }),
      ],
    },
    {
      icon: MonitorDown,
      accent: "bg-slate-200 text-slate-800",
      title: t({ id: "Windows — Tauri NSIS", en: "Windows — Tauri NSIS" }),
      lines: [
        t({ id: "Installer NSIS untuk kasir desktop/depot", en: "NSIS installer for desktop cashier stations" }),
        t({ id: "Auto-updater bertanda tangan Ed25519", en: "Ed25519-signed auto-updater" }),
        t({ id: "Polling pesanan tiap 15 detik", en: "Order polling every 15 seconds" }),
      ],
    },
  ];
  return (
    <div className="space-y-4">
      <div className="mx-auto max-w-[640px]">
        <AnnotatedScreenshot
          locale={locale}
          url="app.tampiloka.site"
          envLabel={t({ id: "Produksi Portal", en: "Production Portal" })}
          envTone="production"
          liveKey="portal-signin"
          annotations={PORTAL_ANNOTATIONS}
          ariaLabel={t({
            id: "Tangkapan layar halaman masuk Portal dengan penunjuk ke judul dan tombol Masuk",
            en: "Screenshot of the Portal sign-in page with pointers to the heading and the Sign in button",
          })}
        >
          <PortalSigninMock locale={locale} />
        </AnnotatedScreenshot>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {channels.map((channel) => {
          const Icon = channel.icon;
          return (
            <div
              key={channel.title}
              className="rounded-2xl border border-slate-200 bg-white p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${channel.accent}`}>
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="text-sm font-extrabold text-[#0f172a]">{channel.title}</h3>
              </div>
              <ul className="mt-3 space-y-1.5">
                {channel.lines.map((line) => (
                  <li key={line} className="flex gap-1.5 text-[12px] leading-snug text-slate-600">
                    <Check aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803d]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <p className="flex items-center justify-center gap-1.5 text-center text-[11px] font-semibold text-slate-500">
        <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-[#15803d]" />
        {t({
          id: "Ketiga jalur masuk ke Portal yang sama — data outlet tidak berpindah antar aplikasi.",
          en: "All three paths enter the same Portal — outlet data never moves between apps.",
        })}
      </p>
    </div>
  );
}

/* ── media-upload-flow ─────────────────────────────────────────────────── */

export function MediaUploadFlow({ locale }: { locale: DocsLocale }) {
  const t = (id: string, en: string) => pick(locale, { id, en });
  const steps = [
    {
      n: 1, title: t("Foto produk", "Product photo"), fill: "#ffffff", stroke: "#22c55e",
      lines: ["JPEG · PNG · WebP", t("maks. 5 MB", "max 5 MB")],
    },
    {
      n: 2, title: "POST /api/v1/media", fill: "#eff6ff", stroke: "#3b82f6",
      lines: ["RBAC", "owner · admin · manager"], monoTitle: true,
    },
    {
      n: 3, title: "Private R2", fill: "#fffbeb", stroke: "#f59e0b",
      lines: [t("bucket per outlet", "per-outlet bucket"), t("bukan publik", "not public")],
    },
    {
      n: 4, title: t("Signed URL", "Signed URL"), fill: "#ffffff", stroke: "#f59e0b",
      lines: ["CAFE_MEDIA_SECRET", t("kedaluwarsa singkat", "short-lived expiry")], monoLines: true,
    },
    {
      n: 5, title: t("Menu pelanggan", "Customer menu"), fill: "#f0fdf4", stroke: "#22c55e",
      lines: [t("foto tampil di katalog", "photo on the catalog"), t("pelanggan QR", "QR customers")],
    },
  ] as const;
  const stepWidth = 168;
  const gap = 24;
  const startX = 12;
  return (
    <div className="space-y-4">
      <SvgDiagram
        viewBox="0 0 960 330"
        label={t(
          "Alur unggah foto produk: berkas divalidasi, diunggah lewat POST /api/v1/media dengan RBAC, disimpan di R2 privat per outlet, lalu ditampilkan lewat signed URL di menu pelanggan.",
          "Product photo upload flow: the file is validated, uploaded via POST /api/v1/media with RBAC, stored in per-outlet private R2, then rendered through a signed URL on the customer menu.",
        )}
      >
        <MarkerDefs idPrefix="media" />
        {steps.map((step, i) => {
          const x = startX + i * (stepWidth + gap);
          const monoTitle = "monoTitle" in step && step.monoTitle;
          return (
            <g key={step.title}>
              <SvgNode
                x={x} y={56} w={stepWidth} h={118}
                title={step.title}
                lines={[...step.lines]}
                fill={step.fill} stroke={step.stroke}
                titleSize={monoTitle ? 11.5 : 15}
                lineSize={11}
                monoTitle={Boolean(monoTitle)}
                monoLines={"monoLines" in step && Boolean(step.monoLines)}
              />
              <circle cx={x + stepWidth / 2} cy={56} r={15} fill={step.stroke} stroke="#ffffff" strokeWidth={3} />
              <text x={x + stepWidth / 2} y={61} textAnchor="middle" fill="#ffffff" fontSize={14} fontWeight={800}>
                {step.n}
              </text>
              {i < steps.length - 1 ? (
                <SvgArrow idPrefix="media" d={`M ${x + stepWidth + 3} 115 L ${x + stepWidth + gap - 3} 115`} color="green" width={2.6} />
              ) : null}
            </g>
          );
        })}
        <rect x={130} y={216} width={700} height={64} rx={12} fill="#0f172a" />
        <text x={480} y={242} textAnchor="middle" fill="#ffffff" fontSize={13.5} fontWeight={700}>
          {t("Validasi dulu di server: format, ukuran ≤ 5 MB, dan peran pengunggah.", "Server validates first: format, size ≤ 5 MB, and the uploader's role.")}
        </text>
        <text x={480} y={264} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight={600}>
          {t("URL foto tidak bisa ditebak — tanpa tanda tangan, gambar tidak terbuka.", "Photo URLs cannot be guessed — without a signature, the image will not open.")}
        </text>
        <SvgLabel x={480} y={36} text={t("DARI KAMERA KE MENU PELANGGAN", "FROM CAMERA TO CUSTOMER MENU")} size={11} weight={800} fill="#15803d" letterSpacing={1.4} />
      </SvgDiagram>

      <div>
        <p className="mb-2 text-[11px] font-bold tracking-wide text-slate-500 uppercase">
          {t("Hasilnya di katalog pelanggan", "The result on the customer catalog")}
        </p>
        <LiveScreenshotThumb
          liveKey="customer-menu"
          locale={locale}
          alt={t(
            "Tangkapan layar menu pelanggan dengan foto produk",
            "Screenshot of the customer menu with product photos",
          )}
          className="aspect-[16/10] w-full rounded-2xl border border-slate-300 object-cover object-top"
        >
          <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-slate-300">
            <CustomerMenuMock locale={locale} />
          </div>
        </LiveScreenshotThumb>
      </div>
    </div>
  );
}
