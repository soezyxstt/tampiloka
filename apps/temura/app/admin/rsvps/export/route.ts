import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const BATCH_SIZE = 200;

const ATTENDANCE_LABEL: Record<string, string> = {
  ATTENDING: "Hadir",
  DECLINED: "Tidak Hadir",
  MAYBE: "Mungkin",
  PENDING: "Belum Konfirmasi",
};

/** Escape a value for RFC-4180 CSV. */
function cell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  const str = String(value);
  // Wrap in quotes if the value contains a comma, quote, or newline
  if (/[",\r\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const userId = session.user.id;
  const { searchParams } = new URL(request.url);
  const invitationId = searchParams.get("invitationId") ?? undefined;
  const safeInvitationSlug = invitationId
    ? invitationId.replace(/[^a-zA-Z0-9_-]/g, "")
    : "";

  const header = [
    "No",
    "Nama Tamu",
    "Undangan",
    "Kehadiran",
    "Jumlah Tamu",
    "Ucapan",
    "Tanggal RSVP",
  ].join(",");

  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        // UTF-8 BOM (\uFEFF) ensures Excel opens the file with correct encoding.
        controller.enqueue(encoder.encode("\uFEFF" + header + "\r\n"));

        let cursorId: string | undefined;
        let rowNumber = 0;

        while (true) {
          // Security: scope to the logged-in admin's own invitations only.
          const batch = await prisma.rsvp.findMany({
            where: {
              ...(invitationId ? { invitationId } : {}),
              invitation: { ownerId: userId },
            },
            select: {
              id: true,
              guestName: true,
              attendance: true,
              partySize: true,
              message: true,
              createdAt: true,
              invitation: { select: { title: true } },
            },
            orderBy: [{ createdAt: "desc" }, { id: "desc" }],
            take: BATCH_SIZE,
            ...(cursorId ? { cursor: { id: cursorId }, skip: 1 } : {}),
          });

          if (batch.length === 0) break;

          const lines = batch.map((rsvp) => {
            rowNumber += 1;
            return [
              cell(rowNumber),
              cell(rsvp.guestName),
              cell(rsvp.invitation.title),
              cell(ATTENDANCE_LABEL[rsvp.attendance] ?? rsvp.attendance),
              cell(rsvp.partySize),
              cell(rsvp.message),
              cell(
                new Date(rsvp.createdAt).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }),
              ),
            ].join(",");
          });

          controller.enqueue(encoder.encode(lines.join("\r\n") + "\r\n"));

          if (batch.length < BATCH_SIZE) break;
          cursorId = batch[batch.length - 1]!.id;
        }

        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });

  const filename = `rsvp-${safeInvitationSlug ? `${safeInvitationSlug}-` : ""}${Date.now()}.csv`;

  return new Response(stream, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
