"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// ── Helpers ───────────────────────────────────────────────────────────────────

async function assertOwnsInvitation(invitationId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Tidak terautentikasi.");

  const inv = await prisma.invitation.findUnique({
    where: { id: invitationId },
    select: { ownerId: true, slug: true },
  });
  if (!inv || inv.ownerId !== session.user.id) {
    throw new Error("Akses ditolak.");
  }
  return inv;
}

// ── Schemas ───────────────────────────────────────────────────────────────────

const eventSchema = z.object({
  invitationId: z.string().min(1),
  date: z.string().trim().min(1, "Tanggal harus diisi").max(80, "Tanggal maksimal 80 karakter"),
  title: z.string().trim().min(1, "Judul harus diisi").max(100, "Judul maksimal 100 karakter"),
  description: z.string().max(500, "Deskripsi maksimal 500 karakter").optional(),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

const updateEventSchema = eventSchema.omit({ invitationId: true });

// ── Types ─────────────────────────────────────────────────────────────────────

export type TimelineEventItem = {
  id: string;
  date: string;
  title: string;
  description: string | null;
  sortOrder: number;
};

export type TimelineEventState = {
  success?: boolean;
  message?: string;
  errors?: Partial<Record<string, string[]>>;
  event?: TimelineEventItem;
};

// ── Actions ───────────────────────────────────────────────────────────────────

export async function createTimelineEvent(
  _prev: TimelineEventState,
  formData: FormData,
): Promise<TimelineEventState> {
  const parsed = eventSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const { invitationId, date, title, description, sortOrder } = parsed.data;

  try {
    const inv = await assertOwnsInvitation(invitationId);
    const created = await prisma.timelineEvent.create({
      data: { invitationId, date, title, description: description || null, sortOrder },
      select: { id: true, date: true, title: true, description: true, sortOrder: true },
    });
    revalidatePath(`/admin/invitations/${invitationId}/edit`);
    revalidatePath(`/${inv.slug}`);
    return { success: true, event: created };
  } catch (e) {
    return { message: e instanceof Error ? e.message : "Gagal menyimpan." };
  }
}

export async function deleteTimelineEvent(id: string): Promise<{ error?: string }> {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) return { error: "Tidak terautentikasi." };

    const event = await prisma.timelineEvent.findUnique({
      where: { id },
      include: { invitation: { select: { ownerId: true, slug: true, id: true } } },
    });
    if (!event || event.invitation.ownerId !== session.user.id) {
      return { error: "Akses ditolak." };
    }

    await prisma.timelineEvent.delete({ where: { id } });
    revalidatePath(`/admin/invitations/${event.invitation.id}/edit`);
    revalidatePath(`/${event.invitation.slug}`);
    return {};
  } catch {
    return { error: "Gagal menghapus." };
  }
}

export async function updateTimelineEvent(
  id: string,
  data: { date: string; title: string; description?: string; sortOrder?: number },
): Promise<{ error?: string; event?: TimelineEventItem }> {
  const parsed = updateEventSchema.safeParse(data);
  if (!parsed.success) {
    const firstError =
      Object.values(parsed.error.flatten().fieldErrors).flat()[0] ??
      "Data tidak valid.";
    return { error: firstError };
  }

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) return { error: "Tidak terautentikasi." };

    const event = await prisma.timelineEvent.findUnique({
      where: { id },
      include: { invitation: { select: { ownerId: true, slug: true, id: true } } },
    });
    if (!event || event.invitation.ownerId !== session.user.id) {
      return { error: "Akses ditolak." };
    }

    const updated = await prisma.timelineEvent.update({
      where: { id },
      data: {
        date: parsed.data.date,
        title: parsed.data.title,
        description: parsed.data.description || null,
        sortOrder: parsed.data.sortOrder,
      },
      select: { id: true, date: true, title: true, description: true, sortOrder: true },
    });
    revalidatePath(`/admin/invitations/${event.invitation.id}/edit`);
    revalidatePath(`/${event.invitation.slug}`);
    return { event: updated };
  } catch {
    return { error: "Gagal memperbarui." };
  }
}

// ── RSVP visibility toggle ────────────────────────────────────────────────────

export async function toggleRsvpVisibility(
  rsvpId: string,
): Promise<{ error?: string; isPublic?: boolean }> {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) return { error: "Tidak terautentikasi." };

    const rows = await prisma.$queryRaw<{ isPublic: boolean }[]>`
      UPDATE "rsvps" AS r
      SET "isPublic" = NOT r."isPublic", "updatedAt" = NOW()
      FROM "invitations" AS i
      WHERE r."id" = ${rsvpId}
        AND r."invitationId" = i."id"
        AND i."ownerId" = ${session.user.id}
      RETURNING r."isPublic"
    `;

    if (rows.length === 0) {
      return { error: "Akses ditolak." };
    }

    revalidatePath("/admin/rsvps");
    return { isPublic: rows[0]!.isPublic };
  } catch {
    return { error: "Gagal mengubah visibilitas." };
  }
}
