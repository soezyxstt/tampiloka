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

const KITCHEN_ANNOTATIONS: ScreenshotAnnotation[] = [
  {
    n: 1, tone: "amber",
    title: { id: "Kolom baru — REQUESTED", en: "New column — REQUESTED" },
    body: { id: "Pesanan masuk muncul di sini. Kasir/dapur menekan Terima pesanan untuk memasukkannya ke antrean kerja.", en: "Incoming orders land here. Cashier/kitchen taps Accept order to move them into the work queue." },
    box: { x: 3, y: 20, w: 30, h: 62 }, pin: { x: 7, y: 14 },
    detail: "Terima pesanan",
  },
  {
    n: 2, tone: "blue",
    title: { id: "Kolom disiapkan — PREPARING", en: "Preparing column — PREPARING" },
    body: { id: "Tombol Siapkan memulai pengerjaan. Item bergerak hanya lewat tombol ini — tidak ada lompat status diam-diam.", en: "Prepare starts the work. Items move only via this button — no silent status jumps." },
    box: { x: 35, y: 20, w: 30, h: 62 }, pin: { x: 50, y: 13 },
    detail: "Siapkan → Siap Saji",
  },
  {
    n: 3, tone: "emerald",
    title: { id: "Kolom siap — READY", en: "Ready column — READY" },
    body: { id: "Siap Saji menandai makanan jadi. Tombol Diambil/Diantar menutup item saat diserahkan ke pelanggan.", en: "Ready marks the food as done. Picked-up / Delivered closes the item on handover to the customer." },
    box: { x: 68, y: 20, w: 29, h: 62 }, pin: { x: 93, y: 14 },
    detail: "Diambil · Diantar",
  },
];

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
          annotations={KITCHEN_ANNOTATIONS}
          ariaLabel={t(
            "Layar dapur demo dengan kolom REQUESTED, PREPARING, dan READY",
            "Demo kitchen screen with REQUESTED, PREPARING, and READY columns",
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
            {t("← Kembali ke diagram status", "← Back to the status diagram")}
          </button>
        </div>
      </div>
    );
  }

  const states = [
    { code: "REQUESTED", label: t("Pesanan masuk", "Order in"), fill: "#fffbeb", stroke: "#f59e0b", button: t("Terima pesanan", "Accept order") },
    { code: "HELD_FOR_PAYMENT", label: t("Menunggu bayar", "Awaiting payment"), fill: "#eff6ff", stroke: "#3b82f6", button: "PREPAY" },
    { code: "QUEUED", label: t("Antre dapur", "Kitchen queue"), fill: "#ffffff", stroke: "#94a3b8", button: t("Masuk antrean", "Enter queue") },
    { code: "PREPARING", label: t("Sedang disiapkan", "Preparing"), fill: "#eff6ff", stroke: "#2563eb", button: t("Siapkan", "Prepare") },
    { code: "READY", label: t("Siap saji", "Ready to serve"), fill: "#f0fdf4", stroke: "#22c55e", button: t("Siap Saji", "Ready") },
    { code: "DONE", label: t("Diambil / Diantar", "Picked up / Delivered"), fill: "#f0fdf4", stroke: "#15803d", button: t("Diambil / Diantar", "Picked up / Delivered") },
  ] as const;

  return (
    <div className="space-y-3">
      <SvgDiagram
        viewBox="0 0 960 430"
        label={t(
          "Diagram status pesanan: REQUESTED ke HELD_FOR_PAYMENT khusus PREPAY, lalu QUEUED, PREPARING, READY, hingga DELIVERED atau PICKED_UP; CANCELLED bercabang dari QUEUED dan PREPARING.",
          "Order status diagram: REQUESTED to HELD_FOR_PAYMENT for PREPAY only, then QUEUED, PREPARING, READY, to DELIVERED or PICKED_UP; CANCELLED branches from QUEUED and PREPARING.",
        )}
        minWidth={680}
      >
        <MarkerDefs idPrefix="sm" />
        {states.map((s, i) => {
          const x = 12 + i * 156;
          const w = 140;
          const isDone = s.code === "DONE";
          return (
            <g key={s.code}>
              <SvgNode
                x={x} y={44} w={w} h={98}
                title={isDone ? t("Selesai", "Done") : s.code}
                lines={isDone ? ["DELIVERED", "PICKED_UP"] : [s.label]}
                fill={s.fill} stroke={s.stroke}
                titleSize={s.code === "HELD_FOR_PAYMENT" ? 11.5 : isDone ? 15 : 14}
                lineSize={11}
                monoTitle={!isDone}
                monoLines={isDone}
              />
              {/* Portal button pill */}
              <rect x={x + 8} y={156} width={w - 16} height={30} rx={15} fill={isDone ? "#15803d" : "#0f172a"} />
              <text x={x + w / 2} y={175} textAnchor="middle" fill="#ffffff" fontSize={11} fontWeight={700}>
                {s.button}
              </text>
              {i < states.length - 1 ? (
                <>
                  <SvgArrow idPrefix="sm" d={`M ${x + w + 2} 93 L ${x + w + 14} 93`} color="green" width={2.6} />
                  <SvgArrow idPrefix="sm" d={`M ${x + w + 2} 171 L ${x + w + 14} 171`} color="slate" width={1.8} />
                </>
              ) : null}
            </g>
          );
        })}

        {/* PAY_LATER bypass arc REQUESTED -> QUEUED */}
        <SvgArrow idPrefix="sm" d="M 82 44 Q 82 16 150 16 L 326 16 Q 394 18 394 40" color="blue" dashed width={2} />
        <SvgLabel x={238} y={11} text={t("PAY_LATER: langsung QUEUED", "PAY_LATER: straight to QUEUED")} size={11.5} weight={700} mono fill="#2563eb" />

        {/* Cancelled branch */}
        <SvgArrow idPrefix="sm" d="M 394 186 Q 394 248 424 262" color="red" dashed width={2.2} />
        <SvgArrow idPrefix="sm" d="M 550 186 Q 550 248 536 262" color="red" dashed width={2.2} />
        <SvgNode
          x={370} y={266} w={220} h={76}
          title="CANCELLED"
          lines={[t("Batalkan item", "Cancel item"), "owner · admin · manager"]}
          fill="#fef2f2" stroke="#ef4444" titleSize={15} lineSize={11} monoTitle dashed
        />
        <SvgLabel x={362} y={238} text={t("batalkan", "cancel")} size={11} weight={700} fill="#b91c1c" />
        <SvgLabel x={598} y={238} text={t("batalkan", "cancel")} size={11} weight={700} fill="#b91c1c" />

        <rect x={60} y={372} width={840} height={40} rx={10} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.5} />
        <text x={480} y={397} textAnchor="middle" fill="#334155" fontSize={12.5} fontWeight={600}>
          {t(
            "Setiap perpindahan memakai tombol Portal aslinya — status tidak pernah meloncat sendiri.",
            "Every transition uses its real Portal button — statuses never jump on their own.",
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
            "Screenshot demo ditandai jelas bila tersedia; selain itu tampil ilustrasi berwarna yang sama persis.",
            "A demo screenshot is clearly badged when available; otherwise the identical illustrated screen appears.",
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
    icon: typeof Crown;
    accent: string;
    title: string;
    role: string;
    body: string;
    href: string;
    lock?: boolean;
  }> = [
    {
      icon: Crown,
      accent: "bg-emerald-100 text-emerald-700",
      title: t("Pemilik / Owner", "Owner"),
      role: "owner",
      body: t(
        "Aktifkan akun lewat undangan, kendalikan outlet, dan baca laporan shift.",
        "Activate your account from an invite, control the outlet, and read shift reports.",
      ),
      href: "/docs/owner-manager/account-activation",
    },
    {
      icon: ShieldCheck,
      accent: "bg-blue-100 text-blue-700",
      title: t("Admin & Manajer", "Admins & Managers"),
      role: "admin · manager",
      body: t(
        "Kelola tim, menu, dan kebijakan outlet bersama pemilik — tanpa akses penuh owner.",
        "Manage team, menu, and outlet policies with the owner — without full owner access.",
      ),
      href: "/docs/owner-manager/team-roles",
    },
    {
      icon: Store,
      accent: "bg-amber-100 text-amber-700",
      title: t("Kasir", "Cashier"),
      role: "cashier",
      body: t(
        "Pasang aplikasi, buka shift dengan modal awal, buat dan lunasi pesanan.",
        "Install the app, open a shift with the float, create and settle orders.",
      ),
      href: "/docs/cashier-kitchen/install-and-sign-in",
    },
    {
      icon: ChefHat,
      accent: "bg-rose-100 text-rose-700",
      title: t("Dapur & Bar", "Kitchen & Bar"),
      role: "kitchen",
      body: t(
        "Ikuti antrean REQUESTED → PREPARING → READY, lalu serahkan pesanan selesai.",
        "Work the REQUESTED → PREPARING → READY queue, then hand over finished orders.",
      ),
      href: "/docs/cashier-kitchen/kitchen-workflow",
    },
    {
      icon: Building2,
      accent: "bg-slate-200 text-slate-700",
      title: t("Tim Internal Tampiloka", "Tampiloka Internal Team"),
      role: "internal",
      body: t(
        "Operator & engineer: arsitektur, onboarding klien, secret, dan runbook insiden.",
        "Operators & engineers: architecture, client onboarding, secrets, and incident runbooks.",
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
            key={card.role}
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
                <span className="block font-mono text-[10px] font-semibold text-slate-400">
                  {card.role}
                </span>
              </span>
            </span>
            <span className="mt-2.5 block text-[12px] leading-snug text-slate-600">
              {card.body}
            </span>
            <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-extrabold text-[#15803d] group-hover:underline">
              {t("Buka panduan", "Open the guide")}
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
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
    label: { id: "Siapkan item (PREPARING)", en: "Prepare items (PREPARING)" },
    allowed: ["owner", "admin", "manager", "kitchen"],
  },
  {
    category: "kitchen",
    label: { id: "Tandai siap saji (READY)", en: "Mark ready (READY)" },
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
                className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-bold transition-colors ${
                  highlightRole === role
                    ? "bg-[#15803d] text-white"
                    : "bg-[#f0fdf4] text-[#15803d] hover:bg-[#dcfce7]"
                }`}
              >
                {role}
              </button>
            </span>
          ))}
        </div>
        <p className="mt-2 text-[11px] leading-snug text-slate-500">
          {t(
            "“>” berarti peran di kiri mewarisi izin kanan untuk perintah di bawah. Cashier = kitchen: setara untuk banyak perintah operasional. Ketuk peran untuk menyorot kolomnya.",
            "“>” means the left role inherits the right role's permissions for the commands below. Cashier = kitchen: equal for many operational commands. Tap a role to highlight its column.",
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
        <table className="w-full min-w-[680px] border-collapse text-left">
          <caption className="sr-only">
            {t("Matriks peran dan perintah Tampiloka", "Tampiloka role and command matrix")}
          </caption>
          <thead>
            <tr className="border-b border-slate-200 bg-[#f8fafc]">
              <th scope="col" className="px-3 py-2.5 text-[11px] font-extrabold tracking-wide text-slate-500 uppercase">
                {t("Perintah", "Command")}
              </th>
              {ROLE_KEYS.map((role) => (
                <th key={role} scope="col" className="px-1 py-2.5 text-center">
                  <button
                    type="button"
                    aria-pressed={highlightRole === role}
                    onClick={() => setHighlightRole(highlightRole === role ? null : role)}
                    className={`rounded-md px-1.5 py-0.5 transition-colors ${
                      highlightRole === role
                        ? "bg-[#15803d] text-white"
                        : "text-[#0f172a] hover:bg-[#dcfce7]"
                    }`}
                  >
                    <span className="block text-[11px] font-extrabold">{roleLabels[role]}</span>
                    <span className={`block font-mono text-[9px] ${highlightRole === role ? "text-emerald-100" : "text-slate-400"}`}>
                      {role}
                    </span>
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
                          —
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
          "Matriks ini mengikuti command-rbac.ts: bila tombol tidak muncul untuk peran Anda, izinnya memang tidak ada — minta pemilik/admin, bukan meminjam akun.",
          "This matrix follows command-rbac.ts: if a button doesn't appear for your role, the permission genuinely isn't there — ask an owner/admin instead of borrowing an account.",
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
        "Shift kasir belum terbuka, atau tagihan belum final — sistem menolak uang tunai sebelum kedua hal itu siap.",
        "The cashier shift isn't open yet, or the bill isn't finalized — the system refuses cash until both are ready.",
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
        "Lihat badge status di header POS dan panel Kontrol Pesanan Outlet — apakah pesanan sedang “Tutup”?",
        "Look at the status badge in the POS header and the Outlet Order Controls panel — is ordering “Closed”?",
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
        "Izin notifikasi browser/APK belum diberikan, perangkat mode senyap, atau aplikasi belum diperbarui.",
        "Browser/APK notification permission hasn't been granted, the device is muted, or the app is out of date.",
      ),
      checkTitle: t("Periksa", "Check"),
      check: t(
        "Uji satu pesanan contoh: adakah banner FCM? Periksa juga volume, mode Jangan Ganggu, dan versi aplikasi.",
        "Test with one sample order: does an FCM banner appear? Also check volume, Do Not Disturb, and app version.",
      ),
      fixTitle: t("Atasi", "Fix"),
      fix: t(
        "Izinkan notifikasi untuk Tampiloka, matikan mode senyap, lalu perbarui APK/desktop ke versi terakhir.",
        "Allow notifications for Tampiloka, turn off silent mode, then update the APK/desktop to the latest version.",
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
