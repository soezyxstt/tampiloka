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
  return (
    <div>
      <SvgDiagram
        viewBox="0 0 1000 440"
        label={t(
          "Peta alur penggunaan Tampiloka: pelanggan memindai QR untuk melihat menu dan memesan, tim outlet bekerja lewat Web, Android, atau Windows di Portal & Kasir Tampiloka, dan data setiap cabang tersimpan terpisah.",
          "Tampiloka usage flow map: customers scan a QR to browse the menu and order, the outlet team works via Web, Android, or Windows in the Tampiloka Portal & POS, and each branch's data is stored separately.",
        )}
      >
        <MarkerDefs idPrefix="arch" />

        {/* Left column: Users */}
        <rect x={16} y={16} width={276} height={408} rx={18} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.6} />
        <SvgLabel x={36} y={42} text={t("SIAPA YANG MEMAKAI", "WHO USES TAMPILOKA")} size={11} weight={800} anchor="start" fill="#475569" letterSpacing={1.3} />

        <SvgNode
          x={32} y={66} w={244} h={134}
          title={t("Pelanggan", "Customers")}
          lines={[
            t("Pindai QR di meja", "Scan the table QR"),
            t("Lihat menu & langsung pesan", "Browse menu & order directly"),
            t("Tanpa perlu pasang aplikasi", "No app install required"),
          ]}
          fill="#f0fdf4" stroke="#22c55e" titleSize={16} lineSize={12}
        />

        <SvgNode
          x={32} y={248} w={244} h={148}
          title={t("Tim Outlet", "Outlet Team")}
          lines={[
            t("Web · Android · Windows", "Web · Android · Windows"),
            t("Kasir, dapur, manajer & pemilik", "Cashier, kitchen, manager & owner"),
            t("Kelola pesanan, menu & shift", "Manage orders, menu & shifts"),
          ]}
          fill="#eff6ff" stroke="#3b82f6" titleSize={16} lineSize={12}
        />

        {/* Center column: Portal & Cashier */}
        <rect x={346} y={16} width={300} height={408} rx={18} fill="#eff6ff" stroke="#bfdbfe" strokeWidth={1.6} />
        <SvgLabel x={366} y={42} text={t("PUSAT KENDALI OUTLET", "OUTLET CONTROL HUB")} size={11} weight={800} anchor="start" fill="#1d4ed8" letterSpacing={1.3} />

        <SvgNode
          x={366} y={120} w={260} h={196}
          title={t("Portal & Kasir Tampiloka", "Tampiloka Portal & POS")}
          lines={[
            t("Satu akun untuk semua cabang", "One account for every branch"),
            t("Masuk aman & pindah cabang cepat", "Secure sign-in & fast branch switching"),
            t("Pesanan masuk langsung ke kasir", "Orders flow straight to cashier"),
            "app.tampiloka.site",
          ]}
          fill="#ffffff" stroke="#3b82f6" titleSize={16.5} lineSize={12}
        />

        {/* Right column: Per-branch isolated data */}
        <rect x={700} y={16} width={284} height={408} rx={18} fill="#f0fdf4" stroke="#86efac" strokeWidth={1.6} strokeDasharray="7 5" />
        <SvgLabel x={720} y={42} text={t("DATA TIAP CABANG TERPISAH", "SEPARATE DATA PER BRANCH")} size={11} weight={800} anchor="start" fill="#15803d" letterSpacing={1.2} />

        <SvgNode
          x={720} y={68} w={244} h={84}
          title={t("Menu & Harga", "Menu & Pricing")}
          lines={[t("Daftar menu khusus cabang ini", "This branch's own menu & prices")]}
          fill="#ffffff" stroke="#22c55e" titleSize={15} lineSize={11.5}
        />
        <SvgNode
          x={720} y={176} w={244} h={84}
          title={t("Pesanan & Laporan", "Orders & Reports")}
          lines={[t("Riwayat transaksi & rekap shift", "Sales history & shift summaries")]}
          fill="#ffffff" stroke="#22c55e" titleSize={15} lineSize={11.5}
        />
        <SvgNode
          x={720} y={284} w={244} h={84}
          title={t("Foto Produk", "Product Photos")}
          lines={[t("Galeri foto menu tiap cabang", "Menu photo gallery per branch")]}
          fill="#ffffff" stroke="#22c55e" titleSize={15} lineSize={11.5}
        />
        <SvgLabel x={842} y={400} text={t("1 ruang data aman / cabang", "1 dedicated data space / branch")} size={11.5} weight={700} fill="#15803d" />

        {/* Arrows */}
        <SvgArrow idPrefix="arch" d="M 276 133 Q 318 133 324 170 Q 330 192 360 192" color="green" width={2.4} />
        <SvgLabel x={318} y={122} text={t("Menu & pesan", "Menu & order")} size={10.5} weight={700} fill="#15803d" />

        <SvgArrow idPrefix="arch" d="M 276 322 Q 318 322 324 282 Q 330 258 360 258" color="blue" width={2.4} />
        <SvgLabel x={318} y={342} text={t("Kelola", "Manage")} size={10.5} weight={700} fill="#2563eb" />

        <SvgArrow idPrefix="arch" d="M 626 218 L 712 218" color="green" width={2.6} />
        <SvgArrow idPrefix="arch" d="M 626 184 Q 670 184 676 138 Q 682 110 712 110" color="green" width={2} opacity={0.85} />
        <SvgArrow idPrefix="arch" d="M 626 252 Q 670 252 676 298 Q 682 326 712 326" color="green" width={2} opacity={0.85} />
        <SvgLabel x={672} y={206} text={t("Tersimpan", "Saved")} size={10.5} weight={700} fill="#15803d" />
      </SvgDiagram>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <LegendChip swatch="#22c55e" label={t("Jalur pelanggan (tanpa pasang aplikasi)", "Customer path (no app install)")} />
        <LegendChip swatch="#3b82f6" label={t("Portal & aplikasi kasir untuk tim", "Portal & cashier apps for the team")} />
        <LegendChip swatch="#86efac" dashed label={t("Data tersimpan terpisah per cabang", "Data stored separately per branch")} />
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
          "Ilustrasi pemisahan data cabang: satu akun pemilik dapat berpindah antar cabang dari Portal, sementara menu, pesanan, laporan, dan foto Cabang A terpisah penuh dari Cabang B dan halaman demo.",
          "Branch data separation illustration: one owner account can switch between branches from the Portal, while Branch A's menu, orders, reports, and photos stay completely separate from Branch B and the public demo.",
        )}
      >
        <MarkerDefs idPrefix="mt" />
        {/* Owner & team single account */}
        <rect x={16} y={36} width={320} height={336} rx={18} fill="#eff6ff" stroke="#bfdbfe" strokeWidth={1.8} />
        <SvgLabel x={36} y={64} text={t("SATU AKUN UNTUK SEMUA CABANG", "ONE ACCOUNT FOR EVERY BRANCH")} size={11.5} weight={800} anchor="start" fill="#1d4ed8" letterSpacing={1.1} />
        <SvgLabel x={36} y={82} text={t("Pemilik & tim cukup masuk sekali", "Owners & staff only sign in once")} size={11} weight={600} anchor="start" fill="#2563eb" />
        <SvgNode
          x={40} y={102} w={272} h={92}
          title={t("Akun Tampiloka", "Tampiloka Account")}
          lines={[t("Masuk aman dengan email", "Secure sign-in with email"), t("Hak akses diatur sesuai peran", "Access tailored to each role")]}
          fill="#ffffff" stroke="#22c55e" lineSize={11.5}
        />
        <SvgNode
          x={40} y={216} w={272} h={92}
          title={t("Portal Kasir & Dapur", "Cashier & Kitchen Portal")}
          lines={["app.tampiloka.site", t("Pindah cabang kapan saja", "Switch branches anytime")]}
          fill="#ffffff" stroke="#3b82f6" lineSize={11.5}
        />
        <SvgLabel x={176} y={340} text={t("Cukup satu pintu masuk", "One convenient entry point")} size={11} weight={600} fill="#2563eb" />
        <SvgLabel x={176} y={358} text={t("untuk pantau semua cabang", "to monitor every branch")} size={11} weight={600} fill="#2563eb" />

        {/* Separate branch spaces */}
        {[
          {
            y: 36,
            name: t("Cabang A", "Branch A"),
            first: t("Menu, Pesanan & Laporan A", "Branch A Menu, Orders & Reports"),
            second: t("Foto Produk Cabang A", "Branch A Product Photos"),
            note: t("Ruang data khusus Cabang A", "Dedicated space for Branch A"),
          },
          {
            y: 216,
            name: t("Cabang B", "Branch B"),
            first: t("Menu, Pesanan & Laporan B", "Branch B Menu, Orders & Reports"),
            second: t("Foto Produk Cabang B", "Branch B Product Photos"),
            note: t("Ruang data khusus Cabang B", "Dedicated space for Branch B"),
          },
        ].map((branch, i) => (
          <g key={branch.name}>
            <rect x={392} y={branch.y} width={300} height={156} rx={16} fill={i === 0 ? "#f0fdf4" : "#ffffff"} stroke="#22c55e" strokeWidth={1.8} />
            <SvgLabel x={412} y={branch.y + 26} text={branch.name} size={14} weight={800} anchor="start" fill="#15803d" />
            <SvgNode x={412} y={branch.y + 38} w={260} h={42} title={branch.first} lines={[]} fill="#ffffff" stroke="#94a3b8" titleSize={12.5} />
            <SvgNode x={412} y={branch.y + 88} w={260} h={42} title={branch.second} lines={[]} fill="#ffffff" stroke="#94a3b8" titleSize={12.5} />
            <SvgLabel x={542} y={branch.y + 147} text={branch.note} size={10.5} weight={600} fill="#475569" />
          </g>
        ))}

        {/* Public demo */}
        <rect x={740} y={36} width={204} height={336} rx={18} fill="#fef2f2" stroke="#ef4444" strokeWidth={2} strokeDasharray="8 6" />
        <SvgLabel x={842} y={68} text={t("HALAMAN DEMO", "PUBLIC DEMO")} size={13} weight={800} fill="#b91c1c" letterSpacing={1} />
        <SvgLabel x={842} y={92} text="cafe.tampiloka.site" size={11} weight={700} fill="#dc2626" />
        <circle cx={842} cy={142} r={26} fill="#fee2e2" stroke="#ef4444" strokeWidth={2} />
        <path d="M 830 130 L 854 154 M 854 130 L 830 154" stroke="#dc2626" strokeWidth={4.5} strokeLinecap="round" />
        <SvgLabel x={842} y={196} text={t("Data contoh saja", "Sample data only")} size={12} weight={700} fill="#991b1b" />
        <SvgLabel x={842} y={216} text={t("terpisah penuh", "completely separate")} size={12} weight={700} fill="#991b1b" />
        <SvgLabel x={842} y={252} text={t("Tidak pernah menyentuh", "Never touches")} size={11} weight={600} fill="#7f1d1d" />
        <SvgLabel x={842} y={269} text={t("data asli cabang Anda", "your real branch data")} size={11} weight={600} fill="#7f1d1d" />
        <SvgLabel x={842} y={316} text={t("Aman untuk latihan tim", "Safe for team practice")} size={11} weight={700} fill="#be123c" />

        {/* Arrows account → branches; blocked demo path */}
        <SvgArrow idPrefix="mt" d="M 336 140 Q 364 116 386 112" color="green" />
        <SvgArrow idPrefix="mt" d="M 336 256 Q 364 286 386 290" color="green" />
        <SvgArrow idPrefix="mt" d="M 692 114 L 732 114" color="red" dashed width={2} />
        <path d="M 706 104 L 716 124 M 716 104 L 706 124" fill="none" stroke="#dc2626" strokeWidth={3} strokeLinecap="round" />
        <SvgLabel x={716} y={142} text={t("terpisah", "separate")} size={10.5} weight={800} fill="#b91c1c" />

        {/* Bottom takeaway */}
        <rect x={16} y={400} width={928} height={52} rx={12} fill="#0f172a" />
        <text x={480} y={422} textAnchor="middle" fill="#ffffff" fontSize={14} fontWeight={700}>
          {t(
            "Setiap cabang punya ruang data sendiri — data Cabang A tidak pernah bercampur dengan Cabang B.",
            "Every branch has its own data space — Branch A's data never mixes with Branch B.",
          )}
        </text>
        <text x={480} y={442} textAnchor="middle" fill="#94a3b8" fontSize={11.5} fontWeight={600}>
          {t(
            "Pemilik tetap bisa memantau dan berpindah cabang dengan mudah dari satu akun yang sama.",
            "Owners can still monitor and switch between branches easily from one account.",
          )}
        </text>
      </SvgDiagram>
    </div>
  );
}

/* ── install-channels ──────────────────────────────────────────────────── */

function getPortalAnnotations(locale: DocsLocale): ScreenshotAnnotation[] {
  return [
    {
      n: 1,
      tone: "emerald",
      title: { id: "Ruang kerja Tampiloka", en: "Tampiloka workspace" },
      body: {
        id: "Judul ini menandakan Anda berada di Portal resmi outlet Anda, bukan halaman demo.",
        en: "This heading confirms you're on your outlet's official Portal, not the demo page.",
      },
      box: { x: 29, y: 29, w: 31, h: 9 },
      pin: { x: 24, y: 25 },
    },
    {
      n: 2,
      tone: "blue",
      title: { id: "Kartu masuk", en: "Sign-in card" },
      body: {
        id: "Satu kartu masuk untuk semua cabang. Masuk aman lewat Akun Tampiloka tanpa perlu membuat kata sandi baru.",
        en: "One sign-in card for every branch. Sign in securely with your Tampiloka Account without creating a new password.",
      },
      box: { x: 30, y: 46, w: 40, h: 26 },
      pin: { x: 75, y: 58 },
    },
    {
      n: 3,
      tone: "amber",
      title: { id: "Tombol Masuk", en: "Sign-in button" },
      body: {
        id: "Ketuk Masuk. Jika email belum terdaftar, minta undangan ke pemilik dan jangan daftar mandiri.",
        en: "Tap Sign in. If your email isn't registered yet, ask the owner for an invite instead of self-registering.",
      },
      box: { x: 30, y: 75, w: 40, h: 10 },
      pin: { x: 24, y: 80 },
      detail: pick(locale, {
        id: "Masuk aman lewat Akun Tampiloka",
        en: "Secure sign-in via Tampiloka Account",
      }),
    },
  ];
}

export function InstallChannels({ locale }: { locale: DocsLocale }) {
  const t = (v: L) => pick(locale, v);
  const channels = [
    {
      icon: Globe,
      accent: "bg-blue-100 text-blue-700",
      title: t({ id: "Web (Browser)", en: "Web (Browser)" }),
      lines: [
        t({ id: "Buka app.tampiloka.site dari browser kasir", en: "Open app.tampiloka.site from the cashier browser" }),
        t({ id: "Masuk aman dengan email atau akun Google", en: "Sign in securely with email or a Google account" }),
        t({
          id: "Selalu otomatis memakai versi terbaru tanpa perlu pasang aplikasi",
          en: "Always uses the latest version automatically with no app install needed",
        }),
      ],
    },
    {
      icon: Smartphone,
      accent: "bg-emerald-100 text-emerald-700",
      title: t({ id: "Android", en: "Android" }),
      lines: [
        t({ id: "Aplikasi kasir khusus HP & tablet Android", en: "Dedicated cashier app for Android phones & tablets" }),
        t({ id: "Notifikasi suara & layar saat pesanan baru masuk", en: "Sound & screen alerts when new orders arrive" }),
        t({ id: "Kunci sidik jari atau wajah untuk buka aplikasi cepat", en: "Fingerprint or face unlock to open the app quickly" }),
      ],
    },
    {
      icon: MonitorDown,
      accent: "bg-slate-200 text-slate-800",
      title: t({ id: "Windows", en: "Windows" }),
      lines: [
        t({ id: "Aplikasi desktop khusus komputer kasir", en: "Dedicated desktop app for cashier computers" }),
        t({ id: "Pembaruan aplikasi mudah langsung dari dalam aplikasi", en: "Easy app updates right from inside the app" }),
        t({ id: "Antrean pesanan diperbarui otomatis secara berkala", en: "Order queue updates automatically on a regular schedule" }),
      ],
    },
  ];
  return (
    <div className="space-y-4">
      <div className="mx-auto max-w-[640px]">
        <AnnotatedScreenshot
          locale={locale}
          url="app.tampiloka.site"
          envLabel={t({ id: "Portal Resmi", en: "Official Portal" })}
          envTone="production"
          liveKey="portal-signin"
          annotations={getPortalAnnotations(locale)}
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
          id: "Ketiga jalur membuka Portal yang sama, jadi data outlet tetap terpusat di satu tempat.",
          en: "All three options open the same Portal, so outlet data stays in one place.",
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
      n: 1,
      title: t("Unggah foto di Portal", "Upload photo in Portal"),
      fill: "#ffffff",
      stroke: "#22c55e",
      lines: [
        t("Pemilik atau Manajer pilih foto", "Owner or Manager picks a photo"),
        t("Format JPG, PNG, WebP · maks. 5 MB", "JPG, PNG, WebP · max 5 MB"),
      ],
    },
    {
      n: 2,
      title: t("Disimpan aman untuk cabang Anda", "Saved safely for your branch"),
      fill: "#eff6ff",
      stroke: "#3b82f6",
      lines: [
        t("Tersimpan rapi khusus cabang ini", "Stored neatly for this branch only"),
        t("Tidak tercampur dengan cabang lain", "Never mixed with other branches"),
      ],
    },
    {
      n: 3,
      title: t("Langsung tampil ke pelanggan", "Shown right away to customers"),
      fill: "#f0fdf4",
      stroke: "#15803d",
      lines: [
        t("Otomatis muncul di halaman menu", "Appears on the customer menu"),
        t("dan terlihat juga di layar kasir", "and on the cashier screen too"),
      ],
    },
  ] as const;
  const stepWidth = 280;
  const gap = 42;
  const startX = 22;
  return (
    <div className="space-y-4">
      <SvgDiagram
        viewBox="0 0 968 308"
        label={t(
          "Cara foto menu tampil ke pelanggan dalam 3 langkah: pemilik atau manajer mengunggah foto di Portal, foto disimpan aman khusus untuk cabang Anda, lalu langsung tampil di halaman menu pelanggan dan layar kasir.",
          "How menu photos reach customers in 3 steps: an owner or manager uploads a photo in the Portal, the photo is saved safely for your branch only, then it appears right away on the customer menu and cashier screen.",
        )}
      >
        <MarkerDefs idPrefix="media" />
        {steps.map((step, i) => {
          const x = startX + i * (stepWidth + gap);
          return (
            <g key={step.title}>
              <SvgNode
                x={x} y={62} w={stepWidth} h={124}
                title={step.title}
                lines={[...step.lines]}
                fill={step.fill} stroke={step.stroke}
                titleSize={14.5}
                lineSize={12}
              />
              <circle cx={x + stepWidth / 2} cy={62} r={16} fill={step.stroke} stroke="#ffffff" strokeWidth={3} />
              <text x={x + stepWidth / 2} y={67} textAnchor="middle" fill="#ffffff" fontSize={14} fontWeight={800}>
                {step.n}
              </text>
              {i < steps.length - 1 ? (
                <SvgArrow idPrefix="media" d={`M ${x + stepWidth + 5} 124 L ${x + stepWidth + gap - 5} 124`} color="green" width={2.8} />
              ) : null}
            </g>
          );
        })}
        <rect x={114} y={222} width={740} height={64} rx={12} fill="#0f172a" />
        <text x={484} y={248} textAnchor="middle" fill="#ffffff" fontSize={13.5} fontWeight={700}>
          {t(
            "Cukup unggah sekali — foto langsung diperbarui di menu pelanggan dan layar kasir.",
            "Upload once — the photo updates right away on the customer menu and cashier screen.",
          )}
        </text>
        <text x={484} y={270} textAnchor="middle" fill="#94a3b8" fontSize={12} fontWeight={600}>
          {t(
            "Hanya Pemilik, Admin, atau Manajer cabang yang bisa menambah atau mengganti foto menu.",
            "Only the branch Owner, Admin, or Manager can add or change menu photos.",
          )}
        </text>
        <SvgLabel x={484} y={26} text={t("CARA FOTO MENU TAMPIL KE PELANGGAN", "HOW MENU PHOTOS REACH CUSTOMERS")} size={11} weight={800} fill="#15803d" letterSpacing={1.4} />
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
