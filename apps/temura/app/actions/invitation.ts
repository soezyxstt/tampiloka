"use server";

import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;
const time24Regex = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

function isValidIsoDate(val: string): boolean {
  if (!isoDateRegex.test(val)) return false;
  const [y, m, d] = val.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function parseEventDateTime(eventDate: string, eventTime?: string): Date | null {
  const dateTimeStr = eventTime ? `${eventDate}T${eventTime}:00` : `${eventDate}T00:00:00`;
  const dt = new Date(dateTimeStr);
  return Number.isNaN(dt.getTime()) ? null : dt;
}

function isPrismaUniqueViolation(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code?: unknown }).code === "P2002"
  );
}

const createInvitationSchema = z.object({
  title: z.string().trim().min(3, "Judul minimal 3 karakter").max(120, "Judul maksimal 120 karakter"),
  slug: z
    .string()
    .trim()
    .min(3, "Slug minimal 3 karakter")
    .max(80, "Slug maksimal 80 karakter")
    .regex(slugRegex, "Slug hanya boleh huruf kecil, angka, dan tanda hubung"),
  tierId: z.coerce.number().int().min(1).max(4),
  templateId: z.coerce.number().int().min(1).max(6).default(1),
  groomName: z.string().trim().min(2, "Nama mempelai pria wajib diisi").max(100),
  brideName: z.string().trim().min(2, "Nama mempelai wanita wajib diisi").max(100),
  groomParentsLine: z.string().max(200).optional(),
  brideParentsLine: z.string().max(200).optional(),
  groomChildOrder: z.string().max(80).optional(),
  brideChildOrder: z.string().max(80).optional(),
  eventDate: z
    .string()
    .min(1, "Tanggal acara wajib diisi")
    .refine(isValidIsoDate, "Format tanggal acara tidak valid (YYYY-MM-DD)"),
  eventTime: z
    .string()
    .optional()
    .refine((v) => !v || time24Regex.test(v), "Format jam acara tidak valid (HH:MM)"),
  venueName: z.string().trim().min(2, "Nama tempat wajib diisi").max(150),
  venueAddress: z.string().max(300).optional(),
  mapUrl: z.string().url("Link Google Maps tidak valid").optional().or(z.literal("")),
  basaSundaLemesKey: z.string().max(80).optional(),
  openingReligiousText: z.string().max(2000).optional(),
  heroImageUrl: z.string().url("URL hero image tidak valid").optional().or(z.literal("")),
  songUrl: z.string().url("URL musik tidak valid").optional().or(z.literal("")),
});

export type CreateInvitationState = {
  errors?: Partial<Record<keyof z.infer<typeof createInvitationSchema>, string[]>>;
  message?: string;
};

export async function createInvitation(
  _prev: CreateInvitationState,
  formData: FormData,
): Promise<CreateInvitationState> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return { message: "Sesi login tidak ditemukan. Silakan masuk kembali." };
  }
  const ownerId = session.user.id;

  const raw = Object.fromEntries(formData.entries());
  const parsed = createInvitationSchema.safeParse(raw);

  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors as CreateInvitationState["errors"] };
  }

  const {
    title,
    slug,
    tierId,
    templateId,
    groomName,
    brideName,
    groomParentsLine,
    brideParentsLine,
    groomChildOrder,
    brideChildOrder,
    eventDate,
    eventTime,
    venueName,
    venueAddress,
    mapUrl,
    basaSundaLemesKey,
    openingReligiousText,
    heroImageUrl,
    songUrl,
  } = parsed.data;

  // Gabungkan tanggal + jam menjadi DateTime
  const eventDateTime = parseEventDateTime(eventDate, eventTime);
  if (!eventDateTime) {
    return { errors: { eventDate: ["Tanggal atau waktu acara tidak valid."] } };
  }

  try {
    await prisma.$transaction(async (tx) => {
      const invitation = await tx.invitation.create({
        data: {
          title,
          slug,
          tierId,
          templateId: templateId ?? 1,
          ownerId,
          groomName,
          brideName,
          groomParentsLine: groomParentsLine || null,
          brideParentsLine: brideParentsLine || null,
          groomChildOrder: groomChildOrder || null,
          brideChildOrder: brideChildOrder || null,
          eventDate: eventDateTime,
          venueName,
          venueAddress: venueAddress || null,
          mapUrl: mapUrl || null,
          basaSundaLemesKey: basaSundaLemesKey || null,
          openingReligiousText: openingReligiousText || null,
          songUrl: songUrl || null,
        },
      });

      if (heroImageUrl) {
        await tx.invitationAsset.create({
          data: {
            invitationId: invitation.id,
            kind: "HERO_IMAGE",
            url: heroImageUrl,
            sortOrder: 0,
          },
        });
      }
    });
  } catch (err) {
    if (isPrismaUniqueViolation(err)) {
      return { errors: { slug: ["Slug sudah dipakai, pilih slug lain."] } };
    }
    return { message: "Gagal membuat undangan. Silakan coba lagi." };
  }

  redirect("/admin/invitations");
}

export async function updateInvitation(
  invitationId: string,
  _prev: CreateInvitationState,
  formData: FormData,
): Promise<CreateInvitationState> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { message: "Sesi login tidak ditemukan." };

  const inv = await prisma.invitation.findUnique({
    where: { id: invitationId },
    select: { ownerId: true },
  });
  if (!inv || inv.ownerId !== session.user.id) return { message: "Akses ditolak." };

  const raw = Object.fromEntries(formData.entries());
  const parsed = createInvitationSchema.omit({ slug: true }).safeParse(raw);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors as CreateInvitationState["errors"] };
  }

  const {
    title, tierId, templateId, groomName, brideName,
    groomParentsLine, brideParentsLine, groomChildOrder, brideChildOrder,
    eventDate, eventTime, venueName, venueAddress, mapUrl,
    basaSundaLemesKey, openingReligiousText, heroImageUrl, songUrl,
  } = parsed.data;

  const eventDateTime = parseEventDateTime(eventDate, eventTime);
  if (!eventDateTime) {
    return { errors: { eventDate: ["Tanggal atau waktu acara tidak valid."] } };
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.invitation.update({
        where: { id: invitationId },
        data: {
          title, tierId, templateId: templateId ?? 1, groomName, brideName,
          groomParentsLine: groomParentsLine || null,
          brideParentsLine: brideParentsLine || null,
          groomChildOrder: groomChildOrder || null,
          brideChildOrder: brideChildOrder || null,
          eventDate: eventDateTime,
          venueName,
          venueAddress: venueAddress || null,
          mapUrl: mapUrl || null,
          basaSundaLemesKey: basaSundaLemesKey || null,
          openingReligiousText: openingReligiousText || null,
          songUrl: songUrl || null,
        },
      });

      // Update hero image deterministically inside the same transaction
      if (heroImageUrl) {
        const existingHeroes = await tx.invitationAsset.findMany({
          where: { invitationId, kind: "HERO_IMAGE" },
          orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
          select: { id: true },
        });

        if (existingHeroes.length > 0) {
          await tx.invitationAsset.update({
            where: { id: existingHeroes[0]!.id },
            data: { url: heroImageUrl, sortOrder: 0 },
          });
          if (existingHeroes.length > 1) {
            await tx.invitationAsset.deleteMany({
              where: {
                id: { in: existingHeroes.slice(1).map((h) => h.id) },
              },
            });
          }
        } else {
          await tx.invitationAsset.create({
            data: {
              invitationId,
              kind: "HERO_IMAGE",
              url: heroImageUrl,
              sortOrder: 0,
            },
          });
        }
      }
    });
  } catch {
    return { message: "Gagal memperbarui undangan. Silakan coba lagi." };
  }

  redirect(`/admin/invitations`);
}

export async function toggleInvitationStatus(
  invitationId: string,
  status: "PUBLISHED" | "DRAFT",
): Promise<void> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  await prisma.invitation.updateMany({
    where: { id: invitationId, ownerId: session.user.id },
    data: { status },
  });

  redirect(`/admin/invitations`);
}

// ── Sultan (Tier 4) Concierge fields ─────────────────────────────────────────

const sultanSchema = z.object({
  videoUrl: z.string().url("URL video tidak valid").optional().or(z.literal("")),
  qrisUrl: z.string().url("URL QRIS tidak valid").optional().or(z.literal("")),
  bankName: z.string().max(60).optional(),
  bankAccountNumber: z.string().max(30).optional(),
  bankAccountName: z.string().max(100).optional(),
  instagramFilterUrl: z.string().url("URL filter IG tidak valid").optional().or(z.literal("")),
  hasCustomDomain: z.string().optional(),
  customDomain: z.string().max(253).optional(),
});

export type SultanState = {
  success?: boolean;
  message?: string;
  errors?: Partial<Record<string, string[]>>;
};

export async function updateSultanFields(
  invitationId: string,
  _prev: SultanState,
  formData: FormData,
): Promise<SultanState> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { message: "Sesi login tidak ditemukan." };

  const inv = await prisma.invitation.findUnique({
    where: { id: invitationId },
    select: { ownerId: true, tierId: true },
  });
  if (!inv || inv.ownerId !== session.user.id) return { message: "Akses ditolak." };
  if (inv.tierId < 4) return { message: "Fitur ini hanya tersedia untuk Paket Sultan (Tier 4)." };

  const raw = Object.fromEntries(formData.entries());
  const parsed = sultanSchema.safeParse(raw);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors as SultanState["errors"] };
  }

  const {
    videoUrl, qrisUrl, bankName, bankAccountNumber,
    bankAccountName, instagramFilterUrl, hasCustomDomain, customDomain,
  } = parsed.data;

  await prisma.invitation.update({
    where: { id: invitationId },
    data: {
      videoUrl: videoUrl || null,
      qrisUrl: qrisUrl || null,
      bankName: bankName || null,
      bankAccountNumber: bankAccountNumber || null,
      bankAccountName: bankAccountName || null,
      instagramFilterUrl: instagramFilterUrl || null,
      hasCustomDomain: hasCustomDomain === "on" || hasCustomDomain === "true",
      customDomain: customDomain || null,
    },
  });

  return { success: true };
}

// ── Musik latar (Tier 2+) — URL dari Uploadthing atau CDN ────────────────────

const songUrlSchema = z.object({
  songUrl: z.string().url("URL musik tidak valid").optional().or(z.literal("")),
});

export type SongUrlState = {
  success?: boolean;
  message?: string;
  errors?: Partial<Record<"songUrl", string[]>>;
};

export async function updateInvitationSongUrl(
  invitationId: string,
  _prev: SongUrlState,
  formData: FormData,
): Promise<SongUrlState> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { message: "Sesi login tidak ditemukan." };

  const inv = await prisma.invitation.findUnique({
    where: { id: invitationId },
    select: { ownerId: true, tierId: true },
  });
  if (!inv || inv.ownerId !== session.user.id) return { message: "Akses ditolak." };
  if (inv.tierId < 2) {
    return { message: "Musik latar tersedia mulai Paket Geulis (Tier 2)." };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = songUrlSchema.safeParse(raw);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors as SongUrlState["errors"] };
  }

  await prisma.invitation.update({
    where: { id: invitationId },
    data: { songUrl: parsed.data.songUrl || null },
  });

  return { success: true };
}

export async function deleteInvitation(id: string): Promise<void> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  // Hanya izinkan hapus milik sendiri
  await prisma.invitation.deleteMany({
    where: { id, ownerId: session.user.id },
  });

  redirect("/admin/invitations");
}
