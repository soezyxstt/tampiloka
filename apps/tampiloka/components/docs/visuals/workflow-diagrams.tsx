"use client";

/**
 * Interactive workflow visuals: the cashier/kitchen state machine (with a
 * toggleable annotated demo-kitchen screen), the role-picker cards, the
 * filterable role & command permission matrix, and the symptom-driven
 * troubleshooting decision tree.
 */

import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BellOff,
  BellRing,
  Building2,
  Check,
  ChefHat,
  Crown,
  KeyRound,
  Lock,
  LogIn,
  MonitorSmartphone,
  Search,
  SearchCheck,
  ShieldCheck,
  Store,
  TriangleAlert,
  Wallet,
  Wrench,
  X,
} from "lucide-react";
import type { DocsLocale } from "@/lib/docs/types";
import { pick, type L } from "./shared";
import { MarkerDefs, SvgArrow, SvgDiagram, SvgLabel, SvgNode } from "./shared";
import {
  AnnotatedScreenshot,
  DemoPosKitchenMock,
  type ScreenshotAnnotation,
} from "./annotated-screenshot";

const tOf =
  (locale: DocsLocale) =>
  (id: string, en: string): string =>
    pick(locale, { id, en });

/* ── cashier-kitchen-state-machine ─────────────────────────────────────── */

function getKitchenAnnotations(locale: DocsLocale): ScreenshotAnnotation[] {
  const t = tOf(locale);
  return [
    {
      n: 1,
      tone: "amber",
      title: { id: "Kolom Pesanan Baru", en: "New Orders Column" },
      body: {
        id: "Pesanan masuk muncul di sini. Kasir atau dapur menekan Terima pesanan untuk memasukkannya ke antrean kerja.",
        en: "Incoming orders land here. Cashier or kitchen taps Accept order to move them into the work queue.",
      },
      box: { x: 3, y: 20, w: 30, h: 62 },
      pin: { x: 7, y: 14 },
      detail: t("Terima pesanan", "Accept order"),
    },
    {
      n: 2,
      tone: "blue",
      title: { id: "Kolom Disiapkan", en: "Preparing Column" },
      body: {
        id: "Tombol Siapkan memulai pengerjaan. Status pesanan berubah lewat tombol ini dan tidak berpindah otomatis.",
        en: "Prepare starts the work. Order status changes only through this button and never skips ahead.",
      },
      box: { x: 35, y: 20, w: 30, h: 62 },
      pin: { x: 50, y: 13 },
      detail: t("Siapkan → Siap Saji", "Prepare → Ready"),
    },
    {
      n: 3,
      tone: "emerald",
      title: { id: "Kolom Siap Saji", en: "Ready Column" },
      body: {
        id: "Siap Saji menandai makanan sudah jadi. Tombol Diambil / Diantar menutup pesanan saat diserahkan ke pelanggan.",
        en: "Ready marks the food as done. Picked up / Delivered closes the order on handover to the customer.",
      },
      box: { x: 68, y: 20, w: 29, h: 62 },
      pin: { x: 93, y: 14 },
      detail: t("Diambil · Diantar", "Picked up · Delivered"),
    },
  ];
}

export function CashierKitchenStateMachine({ locale }: { locale: DocsLocale }) {
  const t = tOf(locale);
  const [showScreen, setShowScreen] = useState(false);

  if (showScreen) {
    return (
      <div className="space-y-3">
        <AnnotatedScreenshot
          locale={locale}
          url="cafe.tampiloka.site"
          envLabel={t("Demo / Starter", "Demo / Starter")}
          envTone="demo"
          liveKey="demo-pos-kitchen"
          liveAlt={t(
            "Layar dapur demo dengan kolom status pesanan",
            "Demo kitchen screen with order status columns",
          )}
          annotations={getKitchenAnnotations(locale)}
          ariaLabel={t(
            "Layar dapur demo dengan kolom Pesanan baru, Disiapkan, dan Siap saji",
            "Demo kitchen screen with New orders, Preparing, and Ready columns",
          )}
        >
          <DemoPosKitchenMock locale={locale} />
        </AnnotatedScreenshot>
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setShowScreen(false)}
            className="rounded-full bg-[#0f172a] px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-slate-800"
          >
            {t("Kembali ke diagram status", "Back to status diagram")}
          </button>
        </div>
      </div>
    );
  }

  const states = [
    {
      id: "new",
      title: t("Pesanan baru", "New order"),
      lines: [t("Baru masuk", "Just arrived")],
      fill: "#fffbeb",
      stroke: "#f59e0b",
      button: t("Terima pesanan", "Accept order"),
    },
    {
      id: "payment",
      title: t("Menunggu bayar", "Awaiting payment"),
      lines: [t("Bayar di awal", "Pay upfront")],
      fill: "#eff6ff",
      stroke: "#3b82f6",
      button: t("Konfirmasi bayar", "Confirm payment"),
    },
    {
      id: "queue",
      title: t("Antrean dapur", "Kitchen queue"),
      lines: [t("Siap dikerjakan", "Ready to cook")],
      fill: "#ffffff",
      stroke: "#94a3b8",
      button: t("Masuk antrean", "Enter queue"),
    },
    {
      id: "preparing",
      title: t("Disiapkan", "Preparing"),
      lines: [t("Sedang dibuat", "Being made")],
      fill: "#eff6ff",
      stroke: "#2563eb",
      button: t("Siapkan", "Prepare"),
    },
    {
      id: "ready",
      title: t("Siap saji", "Ready to serve"),
      lines: [t("Sudah jadi", "Ready to go")],
      fill: "#f0fdf4",
      stroke: "#22c55e",
      button: t("Siap Saji", "Mark ready"),
    },
    {
      id: "done",
      title: t("Selesai", "Completed"),
      lines: [t("Diambil / Diantar", "Picked up /"), t("ke pelanggan", "Delivered")],
      fill: "#f0fdf4",
      stroke: "#15803d",
      button: t("Serahkan", "Hand over"),
    },
  ] as const;

  return (
    <div className="space-y-3">
      <SvgDiagram
        viewBox="0 0 960 446"
        label={t(
          "Diagram status pesanan: Pesanan baru ke Menunggu bayar khusus bayar di awal, lalu Antrean dapur, Disiapkan, Siap saji, hingga Selesai; Dibatalkan bercabang dari Antrean dapur dan Disiapkan.",
          "Order status diagram: New order to Awaiting payment for pay-upfront only, then Kitchen queue, Preparing, Ready to serve, to Completed; Cancelled branches from Kitchen queue and Preparing.",
        )}
      >
        <MarkerDefs idPrefix="sm" />
        {states.map((s, i) => {
          const x = 20 + i * 156;
          const w = 140;
          const isDone = s.id === "done";
          return (
            <g key={s.id}>
              <SvgNode
                x={x} y={60} w={w} h={98}
                title={s.title}
                lines={[...s.lines]}
                fill={s.fill} stroke={s.stroke}
                titleSize={s.id === "payment" ? 13 : 14}
                lineSize={11}
              />
              {/* Portal button pill */}
              <rect x={x} y={172} width={w} height={30} rx={15} fill={isDone ? "#15803d" : "#0f172a"} />
              <text x={x + w / 2} y={191} textAnchor="middle" fill="#ffffff" fontSize={10.5} fontWeight={700}>
                {s.button}
              </text>
              {i < states.length - 1 ? (
                <>
                  <SvgArrow idPrefix="sm" d={`M ${x + w + 2} 109 L ${x + w + 14} 109`} color="green" width={2.6} />
                  <SvgArrow idPrefix="sm" d={`M ${x + w + 2} 187 L ${x + w + 14} 187`} color="slate" width={1.8} />
                </>
              ) : null}
            </g>
          );
        })}

        {/* Pay-later bypass arc New order -> Kitchen queue */}
        <SvgArrow idPrefix="sm" d="M 90 60 Q 90 32 158 32 L 334 32 Q 402 34 402 56" color="blue" dashed width={2} />
        <SvgLabel x={246} y={24} text={t("Bayar di akhir: langsung ke Antrean dapur", "Pay later: straight to Kitchen queue")} size={11.5} weight={700} fill="#2563eb" />

        {/* Cancelled branch */}
        <SvgArrow idPrefix="sm" d="M 402 202 Q 402 264 432 278" color="red" dashed width={2.2} />
        <SvgArrow idPrefix="sm" d="M 558 202 Q 558 264 544 278" color="red" dashed width={2.2} />
        <SvgNode
          x={360} y={282} w={240} h={76}
          title={t("Dibatalkan", "Cancelled")}
          lines={[t("Batalkan pesanan", "Cancel order"), t("Pemilik · Admin · Manajer", "Owner · Admin · Manager")]}
          fill="#fef2f2" stroke="#ef4444" titleSize={15} lineSize={11} dashed
        />
        <SvgLabel x={370} y={254} text={t("batalkan", "cancel")} size={11} weight={700} fill="#b91c1c" />
        <SvgLabel x={604} y={254} text={t("batalkan", "cancel")} size={11} weight={700} fill="#b91c1c" />

        <rect x={60} y={388} width={840} height={40} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.5} />
        <text x={480} y={413} textAnchor="middle" fill="#334155" fontSize={12.5} fontWeight={600}>
          {t(
            "Setiap perpindahan status memakai tombol di Portal, tanpa perubahan otomatis.",
            "Each status change uses its Portal button; statuses never change automatically.",
          )}
        </text>
      </SvgDiagram>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setShowScreen(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#15803d] px-4 py-2 text-xs font-extrabold text-white transition-colors hover:bg-[#166534]"
        >
          <ChefHat aria-hidden="true" className="h-4 w-4" />
          {t("Lihat layar Dapur demo dengan panah", "View the demo Kitchen screen with arrows")}
        </button>
        <span className="text-[11px] font-semibold text-slate-500">
          {t(
            "Tangkapan layar demo ditandai label Demo. Jika belum tersedia, tampil ilustrasi layar yang sama.",
            "Demo screenshots carry a Demo badge. When unavailable, an illustrated screen is shown instead.",
          )}
        </span>
      </div>
    </div>
  );
}

/* ── role-picker-cards ─────────────────────────────────────────────────── */

export function RolePickerCards({ locale }: { locale: DocsLocale }) {
  const t = tOf(locale);
  const cards: Array<{
    key: string;
    icon: typeof Crown;
    accent: string;
    title: string;
    body: string;
    href: string;
    lock?: boolean;
  }> = [
    {
      key: "owner",
      icon: Crown,
      accent: "bg-emerald-100 text-emerald-700",
      title: t("Pemilik Usaha", "Owner"),
      body: t(
        "Aktifkan akun lewat undangan, kendalikan outlet, dan baca laporan shift.",
        "Activate your account from an invite, control the outlet, and read shift reports.",
      ),
      href: "/docs/owner-manager/account-activation",
    },
    {
      key: "admin-manager",
      icon: ShieldCheck,
      accent: "bg-blue-100 text-blue-700",
      title: t("Admin & Manajer", "Admins & Managers"),
      body: t(
        "Kelola tim, menu, dan kebijakan outlet bersama pemilik, tanpa akses penuh pemilik.",
        "Manage team, menu, and outlet policies with the owner, without full owner access.",
      ),
      href: "/docs/owner-manager/team-roles",
    },
    {
      key: "cashier",
      icon: Store,
      accent: "bg-amber-100 text-amber-700",
      title: t("Kasir", "Cashier"),
      body: t(
        "Pasang aplikasi, buka shift dengan modal awal, buat dan lunasi pesanan.",
        "Install the app, open a shift with the float, create and settle orders.",
      ),
      href: "/docs/cashier-kitchen/install-and-sign-in",
    },
    {
      key: "kitchen",
      icon: ChefHat,
      accent: "bg-rose-100 text-rose-700",
      title: t("Dapur & Bar", "Kitchen & Bar"),
      body: t(
        "Ikuti antrean pesanan baru → disiapkan → siap saji, lalu serahkan pesanan selesai.",
        "Follow the queue from new order → preparing → ready to serve, then hand over finished orders.",
      ),
      href: "/docs/cashier-kitchen/kitchen-workflow",
    },
    {
      key: "internal",
      icon: Building2,
      accent: "bg-slate-200 text-slate-700",
      title: t("Tim Internal Tampiloka", "Tampiloka Internal Team"),
      body: t(
        "Panduan khusus tim operasional internal Tampiloka untuk pengaturan cabang dan dukungan teknis.",
        "Internal guide for the Tampiloka operations team covering branch setup and technical support.",
      ),
      href: "/docs/internal/architecture-and-domains",
      lock: true,
    },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <a
            key={card.key}
            href={card.href}
            className={`group rounded-2xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22c55e] hover:shadow-[0_14px_30px_rgba(21,128,61,0.16)] ${
              card.lock ? "sm:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <span className="flex items-center gap-2.5">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.accent}`}>
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 text-sm font-extrabold text-[#0f172a]">
                  {card.title}
                  {card.lock ? (
                    <Lock aria-hidden="true" className="h-3.5 w-3.5 text-red-600" />
                  ) : null}
                </span>
              </span>
            </span>
            <span className="mt-2.5 block text-[12px] leading-snug text-slate-600">
              {card.body}
            </span>
            <span className="mt-3 inline-block text-[12px] font-extrabold text-[#15803d] group-hover:underline">
              {t("Buka panduan", "Open guide")}
            </span>
          </a>
        );
      })}
    </div>
  );
}

/* ── interactive-role-matrix ───────────────────────────────────────────── */

type RoleKey = "owner" | "admin" | "manager" | "cashier" | "kitchen" | "staff" | "viewer";
type MatrixCategory = "orders" | "kitchen" | "cashier" | "menu" | "settings";

const ROLE_KEYS: RoleKey[] = [
  "owner", "admin", "manager", "cashier", "kitchen", "staff", "viewer",
];

interface MatrixRow {
  category: Exclude<MatrixCategory, never>;
  label: L;
  allowed: RoleKey[];
}

const MATRIX_ROWS: MatrixRow[] = [
  {
    category: "cashier",
    label: { id: "Buat pesanan kasir", en: "Create a cashier order" },
    allowed: ["owner", "admin", "manager", "cashier"],
  },
  {
    category: "orders",
    label: { id: "Terima pesanan masuk", en: "Accept incoming orders" },
    allowed: ["owner", "admin", "manager", "cashier", "kitchen"],
  },
  {
    category: "orders",
    label: { id: "Tolak pesanan masuk", en: "Reject incoming orders" },
    allowed: ["owner", "admin", "manager", "cashier", "kitchen"],
  },
  {
    category: "orders",
    label: { id: "Batalkan item", en: "Cancel an item" },
    allowed: ["owner", "admin", "manager"],
  },
  {
    category: "kitchen",
    label: { id: "Mulai siapkan pesanan", en: "Start preparing orders" },
    allowed: ["owner", "admin", "manager", "kitchen"],
  },
  {
    category: "kitchen",
    label: { id: "Tandai pesanan siap saji", en: "Mark orders ready to serve" },
    allowed: ["owner", "admin", "manager", "kitchen"],
  },
  {
    category: "kitchen",
    label: { id: "Antar / serahkan pesanan", en: "Deliver / hand over orders" },
    allowed: ["owner", "admin", "manager", "cashier", "kitchen"],
  },
  {
    category: "cashier",
    label: { id: "Terima tunai & cetak tagihan", en: "Take cash & print bills" },
    allowed: ["owner", "admin", "manager", "cashier"],
  },
  {
    category: "cashier",
    label: { id: "Buka / tutup shift kasir", en: "Open / close cashier shift" },
    allowed: ["owner", "admin", "manager", "cashier"],
  },
  {
    category: "menu",
    label: { id: "Tandai habis / buka penjualan", en: "Mark sold out / resume sales" },
    allowed: ["owner", "admin", "manager"],
  },
  {
    category: "menu",
    label: { id: "Kelola meja & area", en: "Manage tables & areas" },
    allowed: ["owner", "admin", "manager"],
  },
  {
    category: "settings",
    label: { id: "Kontrol pesanan outlet & kebijakan", en: "Outlet ordering control & policies" },
    allowed: ["owner", "admin", "manager"],
  },
  {
    category: "settings",
    label: { id: "Undang tim & atur peran", en: "Invite team & assign roles" },
    allowed: ["owner", "admin"],
  },
  {
    category: "settings",
    label: { id: "Lihat laporan & rekap shift", en: "View shift reports & summaries" },
    allowed: ["owner", "admin", "manager", "cashier"],
  },
  {
    category: "orders",
    label: { id: "Lihat katalog & status pesanan", en: "View catalog & order statuses" },
    allowed: ["owner", "admin", "manager", "cashier", "kitchen", "staff", "viewer"],
  },
];

export function InteractiveRoleMatrix({ locale }: { locale: DocsLocale }) {
  const t = tOf(locale);
  const [category, setCategory] = useState<MatrixCategory | "all">("all");
  const [highlightRole, setHighlightRole] = useState<RoleKey | null>(null);

  const categories: Array<{ key: MatrixCategory | "all"; label: string }> = [
    { key: "all", label: t("Semua", "All") },
    { key: "orders", label: t("Pesanan", "Orders") },
    { key: "kitchen", label: t("Dapur", "Kitchen") },
    { key: "cashier", label: t("Kasir & Shift", "Cashier & Shift") },
    { key: "menu", label: t("Menu & Meja", "Menu & Tables") },
    { key: "settings", label: t("Pengaturan", "Settings") },
  ];
  const roleLabels: Record<RoleKey, string> = {
    owner: t("Pemilik", "Owner"),
    admin: "Admin",
    manager: t("Manajer", "Manager"),
    cashier: t("Kasir", "Cashier"),
    kitchen: t("Dapur", "Kitchen"),
    staff: t("Staf", "Staff"),
    viewer: t("Penampil", "Viewer"),
  };

  const visibleRows =
    category === "all"
      ? MATRIX_ROWS
      : MATRIX_ROWS.filter((row) => row.category === category);

  return (
    <div className="space-y-3">
      {/* Delegation hierarchy */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
        <p className="mb-2 text-[11px] font-bold tracking-wide text-slate-500 uppercase">
          {t("Hierarki delegasi", "Delegation hierarchy")}
        </p>
        <div className="flex flex-wrap items-center gap-1.5" aria-label={t("Urutan hierarki peran dari tertinggi ke terendah", "Role hierarchy from highest to lowest")}>
          {ROLE_KEYS.map((role, i) => (
            <span key={role} className="inline-flex items-center gap-1.5">
              {i > 0 ? (
                <span aria-hidden="true" className="font-extrabold text-slate-400">
                  {role === "kitchen" ? "=" : ">"}
                </span>
              ) : null}
              <button
                type="button"
                aria-pressed={highlightRole === role}
                onClick={() => setHighlightRole(highlightRole === role ? null : role)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  highlightRole === role
                    ? "bg-[#15803d] text-white"
                    : "bg-[#f0fdf4] text-[#15803d] hover:bg-[#dcfce7]"
                }`}
              >
                {roleLabels[role]}
              </button>
            </span>
          ))}
        </div>
        <p className="mt-2 text-[11px] leading-snug text-slate-500">
          {t(
            "“>” berarti peran di kiri mewarisi izin kanan untuk tugas di bawah. Kasir = Dapur: setara untuk banyak tugas operasional harian. Ketuk peran untuk menyorot kolomnya.",
            "“>” means the left role inherits the right role's permissions for the tasks below. Cashier = Kitchen: equal for many daily operational tasks. Tap a role to highlight its column.",
          )}
        </p>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("Filter kategori perintah", "Command category filter")}>
        {categories.map((c) => (
          <button
            key={c.key}
            type="button"
            aria-pressed={category === c.key}
            onClick={() => setCategory(c.key)}
            className={`rounded-full px-3 py-1.5 text-xs font-extrabold transition-colors ${
              category === c.key
                ? "bg-[#0f172a] text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            {c.label}
          </button>
        ))}
        <span className="ml-auto inline-flex items-center gap-3 text-[11px] font-semibold text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#15803d]" />
            {t("boleh", "allowed")}
          </span>
          <span className="inline-flex items-center gap-1">
            <X aria-hidden="true" className="h-3.5 w-3.5 text-slate-300" />
            {t("tidak", "not allowed")}
          </span>
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[580px] border-collapse text-left">
          <caption className="sr-only">
            {t("Matriks peran dan perintah Tampiloka", "Tampiloka role and command matrix")}
          </caption>
          <thead>
            <tr className="border-b border-slate-200 bg-[#f8fafc]">
              <th scope="col" className="px-3 py-2.5 text-[11px] font-extrabold tracking-wide text-slate-500 uppercase">
                {t("Aktivitas", "Action")}
              </th>
              {ROLE_KEYS.map((role) => (
                <th key={role} scope="col" className="px-1 py-2.5 text-center">
                  <button
                    type="button"
                    aria-pressed={highlightRole === role}
                    onClick={() => setHighlightRole(highlightRole === role ? null : role)}
                    className={`rounded-md px-2 py-1 transition-colors ${
                      highlightRole === role
                        ? "bg-[#15803d] text-white"
                        : "text-[#0f172a] hover:bg-[#dcfce7]"
                    }`}
                  >
                    <span className="block text-[11px] font-extrabold">{roleLabels[role]}</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr key={row.label.id} className="border-b border-slate-100 last:border-b-0 hover:bg-[#f8fafc]">
                <th scope="row" className="px-3 py-2 text-xs font-bold text-[#0f172a]">
                  {pick(locale, row.label)}
                </th>
                {ROLE_KEYS.map((role) => {
                  const allowed = row.allowed.includes(role);
                  const highlighted = highlightRole === role;
                  return (
                    <td
                      key={role}
                      className={`px-1 py-2 text-center ${highlighted ? "bg-[#f0fdf4]" : ""}`}
                    >
                      {allowed ? (
                        <Check
                          aria-label={t("boleh", "allowed")}
                          className={`mx-auto h-4 w-4 ${highlighted ? "text-[#15803d]" : "text-[#22c55e]"}`}
                        />
                      ) : (
                        <span aria-label={t("tidak boleh", "not allowed")} className="text-slate-300">
                          -
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] leading-snug text-slate-500">
        {t(
          "Hak akses di atas berlaku otomatis di setiap outlet agar pembagian tugas tim tetap rapi dan aman. Jika tombol tidak tampil untuk peran Anda, hubungi pemilik atau admin — jangan meminjam akun lain.",
          "These permissions apply automatically at every outlet to keep team responsibilities clear and safe. If a button isn't shown for your role, ask an owner or admin instead of borrowing an account.",
        )}
      </p>
    </div>
  );
}

/* ── troubleshooting-decision-tree ─────────────────────────────────────── */

type SymptomKey = "cash-rejected" | "orders-stop" | "notif-silent" | "locked-session";

export function TroubleshootingDecisionTree({ locale }: { locale: DocsLocale }) {
  const t = tOf(locale);
  const [active, setActive] = useState<SymptomKey>("cash-rejected");

  const symptoms: Array<{
    key: SymptomKey;
    icon: typeof Wallet;
    label: string;
    causeTitle: string;
    cause: string;
    checkTitle: string;
    check: string;
    fixTitle: string;
    fix: string;
  }> = [
    {
      key: "cash-rejected",
      icon: Wallet,
      label: t("Pembayaran tunai ditolak", "Cash payment rejected"),
      causeTitle: t("Penyebab umum", "Likely cause"),
      cause: t(
        "Shift kasir belum dibuka atau tagihan belum final, jadi sistem menolak pembayaran tunai.",
        "The cashier shift isn't open yet or the bill isn't finalized, so the system rejects cash payment.",
      ),
      checkTitle: t("Periksa", "Check"),
      check: t(
        "Tab Kasir: adakah banner “Shift Terbuka”? Lalu pastikan tagihan sudah berstatus siap dibayar.",
        "Cashier tab: is there a “Shift Open” banner? Then confirm the bill is ready to be paid.",
      ),
      fixTitle: t("Atasi", "Fix"),
      fix: t(
        "Buka shift dengan modal kas awal, finalkan tagihan, lalu coba lagi Terima Tunai & Cetak Struk.",
        "Open the shift with the starting float, finalize the bill, then retry Take Cash & Print Receipt.",
      ),
    },
    {
      key: "orders-stop",
      icon: MonitorSmartphone,
      label: t("Order pelanggan masuk berhenti", "Customer orders stopped arriving"),
      causeTitle: t("Penyebab umum", "Likely cause"),
      cause: t(
        "Pesanan outlet sedang ditutup pemilik (badge “Pesanan: Tutup”), atau item yang dipesan sedang berstatus habis.",
        "Outlet ordering is closed by the owner (“Ordering: Closed” badge), or the ordered items are marked sold out.",
      ),
      checkTitle: t("Periksa", "Check"),
      check: t(
        "Lihat badge status di header POS dan panel Kontrol Pesanan Outlet, lalu pastikan status pesanan tidak sedang “Tutup”.",
        "Check the status badge in the POS header and Outlet Order Controls to confirm ordering isn't “Closed”.",
      ),
      fixTitle: t("Atasi", "Fix"),
      fix: t(
        "Pemilik/admin menekan Buka Pesanan. Untuk item habis, pulihkan lewat Tandai habis/Buka penjualan di tab Menu.",
        "An owner/admin presses Open Ordering. For sold-out items, restore them via Mark sold out/Resume sales in the Menu tab.",
      ),
    },
    {
      key: "notif-silent",
      icon: BellOff,
      label: t("Notifikasi tidak berbunyi", "Notifications are silent"),
      causeTitle: t("Penyebab umum", "Likely cause"),
      cause: t(
        "Izin notifikasi browser atau aplikasi Android belum diberikan, perangkat mode senyap, atau aplikasi belum diperbarui.",
        "Browser or Android app notification permission hasn't been granted, the device is muted, or the app is out of date.",
      ),
      checkTitle: t("Periksa", "Check"),
      check: t(
        "Uji satu pesanan contoh: apakah notifikasi pesanan masuk muncul di layar? Periksa juga volume, mode Jangan Ganggu, dan versi aplikasi.",
        "Test with one sample order: does a new-order notification appear on screen? Also check volume, Do Not Disturb, and app version.",
      ),
      fixTitle: t("Atasi", "Fix"),
      fix: t(
        "Izinkan notifikasi untuk Tampiloka, matikan mode senyap, lalu perbarui aplikasi Android atau komputer kasir ke versi terbaru.",
        "Allow notifications for Tampiloka, turn off silent mode, then update the Android or cashier desktop app to the latest version.",
      ),
    },
    {
      key: "locked-session",
      icon: LogIn,
      label: t("Sesi terkunci / gagal masuk", "Locked out / can't sign in"),
      causeTitle: t("Penyebab umum", "Likely cause"),
      cause: t(
        "Sesi berakhir, salah ruang kerja/outlet, atau email belum diundang oleh pemilik outlet.",
        "The session expired, you're in the wrong workspace/outlet, or your email hasn't been invited by the outlet owner yet.",
      ),
      checkTitle: t("Periksa", "Check"),
      check: t(
        "Buka app.tampiloka.site lewat tombol Masuk (bukan bookmark lama), cek koneksi, dan pastikan outlet-nya benar.",
        "Open app.tampiloka.site through the Sign in button (not an old bookmark), check the connection, and confirm the outlet is right.",
      ),
      fixTitle: t("Atasi", "Fix"),
      fix: t(
        "Keluar lalu masuk ulang. Belum bisa? Minta pemilik mengirim ulang undangan ke email staf Anda.",
        "Sign out and back in. Still stuck? Ask the owner to resend the invite to your staff email.",
      ),
    },
  ];

  const current = symptoms.find((s) => s.key === active) ?? symptoms[0];
  const steps = [
    { icon: TriangleAlert, title: current.causeTitle, body: current.cause, tone: "border-red-200 bg-red-50 text-red-700" },
    { icon: SearchCheck, title: current.checkTitle, body: current.check, tone: "border-amber-200 bg-amber-50 text-amber-700" },
    { icon: Wrench, title: current.fixTitle, body: current.fix, tone: "border-emerald-200 bg-emerald-50 text-[#15803d]" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("Pilih gejala masalah", "Pick a symptom")}>
        {symptoms.map((s) => {
          const Icon = s.icon;
          const isActive = active === s.key;
          return (
            <button
              key={s.key}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(s.key)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold transition-colors ${
                isActive
                  ? "bg-[#0f172a] text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              <Icon aria-hidden="true" className="h-3.5 w-3.5" />
              {s.label}
            </button>
          );
        })}
      </div>

      <ol className="grid gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch" aria-live="polite">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <span key={step.title} className="contents">
              {i > 0 ? (
                <span aria-hidden="true" className="hidden items-center justify-center text-slate-300 md:flex">
                  <ArrowRight className="h-5 w-5" />
                </span>
              ) : null}
              <li className={`rounded-2xl border p-3.5 ${step.tone} bg-white`}>
                <span className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white shadow-sm">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-extrabold tracking-wide uppercase">
                    {i + 1}. {step.title}
                  </span>
                </span>
                <span className="mt-2 block text-[12px] leading-snug font-medium text-slate-700">
                  {step.body}
                </span>
                {i === 0 ? (
                  <span className="mt-2 flex md:hidden" aria-hidden="true">
                    <ArrowDown className="h-4 w-4 text-slate-300" />
                  </span>
                ) : null}
              </li>
            </span>
          );
        })}
      </ol>

      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-slate-500">
        <span className="inline-flex items-center gap-1">
          <BellRing aria-hidden="true" className="h-3.5 w-3.5 text-[#15803d]" />
          {t("Pesanan baru selalu muncul juga di tab Pesanan meski notifikasi senyap.", "New orders always appear in the Orders tab even when notifications are silent.")}
        </span>
        <span className="inline-flex items-center gap-1">
          <Search aria-hidden="true" className="h-3.5 w-3.5 text-[#15803d]" />
          {t("Masih gagal? Screenshot gejala + jam kejadian, kirim ke pemilik.", "Still failing? Screenshot the symptom with the time and send it to the owner.")}
        </span>
        <span className="inline-flex items-center gap-1">
          <KeyRound aria-hidden="true" className="h-3.5 w-3.5 text-[#15803d]" />
          {t("Jangan pinjam akun orang lain untuk mencoba masuk.", "Never borrow someone else's account to get in.")}
        </span>
      </p>
    </div>
  );
}
