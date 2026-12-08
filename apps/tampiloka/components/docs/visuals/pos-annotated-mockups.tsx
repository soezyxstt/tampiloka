"use client";

/**
 * High-fidelity annotated POS mockups. Each visual renders a realistic
 * Tampiloka Portal POS screen (browser chrome included) and overlays
 * curved-arrow callouts 1 to 4 via `<AnnotatedScreenshot />`. Where a live
 * demo capture exists it is used instead and badged as Demo / Starter.
 *
 * The HTML mocks' percentage callout coordinates were calibrated at a
 * 720px-wide browser mockup, so each export below wraps its
 * `<AnnotatedScreenshot />` in `max-w-[720px] mx-auto`. The docs content
 * and outer `figure.docs-visual` stay full-width; only this inner wrapper
 * is constrained, keeping callouts aligned with their target cards.
 */

import type { ReactNode } from "react";
import {
  Banknote,
  CalendarDays,
  Check,
  ChefHat,
  Clock3,
  Printer,
  QrCode,
  RefreshCw,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";
import type { DocsLocale } from "@/lib/docs/types";
import { pick } from "./shared";
import { AnnotatedScreenshot, type ScreenshotAnnotation } from "./annotated-screenshot";

/* ── Mock primitives (non-interactive spans; real controls live in the app) ── */

const chip =
  "inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-bold whitespace-nowrap sm:text-[10px]";

function MockFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full flex-col bg-[#f8fafc] text-slate-800">{children}</div>
  );
}

function MockHeader({
  title,
  right,
}: {
  title: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-3 py-2 sm:px-4">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#22c55e] text-[11px] font-extrabold text-white">
        T
      </span>
      <span className="min-w-0 truncate text-[11px] font-extrabold text-[#0f172a] sm:text-sm">
        {title}
      </span>
      <span className="ml-auto flex shrink-0 items-center gap-1.5">{right}</span>
    </div>
  );
}

function Tabs({
  tabs,
}: {
  tabs: Array<{ label: string; active?: boolean; badge?: string }>;
}) {
  return (
    <div className="flex items-center gap-1 overflow-hidden border-b border-slate-200 bg-white px-2 py-1.5 sm:gap-1.5 sm:px-3">
      {tabs.map((tab) => (
        <span
          key={tab.label}
          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[9px] font-bold whitespace-nowrap sm:text-[10px] ${
            tab.active
              ? "bg-[#0f172a] text-white"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {tab.label}
          {tab.badge ? (
            <span className="rounded-full bg-amber-400 px-1 text-[8px] font-extrabold text-amber-950">
              {tab.badge}
            </span>
          ) : null}
        </span>
      ))}
    </div>
  );
}

function FakeButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[9px] font-extrabold whitespace-nowrap sm:text-[10px] ${className}`}
    >
      {children}
    </span>
  );
}

function Field({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <span className="block text-[8px] font-bold tracking-wide text-slate-500 uppercase sm:text-[9px]">
        {label}
      </span>
      <span
        className={`mt-0.5 block truncate rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[10px] text-slate-700 sm:text-[11px] ${
          mono ? "font-mono" : "font-semibold"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

const prodEnv = { id: "Portal Tampiloka", en: "Tampiloka Portal" } as const;

/* ── pos-anatomy-owner ─────────────────────────────────────────────────── */

function OwnerMock({ locale }: { locale: DocsLocale }) {
  const t = (id: string, en: string) => pick(locale, { id, en });
  return (
    <MockFrame>
      <MockHeader
        title="Kopi Senja · Cafe POS"
        right={
          <span className={`${chip} bg-[#dcfce7] text-[#15803d]`}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
            {t("Pesanan: Buka", "Ordering: Open")}
          </span>
        }
      />
      <Tabs
        tabs={[
          { label: "Kasir" },
          { label: t("Pesanan", "Orders"), badge: "2" },
          { label: t("Menu", "Menu") },
          { label: t("Shift", "Shift") },
          { label: t("Rekap", "Summary") },
        ]}
      />
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-2 p-2.5 sm:gap-3 sm:p-4">
        <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-2.5 sm:p-3">
          <span className="text-[10px] font-extrabold text-[#0f172a] sm:text-xs">
            {t("Kontrol Pesanan Outlet", "Outlet Order Controls")}
          </span>
          <span className="mt-0.5 text-[9px] leading-snug text-slate-500 sm:text-[10px]">
            {t(
              "Status tampil di katalog pelanggan & POS.",
              "Status shows on the customer catalog & POS.",
            )}
          </span>
          <span className="mt-2 flex gap-1.5">
            <FakeButton className="flex-1 border border-red-300 bg-red-50 text-red-700">
              <X aria-hidden="true" className="h-3 w-3" />
              {t("Tutup Pesanan", "Close Ordering")}
            </FakeButton>
            <FakeButton className="flex-1 bg-[#22c55e] text-[#052e16]">
              <Check aria-hidden="true" className="h-3 w-3" />
              {t("Buka Pesanan", "Open Ordering")}
            </FakeButton>
          </span>
          <span className="mt-auto block rounded-lg bg-[#f8fafc] p-2">
            <span className="block text-[9px] font-bold text-slate-700 sm:text-[10px]">
              {t("Bayar di awal · Bayar di akhir", "Pay first · Pay later")}
            </span>
            <span className="block text-[8px] leading-snug text-slate-500 sm:text-[9px]">
              {t(
                "Jam buka hanya teks tampilan; tombol di atas yang mengatur pesanan.",
                "Open hours are display text only; the buttons above control ordering.",
              )}
            </span>
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <div className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-3">
            <span className="block text-[9px] font-bold tracking-wide text-slate-500 uppercase">
              {t("Peran Anda", "Your role")}
            </span>
            <span className="mt-0.5 block text-[11px] font-extrabold text-[#0f172a] sm:text-sm">
              {t("Pemilik", "Owner")}
            </span>
            <FakeButton className="mt-2 border border-slate-300 bg-white text-slate-700">
              <RefreshCw aria-hidden="true" className="h-3 w-3" />
              {t("Muat Ulang", "Reload")}
            </FakeButton>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2">
            <span className="flex flex-col justify-center rounded-xl bg-[#0f172a] p-2.5 text-white">
              <span className="text-[8px] font-bold tracking-wide text-slate-400 uppercase">
                {t("Pesanan hari ini", "Orders today")}
              </span>
              <span className="text-sm font-extrabold sm:text-lg">12</span>
            </span>
            <span className="flex flex-col justify-center rounded-xl border border-slate-200 bg-white p-2.5">
              <span className="text-[8px] font-bold tracking-wide text-slate-500 uppercase">
                {t("Meja aktif", "Active tables")}
              </span>
              <span className="text-sm font-extrabold text-[#0f172a] sm:text-lg">6</span>
            </span>
          </div>
        </div>
      </div>
    </MockFrame>
  );
}

export function PosAnatomyOwner({ locale }: { locale: DocsLocale }) {
  const annotations: ScreenshotAnnotation[] = [
    {
      n: 1, tone: "emerald",
      title: { id: "Badge status pesanan", en: "Ordering status badge" },
      body: { id: "“Pesanan: Buka” berarti pelanggan bisa memesan sekarang. Badge ini mengikuti tombol di panel Kontrol.", en: "“Ordering: Open” means customers can order right now. This badge follows the Controls panel buttons." },
      box: { x: 80, y: 1, w: 19, h: 7 }, pin: { x: 74, y: 4 },
      detail: { id: "Bar atas · Cafe POS", en: "Top bar · Cafe POS" },
    },
    {
      n: 2, tone: "blue",
      title: { id: "Kontrol Pesanan Outlet", en: "Outlet Order Controls" },
      body: { id: "Panel pemilik/manajer untuk membuka atau menutup pesanan online di seluruh katalog outlet.", en: "The owner/manager panel that opens or closes online ordering across the outlet catalog." },
      box: { x: 2.5, y: 22.5, w: 46, h: 69 }, pin: { x: 51, y: 20 },
      target: { x: 40, y: 23 },
    },
    {
      n: 3, tone: "amber",
      title: { id: "Catatan kebijakan", en: "Policy note" },
      body: { id: "Mode bayar di awal menahan pesanan sampai dibayar; bayar di akhir langsung masuk antrean. Teks jam buka hanya tampilan, sedangkan tombol Buka/Tutup yang mengatur pesanan.", en: "Pay-first holds orders until paid; pay-later queues them right away. Open-hours text is display-only; the Open/Close buttons control ordering." },
      box: { x: 4, y: 79, w: 43, h: 15 }, pin: { x: 50.5, y: 86 },
      detail: { id: "Bayar di awal · Bayar di akhir", en: "Pay first · Pay later" },
    },
    {
      n: 4, tone: "slate",
      title: { id: "Peran & Muat Ulang", en: "Role & Reload" },
      body: { id: "Label peran Anda (Pemilik) menentukan tombol yang tampil. Muat Ulang menyegarkan status tanpa keluar halaman.", en: "Your role label (Owner) decides which buttons appear. Reload refreshes status without leaving the page." },
      box: { x: 51, y: 25, w: 46, h: 21 }, pin: { x: 94, y: 22 },
    },
  ];
  return (
    <div className="max-w-[720px] mx-auto">
      <AnnotatedScreenshot
        locale={locale}
        url="app.tampiloka.site"
        envLabel={pick(locale, prodEnv)}
        annotations={annotations}
        ariaLabel={pick(locale, { id: "Anatomi layar POS pemilik dengan empat penunjuk", en: "Owner POS screen anatomy with four pointers" })}
      >
        <OwnerMock locale={locale} />
      </AnnotatedScreenshot>
    </div>
  );
}

/* ── pos-anatomy-cashier ───────────────────────────────────────────────── */

function CashierMock({ locale }: { locale: DocsLocale }) {
  const t = (id: string, en: string) => pick(locale, { id, en });
  const menu = [
    { name: "Es Kopi Susu", price: "Rp18.000" },
    { name: "Roti Bakar", price: "Rp15.000" },
    { name: "Americano", price: "Rp16.000" },
    { name: "Nasi Ayam", price: "Rp22.000" },
  ];
  return (
    <MockFrame>
      <MockHeader
        title="Kopi Senja · Cafe POS"
        right={
          <span className={`${chip} bg-slate-100 text-slate-600`}>
            {t("Kasir", "Cashier")}
          </span>
        }
      />
      <Tabs
        tabs={[
          { label: t("Kasir", "Cashier"), active: true },
          { label: t("Pesanan", "Orders"), badge: "2" },
          { label: t("Menu", "Menu") },
          { label: t("Shift", "Shift") },
        ]}
      />
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_42%] gap-2 p-2.5 sm:gap-3 sm:p-4">
        <div className="flex min-h-0 flex-col">
          <span className="flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[9px] font-extrabold text-emerald-800 sm:text-[11px]">
            <Check aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {t("Shift Kasir: Shift Terbuka", "Cashier Shift: Shift Open")}
            </span>
            <span className="ml-auto font-mono text-[8px] font-semibold text-emerald-600">
              Rp500rb
            </span>
          </span>
          <span className="mt-2 flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-[10px] text-slate-400 sm:text-[11px]">
            <Search aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            {t("Cari menu…", "Search menu…")}
          </span>
          <span className="mt-2 grid min-h-0 flex-1 grid-cols-2 content-start gap-1.5 sm:gap-2">
            {menu.map((item) => (
              <span key={item.name} className="block rounded-xl border border-slate-200 bg-white p-2">
                <span className="block truncate text-[9px] font-bold text-[#0f172a] sm:text-[11px]">
                  {item.name}
                </span>
                <span className="block text-[9px] font-semibold text-slate-500 sm:text-[10px]">
                  {item.price}
                </span>
                <span className={`${chip} mt-1 bg-[#dcfce7] text-[#15803d]`}>
                  {t("Tersedia", "Available")}
                </span>
              </span>
            ))}
          </span>
        </div>
        <div className="flex min-h-0 flex-col rounded-xl border border-slate-200 bg-white p-2.5 sm:p-3">
          <span className="flex items-center gap-1.5 text-[10px] font-extrabold text-[#0f172a] sm:text-xs">
            <ShoppingCart aria-hidden="true" className="h-3.5 w-3.5 text-[#15803d]" />
            {t("Keranjang Kasir", "Cashier Cart")}
            <span className="ml-auto rounded-full bg-[#dcfce7] px-1.5 text-[9px] font-extrabold text-[#15803d]">
              2
            </span>
          </span>
          <span className="mt-2 space-y-1 text-[9px] text-slate-600 sm:text-[10px]">
            <span className="flex justify-between"><span className="truncate">Es Kopi Susu ×1</span><span>Rp18rb</span></span>
            <span className="flex justify-between"><span className="truncate">Roti Bakar ×1</span><span>Rp15rb</span></span>
          </span>
          <span className="mt-2 block">
            <Field label={t("Nama pelanggan (opsional)", "Customer name (optional)")} value="-" />
          </span>
          <span className="mt-2 flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white py-1.5 text-[9px] font-bold text-slate-700 sm:text-[10px]">
            <QrCode aria-hidden="true" className="h-3.5 w-3.5" />
            {t("Pindai QR meja", "Scan table QR")}
          </span>
          <span className="mt-auto">
            <span className="block rounded-lg bg-[#22c55e] py-2 text-center text-[10px] font-extrabold text-[#052e16] sm:text-[11px]">
              {t("Buat pesanan", "Create order")}
            </span>
            <span className="mt-1 block truncate text-center text-[7px] text-slate-400 sm:text-[8px]">
              {t("Otomatis masuk antrean dapur", "Sent straight to kitchen queue")}
            </span>
          </span>
        </div>
      </div>
    </MockFrame>
  );
}

export function PosAnatomyCashier({ locale }: { locale: DocsLocale }) {
  const annotations: ScreenshotAnnotation[] = [
    {
      n: 1, tone: "emerald",
      title: { id: "Shift Kasir harus terbuka", en: "Cashier shift must be open" },
      body: { id: "Tanpa “Shift Terbuka”, tombol Buat pesanan tidak bisa dipakai. Buka shift dulu dengan modal kas awal.", en: "Without “Shift Open”, Create order stays disabled. Open the shift first with the starting float." },
      box: { x: 3, y: 21, w: 52, h: 8 }, pin: { x: 47, y: 16 },
      target: { x: 28, y: 21 },
      detail: { id: "Shift Terbuka", en: "Shift Open" },
    },
    {
      n: 2, tone: "blue",
      title: { id: "Cari menu & kartu Tersedia", en: "Search & Available cards" },
      body: { id: "Cari menu… menyaring daftar; kartu hanya bisa diketuk bila pill-nya “Tersedia”.", en: "Search menu… filters the list; a card can be tapped only when its pill says “Available”." },
      box: { x: 3, y: 37, w: 52, h: 42 }, pin: { x: 10, y: 90 },
    },
    {
      n: 3, tone: "amber",
      title: { id: "Keranjang, QR meja & nama", en: "Cart, table QR & name" },
      body: { id: "Isi keranjang di kanan. Pindai QR meja mengaitkan pesanan ke meja; nama pelanggan bersifat opsional.", en: "Fill the cart on the right. Scan the table QR to attach the order to a table; the customer name is optional." },
      box: { x: 58, y: 21, w: 39, h: 55 }, pin: { x: 95, y: 19 },
    },
    {
      n: 4, tone: "slate",
      title: { id: "Buat pesanan", en: "Create order" },
      body: { id: "Tagihan dibuat otomatis & pesanan langsung dikirim ke dapur setelah harga dan stok diperiksa.", en: "The bill is created automatically and the order is sent straight to the kitchen after price and stock are checked." },
      box: { x: 61, y: 79, w: 34, h: 10 }, pin: { x: 78, y: 94 },
      detail: { id: "Tagihan otomatis & kirim ke dapur", en: "Auto-billed & sent to kitchen" },
    },
  ];
  return (
    <div className="max-w-[720px] mx-auto">
      <AnnotatedScreenshot
        locale={locale}
        url="app.tampiloka.site"
        envLabel={pick(locale, prodEnv)}
        liveKey="demo-pos-cashier"
        liveAlt={pick(locale, { id: "Demo POS kasir: daftar menu dan keranjang", en: "Demo cashier POS: menu list and cart" })}
        annotations={annotations}
        ariaLabel={pick(locale, { id: "Anatomi layar kasir dengan empat penunjuk", en: "Cashier screen anatomy with four pointers" })}
      >
        <CashierMock locale={locale} />
      </AnnotatedScreenshot>
    </div>
  );
}

/* ── pos-anatomy-orders ────────────────────────────────────────────────── */

function OrdersMock({ locale }: { locale: DocsLocale }) {
  const t = (id: string, en: string) => pick(locale, { id, en });
  return (
    <MockFrame>
      <MockHeader
        title={t("Pesanan (3)", "Orders (3)")}
        right={<span className={`${chip} bg-amber-400 text-amber-950`}>{t("Baru ×1", "New ×1")}</span>}
      />
      <Tabs
        tabs={[
          { label: t("Kasir", "Cashier") },
          { label: t("Pesanan", "Orders"), active: true, badge: "3" },
          { label: t("Menu", "Menu") },
          { label: t("Shift", "Shift") },
        ]}
      />
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden p-2.5 sm:p-4">
        <div className="rounded-xl border-2 border-amber-300 bg-white p-2.5 sm:p-3">
          <span className="flex items-center gap-2">
            <span className="text-[11px] font-extrabold text-[#0f172a] sm:text-sm">#A12 · Meja 4</span>
            <span className={`${chip} bg-amber-100 text-amber-800`}>{t("Baru", "New")}</span>
            <span className="ml-auto inline-flex items-center gap-0.5 text-[9px] font-bold text-slate-500">
              <Clock3 aria-hidden="true" className="h-3 w-3" /> 02:14
            </span>
          </span>
          <span className="mt-0.5 block truncate text-[9px] text-slate-500 sm:text-[10px]">
            1× Es Kopi Susu · 1× Roti Bakar · Rp33.000
          </span>
          <span className="mt-2 flex flex-wrap items-start gap-1.5">
            <FakeButton className="bg-[#22c55e] text-[#052e16]">
              <Check aria-hidden="true" className="h-3 w-3" />
              {t("Terima pesanan", "Accept order")}
            </FakeButton>
            <span className="flex flex-col gap-1">
              <FakeButton className="border border-red-300 bg-red-50 text-red-700">
                <X aria-hidden="true" className="h-3 w-3" />
                {t("Tolak pesanan", "Reject order")}
              </FakeButton>
              <span className="block w-36 rounded-lg border border-slate-300 bg-[#f8fafc] px-2 py-1 text-[8px] text-slate-400 sm:w-44 sm:text-[9px]">
                {t("Alasan penolakan (opsional)", "Rejection reason (optional)")}
              </span>
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2.5 sm:p-3">
          <Banknote aria-hidden="true" className="h-4 w-4 shrink-0 text-[#15803d]" />
          <span className="min-w-0">
            <span className="block truncate text-[10px] font-extrabold text-[#0f172a] sm:text-xs">
              {t("Tagihan #B1 (belum dibayar)", "Bill #B1 (unpaid)")}
            </span>
            <span className="block truncate text-[9px] text-slate-500 sm:text-[10px]">Rp33.000</span>
          </span>
          <FakeButton className="ml-auto bg-[#0f172a] text-white">
            <Printer aria-hidden="true" className="h-3 w-3" />
            <span className="hidden sm:inline">{t("Terima Tunai & Cetak Struk", "Take Cash & Print Receipt")}</span>
            <span className="sm:hidden">{t("Terima Tunai", "Take Cash")}</span>
          </FakeButton>
        </div>
        <span className="mt-auto flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white/70 px-3 py-2 text-[9px] font-semibold text-slate-500 sm:text-[10px]">
          <Check aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#15803d]" />
          <span className="truncate">
            {t("Selesai hari ini · 9 pesanan · Rp412.000", "Completed today · 9 orders · Rp412,000")}
          </span>
        </span>
      </div>
    </MockFrame>
  );
}

export function PosAnatomyOrders({ locale }: { locale: DocsLocale }) {
  const annotations: ScreenshotAnnotation[] = [
    {
      n: 1, tone: "amber",
      title: { id: "Antrean pesanan baru", en: "New orders queue" },
      body: { id: "Pesanan baru menunggu keputusan kasir/dapur. Angka (3) di tab dan badge Baru menjumlahkan antrean yang belum diproses.", en: "New orders waiting for a cashier/kitchen decision. The (3) tab count and New badge total the unhandled queue." },
      box: { x: 3.5, y: 24, w: 93, h: 7 }, pin: { x: 94, y: 20 },
      target: { x: 30, y: 26 },
      detail: { id: "Pesanan baru", en: "New orders" },
    },
    {
      n: 2, tone: "emerald",
      title: { id: "Terima pesanan", en: "Accept order" },
      body: { id: "Menerima pesanan memindahkannya ke antrean dapur (atau menahannya bila mode bayar di awal belum dibayar).", en: "Accepting moves the order to the kitchen queue (or holds it while a pay-first order is unpaid)." },
      box: { x: 3.5, y: 35, w: 20, h: 8.5 }, pin: { x: 6, y: 48 },
      target: { x: 12, y: 43.5 },
    },
    {
      n: 3, tone: "red",
      title: { id: "Tolak + alasan (opsional)", en: "Reject + reason (optional)" },
      body: { id: "Di Portal alasan bersifat opsional. (Di Demo alasan penolakan wajib ≥ 3 karakter.) Pelanggan melihat pesanan dibatalkan, stok kembali.", en: "In the Portal the reason is optional. (In the Demo a rejection reason needs ≥ 3 characters.) The customer sees a cancellation and stock is restored." },
      box: { x: 22.5, y: 35, w: 28, h: 16 }, pin: { x: 58, y: 43 },
    },
    {
      n: 4, tone: "blue",
      title: { id: "Tagihan & pembayaran tunai", en: "Bill & cash payment" },
      body: { id: "Setelah selesai, tagihan dilunasi di sini. Terima Tunai & Cetak Struk menandai lunas dan mencetak bukti dalam satu langkah.", en: "Once served, the bill is settled here. Take Cash & Print Receipt marks it paid and prints proof in one step." },
      box: { x: 2.5, y: 54, w: 95, h: 13 }, pin: { x: 93, y: 50 },
    },
  ];
  return (
    <div className="max-w-[720px] mx-auto">
      <AnnotatedScreenshot
        locale={locale}
        url="app.tampiloka.site"
        envLabel={pick(locale, prodEnv)}
        annotations={annotations}
        ariaLabel={pick(locale, { id: "Anatomi tab Pesanan dengan empat penunjuk", en: "Orders tab anatomy with four pointers" })}
      >
        <OrdersMock locale={locale} />
      </AnnotatedScreenshot>
    </div>
  );
}

/* ── pos-anatomy-menu ──────────────────────────────────────────────────── */

function MenuMock({ locale }: { locale: DocsLocale }) {
  const t = (id: string, en: string) => pick(locale, { id, en });
  const rows = [
    {
      name: "Es Kopi Susu", price: "Rp18.000", available: true,
      button: t("Tandai habis", "Mark sold out"),
      buttonClass: "border border-amber-300 bg-amber-50 text-amber-800",
    },
    {
      name: "Nasi Ayam Geprek", price: "Rp22.000", available: false,
      button: t("Buka penjualan", "Resume sales"),
      buttonClass: "bg-[#22c55e] text-[#052e16]",
    },
  ];
  return (
    <MockFrame>
      <MockHeader
        title={t("Menu", "Menu")}
        right={<span className={`${chip} bg-slate-100 text-slate-600`}>POS</span>}
      />
      <Tabs
        tabs={[
          { label: t("Kasir", "Cashier") },
          { label: t("Pesanan", "Orders") },
          { label: t("Menu", "Menu"), active: true },
          { label: t("Shift", "Shift") },
        ]}
      />
      <div className="flex min-h-0 flex-1 flex-col p-2.5 sm:p-4">
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: t("Semua", "All"), active: true },
            { label: t("Tersedia", "Available"), active: false },
            { label: t("Habis", "Sold out"), active: false },
          ].map((f) => (
            <span
              key={f.label}
              className={`rounded-full px-2 py-1 text-[9px] font-bold sm:text-[10px] ${
                f.active ? "bg-[#0f172a] text-white" : "bg-slate-100 text-slate-600"
              }`}
            >
              {f.label}
            </span>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:gap-3">
          {rows.map((row) => (
            <div key={row.name} className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-3">
              <span className="block truncate text-[10px] font-extrabold text-[#0f172a] sm:text-xs">
                {row.name}
              </span>
              <span className="block text-[9px] font-semibold text-slate-500 sm:text-[10px]">
                {row.price}
              </span>
              <span className="mt-1.5 flex items-center justify-between gap-1">
                <span
                  className={`${chip} ${
                    row.available
                      ? "bg-[#dcfce7] text-[#15803d]"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {row.available
                    ? t("Tersedia", "Available")
                    : t("Tidak tersedia", "Unavailable")}
                </span>
              </span>
              <span className="mt-2 block">
                <FakeButton className={`w-full ${row.buttonClass}`}>{row.button}</FakeButton>
              </span>
            </div>
          ))}
        </div>
        <span className="mt-auto block rounded-xl border border-dashed border-slate-300 bg-white/70 p-2.5 text-[9px] leading-snug text-slate-500 sm:text-[10px]">
          <span className="font-bold text-slate-700">
            {t("Katalog Menu:", "Menu Catalog:")}
          </span>{" "}
          {t(
            "halaman demo hanya menampilkan contoh katalog. Tambah menu, impor daftar, dan foto produk dilakukan di Portal Tampiloka.",
            "the demo page only shows the sample catalog. Adding items, importing lists, and product photos are in the Tampiloka Portal.",
          )}
        </span>
      </div>
    </MockFrame>
  );
}

export function PosAnatomyMenu({ locale }: { locale: DocsLocale }) {
  const annotations: ScreenshotAnnotation[] = [
    {
      n: 1, tone: "emerald",
      title: { id: "Pill status ketersediaan", en: "Availability status pill" },
      body: { id: "Hijau “Tersedia” bisa dipesan pelanggan & kasir; abu-abu “Tidak tersedia” menyembunyikan item dari penjualan tanpa menghapusnya.", en: "Green “Available” can be ordered by customers & cashiers; grey “Unavailable” hides the item from sales without deleting it." },
      box: { x: 3, y: 40.5, w: 14, h: 6 }, pin: { x: 2.2, y: 40 },
      target: { x: 8, y: 46.5 },
    },
    {
      n: 2, tone: "amber",
      title: { id: "Tandai habis / Buka penjualan", en: "Mark sold out / Resume sales" },
      body: { id: "Tombol operasional khusus Pemilik, Admin, dan Manajer. Kasir hanya melihat status dan tidak dapat mengubahnya di sini.", en: "Operational button for Owner, Admin, and Manager only. Cashiers can view the status but can't change it here." },
      box: { x: 3, y: 46.5, w: 94, h: 9.5 }, pin: { x: 93, y: 36 },
      target: { x: 88, y: 47.5 },
      detail: { id: "Pemilik · Admin · Manajer", en: "Owner · Admin · Manager" },
    },
    {
      n: 3, tone: "blue",
      title: { id: "Nama · harga · status", en: "Name · price · status" },
      body: { id: "Setiap kartu menampilkan data yang sama dengan katalog pelanggan: nama, harga, dan ketersediaan yang selalu sinkron.", en: "Each card matches what customers see in the catalog: name, price, and availability stay in sync." },
      box: { x: 3, y: 30.5, w: 94, h: 17 }, pin: { x: 48, y: 26 },
    },
    {
      n: 4, tone: "slate",
      title: { id: "Katalog Menu", en: "Menu Catalog" },
      body: { id: "Halaman demo hanya untuk melihat contoh katalog. Mengelola menu sungguhan (tambah item, impor daftar, foto, stok) dilakukan di Portal Tampiloka.", en: "The demo page is read-only for the sample catalog. Managing the real menu (items, imports, photos, stock) happens in the Tampiloka Portal." },
      box: { x: 3, y: 85, w: 94, h: 12.5 }, pin: { x: 50, y: 79 },
      target: { x: 50, y: 85 },
    },
  ];
  return (
    <div className="max-w-[720px] mx-auto">
      <AnnotatedScreenshot
        locale={locale}
        url="app.tampiloka.site"
        envLabel={pick(locale, prodEnv)}
        annotations={annotations}
        ariaLabel={pick(locale, { id: "Anatomi tab Menu dengan empat penunjuk", en: "Menu tab anatomy with four pointers" })}
      >
        <MenuMock locale={locale} />
      </AnnotatedScreenshot>
    </div>
  );
}

/* ── pos-anatomy-shift-close ───────────────────────────────────────────── */

function ShiftCloseMock({ locale }: { locale: DocsLocale }) {
  const t = (id: string, en: string) => pick(locale, { id, en });
  return (
    <MockFrame>
      <MockHeader
        title={t("Tutup Shift Kasir", "Close Cashier Shift")}
        right={<span className={`${chip} bg-amber-100 text-amber-800`}>{t("Rekonsiliasi", "Reconciliation")}</span>}
      />
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-2 p-2.5 sm:gap-3 sm:p-4">
        <div className="flex flex-col gap-2">
          <Field label={t("Modal kas awal", "Starting float")} value="Rp500.000" mono />
          <Field label={t("Penerimaan tunai shift ini", "Cash received this shift")} value="Rp1.250.000" mono />
          <span className="mt-auto block rounded-xl bg-[#0f172a] p-2.5 text-white sm:p-3">
            <span className="block text-[8px] font-bold tracking-wide text-slate-400 uppercase">
              {t("Kas diharapkan", "Expected cash")}
            </span>
            <span className="block text-sm font-extrabold sm:text-lg">Rp1.750.000</span>
            <span className="block text-[8px] text-slate-400">
              500rb + 1.250rb
            </span>
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <Field label={t("Uang tunai terhitung (Rp)", "Counted cash (Rp)")} value="Rp1.748.000" mono />
          <span className="flex items-center justify-between rounded-xl border border-amber-300 bg-amber-50 px-2.5 py-2">
            <span className="text-[9px] font-extrabold text-amber-800 sm:text-[10px]">
              {t("Selisih (live)", "Variance (live)")}
            </span>
            <span className="font-mono text-[11px] font-extrabold text-amber-800 sm:text-sm">
              −Rp2.000
            </span>
          </span>
          <span className="block rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[9px] leading-snug text-slate-500 sm:text-[10px]">
            {t(
              "Kurang Rp2.000, sudah dicek ulang (kemungkinan kembalian)",
              "Short Rp2,000, double-checked (possible change error)",
            )}
          </span>
          <span className="mt-auto block rounded-lg bg-[#22c55e] py-2 text-center text-[10px] font-extrabold text-[#052e16] sm:text-[11px]">
            {t("Tutup Shift", "Close Shift")}
          </span>
        </div>
      </div>
      <span className="mx-2.5 mb-2.5 block rounded-lg border border-dashed border-amber-300 bg-amber-50 px-2.5 py-1.5 text-[8px] leading-snug font-semibold text-amber-800 sm:mx-4 sm:mb-4 sm:text-[9px]">
        {t(
          "Alasan selisih / catatan tutup shift wajib diisi bila selisih ≠ 0.",
          "Variance reason / close-shift note is required whenever variance ≠ 0.",
        )}
      </span>
    </MockFrame>
  );
}

export function PosAnatomyShiftClose({ locale }: { locale: DocsLocale }) {
  const annotations: ScreenshotAnnotation[] = [
    {
      n: 1, tone: "blue",
      title: { id: "Modal awal + penerimaan tunai", en: "Float + cash received" },
      body: { id: "Modal kas awal adalah uang di laci saat buka shift; penerimaan tunai shift ini terhitung otomatis dari pembayaran tunai.", en: "The starting float is the drawer cash at open; cash received this shift is totaled automatically from cash payments." },
      box: { x: 1.8, y: 12.5, w: 48, h: 27 }, pin: { x: 51, y: 44 },
      target: { x: 49, y: 38 },
    },
    {
      n: 2, tone: "emerald",
      title: { id: "Kas diharapkan", en: "Expected cash" },
      body: { id: "Modal awal + penerimaan tunai = kas yang seharusnya ada di laci sebelum Anda menghitung fisik.", en: "Float + cash received = what the drawer should hold before you count the physical cash." },
      box: { x: 2.5, y: 67.5, w: 46, h: 16 }, pin: { x: 46, y: 81 },
      target: { x: 35, y: 83.5 },
      detail: "Rp500.000 + Rp1.250.000",
    },
    {
      n: 3, tone: "amber",
      title: { id: "Tunai terhitung & Selisih live", en: "Counted cash & live variance" },
      body: { id: "Ketik hasil hitungan fisik Anda. Selisih berubah live: terhitung − diharapkan. Minus berarti kurang, plus berarti lebih.", en: "Type your physical count. Variance updates live: counted − expected. Negative means short, positive means over." },
      box: { x: 50.5, y: 12.5, w: 47, h: 30 }, pin: { x: 68, y: 8 },
      target: { x: 75, y: 12.5 },
      detail: { id: "Selisih = Terhitung − Diharapkan", en: "Variance = Counted − Expected" },
    },
    {
      n: 4, tone: "red",
      title: { id: "Alasan selisih wajib bila ≠ 0", en: "Variance reason required if ≠ 0" },
      body: { id: "Selisih berapa pun wajib disertai catatan tutup shift untuk dibaca pemilik di rekap. Tanpa catatan, shift tidak bisa ditutup.", en: "Any variance requires a close-shift note for the owner's summary. Without a note, the shift can't close." },
      box: { x: 1.8, y: 87, w: 96.5, h: 12 }, pin: { x: 50, y: 84 },
      target: { x: 50, y: 87.5 },
    },
  ];
  return (
    <div className="max-w-[720px] mx-auto">
      <AnnotatedScreenshot
        locale={locale}
        url="app.tampiloka.site"
        envLabel={pick(locale, prodEnv)}
        annotations={annotations}
        ariaLabel={pick(locale, { id: "Anatomi panel tutup shift dan rekonsiliasi kas", en: "Close-shift and cash reconciliation panel anatomy" })}
      >
        <ShiftCloseMock locale={locale} />
      </AnnotatedScreenshot>
    </div>
  );
}

/* ── pos-anatomy-rekap ─────────────────────────────────────────────────── */

function RekapMock({ locale }: { locale: DocsLocale }) {
  const t = (id: string, en: string) => pick(locale, { id, en });
  return (
    <MockFrame>
      <MockHeader
        title={t("Rekap Shift · Ringkasan Harian", "Shift Summary · Daily Recap")}
        right={
          <span className={`${chip} bg-slate-100 text-slate-600`}>
            <CalendarDays aria-hidden="true" className="h-3 w-3" />
            {t("Hari ini", "Today")}
          </span>
        }
      />
      <div className="flex min-h-0 flex-1 flex-col p-2.5 sm:p-4">
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
          <span className="rounded-xl border border-slate-200 bg-white p-2 sm:p-2.5">
            <span className="block truncate text-[8px] font-bold tracking-wide text-slate-500 uppercase">
              {t("Tagihan lunas", "Paid bills")}
            </span>
            <span className="block text-sm font-extrabold text-[#0f172a] sm:text-lg">48</span>
          </span>
          <span className="rounded-xl border border-emerald-200 bg-emerald-50 p-2 sm:p-2.5">
            <span className="block truncate text-[8px] font-bold tracking-wide text-emerald-700 uppercase">
              {t("Total pendapatan diterima", "Total revenue received")}
            </span>
            <span className="block truncate text-sm font-extrabold text-emerald-900 sm:text-lg">
              Rp3,85jt
            </span>
          </span>
          <span className="rounded-xl border border-amber-200 bg-amber-50 p-2 sm:p-2.5">
            <span className="block truncate text-[8px] font-bold tracking-wide text-amber-700 uppercase">
              {t("Tagihan terbuka", "Open bills")}
            </span>
            <span className="block text-sm font-extrabold text-amber-900 sm:text-lg">3</span>
          </span>
          <span className="rounded-xl border border-slate-200 bg-white p-2 sm:p-2.5">
            <span className="block truncate text-[8px] font-bold tracking-wide text-slate-500 uppercase">
              {t("Tunai", "Cash")}
            </span>
            <span className="block text-[11px] font-extrabold text-[#0f172a] sm:text-sm">
              Rp1,9jt
            </span>
            <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-slate-100">
              <span className="block h-full w-[49%] rounded-full bg-[#22c55e]" />
            </span>
          </span>
          <span className="rounded-xl border border-slate-200 bg-white p-2 sm:p-2.5">
            <span className="block truncate text-[8px] font-bold tracking-wide text-slate-500 uppercase">
              {t("Non-tunai", "Cashless")}
            </span>
            <span className="block text-[11px] font-extrabold text-[#0f172a] sm:text-sm">
              Rp1,95jt
            </span>
            <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-slate-100">
              <span className="block h-full w-[51%] rounded-full bg-[#3b82f6]" />
            </span>
          </span>
          <span className="rounded-xl border border-slate-200 bg-white p-2 sm:p-2.5">
            <span className="flex items-center gap-1 text-[8px] font-bold tracking-wide text-slate-500 uppercase">
              <ChefHat aria-hidden="true" className="h-3 w-3" />
              <span className="truncate">{t("Unit dapur aktif", "Active kitchen units")}</span>
            </span>
            <span className="block text-sm font-extrabold text-[#0f172a] sm:text-lg">7</span>
          </span>
        </div>
        <span className="mt-3 flex flex-1 flex-col rounded-xl border border-slate-200 bg-white p-2.5 sm:p-3">
          <span className="mb-1.5 block text-[8px] font-bold tracking-wide text-slate-500 uppercase">
            {t("Pendapatan per jam", "Revenue by hour")}
          </span>
          <span className="flex min-h-10 flex-1 items-end gap-1 sm:min-h-14" aria-hidden="true">
            {[22, 30, 26, 44, 62, 88, 74, 96, 70, 54, 38, 28].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-[#86efac] to-[#22c55e]"
                style={{ height: `${h}%` }}
              />
            ))}
          </span>
        </span>
      </div>
    </MockFrame>
  );
}

export function PosAnatomyRekap({ locale }: { locale: DocsLocale }) {
  const annotations: ScreenshotAnnotation[] = [
    {
      n: 1, tone: "emerald",
      title: { id: "Tagihan lunas", en: "Paid bills" },
      body: { id: "Jumlah tagihan yang sudah lunas pada periode ini sebagai ukuran volume transaksi selesai.", en: "Number of bills settled in this period, showing completed transaction volume." },
      box: { x: 2.5, y: 14.5, w: 31, h: 17.5 }, pin: { x: 2, y: 15 },
    },
    {
      n: 2, tone: "blue",
      title: { id: "Total pendapatan diterima", en: "Total revenue received" },
      body: { id: "Uang yang benar-benar masuk (tunai + non-tunai), bukan nilai pesanan yang masih terbuka.", en: "Money actually received (cash + cashless), not the value of still-open orders." },
      box: { x: 34.5, y: 14.5, w: 31.5, h: 17.5 }, pin: { x: 34.3, y: 14.2 },
      detail: { id: "Hanya tagihan lunas", en: "Paid bills only" },
    },
    {
      n: 3, tone: "amber",
      title: { id: "Tunai vs Non-tunai", en: "Cash vs Cashless" },
      body: { id: "Pecahan cara bayar hari ini. Selisih kas shift hanya membandingkan sisi tunai dengan hitungan fisik.", en: "Today's payment split. Shift cash variance only compares the cash side against the physical count." },
      box: { x: 2.5, y: 31.5, w: 64, h: 17.5 }, pin: { x: 1.8, y: 32.5 },
    },
    {
      n: 4, tone: "red",
      title: { id: "Tagihan terbuka", en: "Open bills" },
      body: { id: "Tagihan yang belum dibayar. Selesaikan sebelum pelanggan pulang; angka besar menandakan antrean pembayaran menumpuk.", en: "Unpaid bills to settle before customers leave. A high count means unpaid bills are piling up." },
      box: { x: 67.5, y: 14.5, w: 29.5, h: 17.5 }, pin: { x: 66.5, y: 14.5 },
    },
    {
      n: 5, tone: "slate",
      title: { id: "Unit dapur aktif", en: "Active kitchen units" },
      body: { id: "Unit dapur aktif menunjukkan item yang sedang dikerjakan dapur/bar saat rekap diambil. Grafik di bawahnya membaca jam sibuk.", en: "Active kitchen units show items the kitchen/bar is currently preparing when the recap is taken. The chart below reads peak hours." },
      box: { x: 67.5, y: 31.5, w: 29.5, h: 17.5 }, pin: { x: 68.3, y: 32.5 },
    },
  ];
  return (
    <div className="max-w-[720px] mx-auto">
      <AnnotatedScreenshot
        locale={locale}
        url="app.tampiloka.site"
        envLabel={pick(locale, prodEnv)}
        annotations={annotations}
        ariaLabel={pick(locale, { id: "Anatomi rekap shift dengan lima penunjuk KPI", en: "Shift recap anatomy with five KPI pointers" })}
      >
        <RekapMock locale={locale} />
      </AnnotatedScreenshot>
    </div>
  );
}
