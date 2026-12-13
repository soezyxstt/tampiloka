import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const checkInSchema = z.object({
  token: z
    .string()
    .trim()
    .regex(/^[a-f0-9]{32}$/i, "Token tidak valid."),
});

function isPrismaUniqueViolation(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code?: unknown }).code === "P2002"
  );
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = checkInSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Token tidak valid." }, { status: 400 });
  }

  const { token } = parsed.data;

  const rsvp = await prisma.rsvp.findUnique({
    where: { qrCodeToken: token },
    include: {
      invitation: {
        select: {
          title: true,
          groomName: true,
          brideName: true,
          ownerId: true,
          tierId: true,
        },
      },
      checkIn: true,
    },
  });

  if (!rsvp) {
    return NextResponse.json(
      { error: "QR tidak dikenali. Pastikan Anda men-scan kode yang benar." },
      { status: 404 },
    );
  }

  // Ensure the scanning admin owns this invitation
  if (rsvp.invitation.ownerId !== session.user.id) {
    return NextResponse.json(
      { error: "Anda tidak memiliki akses ke undangan ini." },
      { status: 403 },
    );
  }

  let alreadyCheckedIn = !!rsvp.checkIn;
  let checkedInAt = rsvp.checkIn?.checkedInAt;

  if (!alreadyCheckedIn) {
    try {
      const created = await prisma.guestCheckIn.create({
        data: { rsvpId: rsvp.id },
      });
      checkedInAt = created.checkedInAt;
    } catch (err) {
      if (isPrismaUniqueViolation(err)) {
        alreadyCheckedIn = true;
        const existing = await prisma.guestCheckIn.findUnique({
          where: { rsvpId: rsvp.id },
          select: { checkedInAt: true },
        });
        checkedInAt = existing?.checkedInAt ?? new Date();
      } else {
        throw err;
      }
    }
  }

  return NextResponse.json({
    success: true,
    alreadyCheckedIn,
    guest: {
      name: rsvp.guestName,
      attendance: rsvp.attendance,
      partySize: rsvp.partySize,
      message: rsvp.message,
    },
    invitation: {
      title: rsvp.invitation.title,
      coupleName: `${rsvp.invitation.groomName} & ${rsvp.invitation.brideName}`,
    },
    checkedInAt: checkedInAt ?? new Date(),
  });
}
