// Public prices approved in the Tampiloka Garut pricing brief, 2026-11-29.
// Keep these values shared by the Tampiloka and Temura marketing sites.
export const VISUAL_IDENTITY_PLANS = [
  {
    id: "standalone",
    name: ["Mandiri", "Standalone"],
    description: [
      "Logo, warna, tipografi, dan panduan penggunaan.",
      "Logo, colors, typography, and usage guidelines.",
    ],
    price: 299_000,
    normalPrice: 499_000,
  },
  {
    id: "bundle",
    name: ["Bersama paket website", "With a website package"],
    description: [
      "Logo, warna, tipografi, dan panduan. Khusus pemesanan bersama paket website.",
      "Logo, colors, typography, and guidelines. Available when ordered with a website package.",
    ],
    price: 199_000,
    normalPrice: 329_000,
  },
];

export const INVITATION_PLANS = [
  {
    id: "basic",
    name: ["Dasar", "Basic"],
    description: [
      "Info acara, peta, dan nama tamu.",
      "Event details, map, and guest names.",
    ],
    price: 79_000,
    normalPrice: 129_000,
  },
  {
    id: "standard",
    name: ["Standar", "Standard"],
    description: [
      "Semua fitur Dasar, ditambah galeri, RSVP, dan buku tamu.",
      "All Basic features, plus a gallery, RSVP, and guestbook.",
    ],
    price: 149_000,
    normalPrice: 249_000,
  },
  {
    id: "complete",
    name: ["Lengkap", "Complete"],
    description: [
      "Semua fitur Standar, ditambah tampilan MC, ucapan langsung di layar acara, dan pencatatan kedatangan lewat QR.",
      "All Standard features, plus an MC display, live message wall, and QR check-in.",
    ],
    price: 249_000,
    normalPrice: 399_000,
  },
];
