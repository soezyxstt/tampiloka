import type { DocsLocale } from "./types";

/**
 * Live UI screenshots for the Tampiloka documentation portal, with
 * pixel-measured annotation overlays.
 *
 * Capture method (2026-12-07, Playwright/Chromium, viewport 1280×760,
 * deviceScaleFactor 1): every highlighted `box` below is the real DOM
 * element's `locator.boundingBox()` at capture time, converted to
 * percentages of the 1280×760 frame (`x % = px / 1280 × 100`,
 * `y % = px / 760 × 100`, rounded to 2 decimals). Container boxes
 * (category row, item card, order card, ticket card, tabs row) are the
 * measured ancestor element that visually contains the annotated control.
 * `pin` is the numbered-beacon anchor and `arrow` runs from the pin to a
 * point on the box edge; both are placed in empty space next to their box
 * so arrows never cover text.
 *
 * Sources (public pages only; no sign-in, no credentials were entered):
 *  - `portal-signin`    ← https://app.tampiloka.site/
 *  - `customer-menu`    ← https://cafe.tampiloka.site/menu, then the page's
 *    own "Open table menu" call-to-action (Table M02 QR menu). The `/menu`
 *    URL itself is only the table-picker landing at desktop width.
 *  - `demo-pos-cashier` ← https://cafe.tampiloka.site/staff/kopi-senja/pusat
 *    (loads the demo cashier workspace for the public demo staffer)
 *  - `demo-pos-kitchen` ← same POS URL, staff switched to the public demo
 *    "Budi Santoso · Kitchen" identity via the demo staff selector.
 *
 * The café demo's "Would you like a hand?" guide modal was dismissed
 * ("Explore on my own") before every café capture; the demo toolbar stays
 * visible as part of the demo surface. `customer-menu` is WebP (quality 80,
 * 66,174 bytes) because the photo-heavy menu grid cannot reach the
 * ≤150 KB target as PNG (quantized PNG floor: 190,296 bytes); the other
 * three captures are lossless PNG.
 */

export interface ScreenshotAnnotation {
  id: number;
  /** Highlight box in percentage (0-100) of image width/height */
  box: { x: number; y: number; w: number; h: number };
  /** Callout pin/badge anchor in percentage (0-100) */
  pin: { x: number; y: number };
  /** Curved arrow start -> target in percentage (0-100) */
  arrow: { fromX: number; fromY: number; toX: number; toY: number };
  tone: "green" | "amber" | "blue" | "slate";
  label: Record<DocsLocale, string>;
  detail: Record<DocsLocale, string>;
}

export interface LiveScreenshotSpec {
  id: "portal-signin" | "customer-menu" | "demo-pos-cashier" | "demo-pos-kitchen";
  available: boolean;
  src: string;
  width: number;
  height: number;
  urlBadge: string;
  isDemoSurface: boolean;
  title: Record<DocsLocale, string>;
  alt: Record<DocsLocale, string>;
  annotations: ScreenshotAnnotation[];
}

export const LIVE_SCREENSHOTS: Record<LiveScreenshotSpec["id"], LiveScreenshotSpec> = {
  "portal-signin": {
    id: "portal-signin",
    available: true,
    // portal-signin.png: 14,061 bytes, lossless PNG, 1280×760
    src: "/docs/screenshots/portal-signin.png",
    width: 1280,
    height: 760,
    urlBadge: "app.tampiloka.site",
    isDemoSurface: false,
    title: {
      id: "Portal Tampiloka: layar masuk",
      en: "Tampiloka Portal: sign-in screen",
    },
    alt: {
      id: "Kartu masuk Portal Tampiloka dengan judul “Ruang kerja Tampiloka” dan tombol “Masuk”",
      en: "Tampiloka Portal sign-in card with the “Tampiloka workspace” heading and “Sign in” button",
    },
    annotations: [
      {
        id: 1,
        box: { x: 35.08, y: 46.32, w: 29.84, h: 4.21 },
        pin: { x: 29.48, y: 48.43 },
        arrow: { fromX: 29.48, fromY: 48.43, toX: 35.08, toY: 48.43 },
        tone: "green",
        label: { id: "Judul ruang kerja", en: "Workspace heading" },
        detail: {
          id: "“Ruang kerja Tampiloka” menandakan Anda berada di Portal Tampiloka, bukan halaman demo.",
          en: "“Tampiloka workspace” confirms you're on the Tampiloka Portal, not the demo page.",
        },
      },
      {
        id: 2,
        box: { x: 32.5, y: 36.71, w: 35, h: 26.58 },
        pin: { x: 70.8, y: 50 },
        arrow: { fromX: 70.8, fromY: 50, toX: 67.5, toY: 50 },
        tone: "blue",
        label: { id: "Kartu masuk", en: "Sign-in card" },
        detail: {
          id: "Satu kartu masuk untuk semua outlet, tanpa formulir email atau kata sandi.",
          en: "A single sign-in card for all outlets, with no email or password form.",
        },
      },
      {
        id: 3,
        box: { x: 35.08, y: 53.16, w: 29.84, h: 5.79 },
        pin: { x: 29.48, y: 56.06 },
        arrow: { fromX: 29.48, fromY: 56.06, toX: 35.08, toY: 56.06 },
        tone: "amber",
        label: { id: "Tombol Masuk", en: "Sign in button" },
        detail: {
          id: "Tombol “Masuk” membuka proses masuk ke ruang kerja Anda.",
          en: "The “Sign in” button opens sign-in for your workspace.",
        },
      },
    ],
  },

  "customer-menu": {
    id: "customer-menu",
    available: true,
    // customer-menu.webp: 66,174 bytes, WebP q80, 1280×760 (see header note)
    src: "/docs/screenshots/customer-menu.webp",
    width: 1280,
    height: 760,
    urlBadge: "cafe.tampiloka.site/menu · Table M02",
    isDemoSurface: true,
    title: {
      id: "Menu pelanggan demo: Dapur Pagi, Meja M02",
      en: "Demo customer menu: Dapur Pagi, Table M02",
    },
    alt: {
      id: "Menu pelanggan demo Dapur Pagi untuk Meja M02: baris kategori, kartu item dengan foto, nama, dan harga, serta ikon keranjang di header",
      en: "Dapur Pagi demo customer menu for Table M02: category row, item cards with photos, names, and prices, and the cart icon in the header",
    },
    annotations: [
      {
        id: 1,
        box: { x: 12.81, y: 10, w: 17.52, h: 2.37 },
        pin: { x: 36.83, y: 11.19 },
        arrow: { fromX: 36.83, fromY: 11.19, toX: 30.33, toY: 11.19 },
        tone: "slate",
        label: { id: "Meja terpilih", en: "Selected table" },
        detail: {
          id: "“Table M02 (Ruang Utama (Indoor))” di bagian atas halaman menautkan pesanan ke meja ini.",
          en: "“Table M02 (Ruang Utama (Indoor))” at the top of the page links orders to this table.",
        },
      },
      {
        id: 2,
        box: { x: 9.69, y: 22.63, w: 80.63, h: 4.87 },
        pin: { x: 5.2, y: 30.2 },
        arrow: { fromX: 5.2, fromY: 30.2, toX: 9.69, toY: 26.28 },
        tone: "blue",
        label: { id: "Kategori menu", en: "Menu categories" },
        detail: {
          id: "Baris kategori dari “All” dan “Espresso & Milk Coffee” sampai “Snacks & Fritters”.",
          en: "Category row from “All” and “Espresso & Milk Coffee” through “Snacks & Fritters”.",
        },
      },
      {
        id: 3,
        box: { x: 9.69, y: 34.34, w: 19.22, h: 42.05 },
        pin: { x: 19.3, y: 30.9 },
        arrow: { fromX: 19.3, fromY: 30.9, toX: 19.3, toY: 34.34 },
        tone: "green",
        label: { id: "Kartu item menu", en: "Menu item card" },
        detail: {
          id: "Iced Palm Sugar Milk Coffee (Rp28.000), dengan foto dan tombol “+” untuk menambah ke keranjang.",
          en: "Iced Palm Sugar Milk Coffee (Rp28.000), with a photo and a “+” button to add it to the cart.",
        },
      },
      {
        id: 4,
        box: { x: 83.44, y: 6.64, w: 3.75, h: 6.32 },
        pin: { x: 91.5, y: 13.8 },
        arrow: { fromX: 91.5, fromY: 13.8, toX: 87.19, toY: 12.96 },
        tone: "amber",
        label: { id: "Keranjang", en: "Cart" },
        detail: {
          id: "Ikon “Shopping cart (0 items)” di kanan atas.",
          en: "The “Shopping cart (0 items)” icon at the top right.",
        },
      },
    ],
  },

  "demo-pos-cashier": {
    id: "demo-pos-cashier",
    available: true,
    // demo-pos-cashier.png: 51,687 bytes, lossless PNG, 1280×760
    src: "/docs/screenshots/demo-pos-cashier.png",
    width: 1280,
    height: 760,
    urlBadge: "cafe.tampiloka.site/staff/kopi-senja/pusat",
    isDemoSurface: true,
    title: {
      id: "Demo POS kasir: Cashier & orders",
      en: "Demo cashier POS: Cashier & orders",
    },
    alt: {
      id: "Demo POS kasir Dapur Pagi: navigasi Cashier & orders, kartu pesanan masuk Table M02, tombol Accept, dan tombol New order",
      en: "Dapur Pagi demo cashier POS: Cashier & orders navigation, the Table M02 incoming order card, the Accept button, and the New order button",
    },
    annotations: [
      {
        id: 1,
        box: { x: 0.78, y: 15.13, w: 15.23, h: 5.53 },
        pin: { x: 36, y: 8.8 },
        arrow: { fromX: 36, fromY: 8.8, toX: 16.01, toY: 15.13 },
        tone: "green",
        label: { id: "Navigasi kasir", en: "Cashier navigation" },
        detail: {
          id: "“Cashier & orders” aktif di menu samping dengan 2 pesanan menunggu.",
          en: "“Cashier & orders” is active in the side menu with 2 waiting orders.",
        },
      },
      {
        id: 2,
        box: { x: 18.75, y: 21.32, w: 64.06, h: 14.17 },
        pin: { x: 55, y: 52 },
        arrow: { fromX: 55, fromY: 52, toX: 55, toY: 35.49 },
        tone: "blue",
        label: { id: "Kartu pesanan masuk", en: "Incoming order card" },
        detail: {
          id: "Table M02 · Reza Mahendra (2 item, Rp60.060), menunggu konfirmasi kasir.",
          en: "Table M02 · Reza Mahendra (2 items, Rp60.060), waiting for cashier confirmation.",
        },
      },
      {
        id: 3,
        box: { x: 68.69, y: 26.16, w: 6.33, h: 4.47 },
        pin: { x: 71.86, y: 52 },
        arrow: { fromX: 71.86, fromY: 52, toX: 71.86, toY: 30.63 },
        tone: "amber",
        label: { id: "Terima pesanan", en: "Accept order" },
        detail: {
          id: "“Accept” menerima pesanan masuk; “Reject” di sebelahnya menolak pesanan.",
          en: "“Accept” confirms the incoming order; “Reject” next to it declines it.",
        },
      },
      {
        id: 4,
        box: { x: 90.15, y: 14.61, w: 7.98, h: 4.47 },
        pin: { x: 94.14, y: 52 },
        arrow: { fromX: 94.14, fromY: 52, toX: 94.14, toY: 19.08 },
        tone: "slate",
        label: { id: "Pesanan baru", en: "New order" },
        detail: {
          id: "“New order” membuat pesanan manual langsung dari kasir.",
          en: "“New order” creates a manual order directly from the cashier.",
        },
      },
    ],
  },

  "demo-pos-kitchen": {
    id: "demo-pos-kitchen",
    available: true,
    // demo-pos-kitchen.png: 87,146 bytes, lossless PNG, 1280×760
    src: "/docs/screenshots/demo-pos-kitchen.png",
    width: 1280,
    height: 760,
    urlBadge: "cafe.tampiloka.site/staff/kopi-senja/pusat",
    isDemoSurface: true,
    title: {
      id: "Demo POS dapur: Kitchen & bar",
      en: "Demo kitchen POS: Kitchen & bar",
    },
    alt: {
      id: "Demo POS dapur Dapur Pagi: navigasi Kitchen & bar, pemilih My station, tab filter antrean, dan tiket dapur Table M01",
      en: "Dapur Pagi demo kitchen POS: Kitchen & bar navigation, the My station selector, queue filter tabs, and the Table M01 kitchen ticket",
    },
    annotations: [
      {
        id: 1,
        box: { x: 0.78, y: 15.13, w: 15.23, h: 5.53 },
        pin: { x: 38, y: 8.3 },
        arrow: { fromX: 38, fromY: 8.3, toX: 16.01, toY: 15.13 },
        tone: "slate",
        label: { id: "Navigasi dapur", en: "Kitchen navigation" },
        detail: {
          id: "“Kitchen & bar” aktif di menu samping dengan 5 pesanan aktif.",
          en: "“Kitchen & bar” is active in the side menu with 5 active orders.",
        },
      },
      {
        id: 2,
        box: { x: 18.75, y: 14.61, w: 18.75, h: 5 },
        pin: { x: 54, y: 12.5 },
        arrow: { fromX: 54, fromY: 12.5, toX: 37.5, toY: 17.11 },
        tone: "blue",
        label: { id: "Stasiun saya", en: "My station" },
        detail: {
          id: "Pemilih stasiun: My station, Bar & Coffee, Main Kitchen, Pastries & Bread.",
          en: "Station selector: My station, Bar & Coffee, Main Kitchen, Pastries & Bread.",
        },
      },
      {
        id: 3,
        box: { x: 18.75, y: 20.66, w: 79.38, h: 4.87 },
        pin: { x: 63, y: 23.03 },
        arrow: { fromX: 63, fromY: 23.03, toX: 53.08, toY: 23.03 },
        tone: "amber",
        label: { id: "Filter antrean dapur", en: "Kitchen queue filters" },
        detail: {
          id: "Unfinished, New orders, Preparing, Ready for handoff, All orders.",
          en: "Unfinished, New orders, Preparing, Ready for handoff, All orders.",
        },
      },
      {
        id: 4,
        box: { x: 18.75, y: 27.11, w: 25.83, h: 28.16 },
        pin: { x: 31.67, y: 72 },
        arrow: { fromX: 31.67, fromY: 72, toX: 31.67, toY: 55.27 },
        tone: "green",
        label: { id: "Tiket dapur", en: "Kitchen ticket" },
        detail: {
          id: "Table M01 · 1× French Butter Croissant (Warm), catatan: Dipanaskan, status Preparing.",
          en: "Table M01 · 1× French Butter Croissant (Warm), note: Dipanaskan, status Preparing.",
        },
      },
    ],
  },
};
