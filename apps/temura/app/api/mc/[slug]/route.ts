import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const PRIVATE_NO_STORE = { "Cache-Control": "private, no-store" } as const;

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers: PRIVATE_NO_STORE },
    );
  }

  const { slug } = await params;
  const inv = await prisma.invitation.findUnique({
    where: { slug },
    select: {
      id: true,
      ownerId: true,
      groomName: true,
      brideName: true,
      venueName: true,
      eventDate: true,
      tierId: true,
      status: true,
      rsvps: {
        where: { isPublic: true },
        orderBy: { createdAt: "desc" },
        take: 50,
        select: {
          id: true,
          guestName: true,
          attendance: true,
          message: true,
          partySize: true,
          createdAt: true,
        },
      },
    },
  });

  if (!inv) {
    return NextResponse.json(
      { error: "Not found" },
      { status: 404, headers: PRIVATE_NO_STORE },
    );
  }

  if (inv.ownerId !== session.user.id) {
    return NextResponse.json(
      { error: "Forbidden" },
      { status: 403, headers: PRIVATE_NO_STORE },
    );
  }

  if (inv.status !== "PUBLISHED" || inv.tierId < 3) {
    return NextResponse.json(
      { error: "Not found" },
      { status: 404, headers: PRIVATE_NO_STORE },
    );
  }

  const grouped = await prisma.rsvp.groupBy({
    by: ["attendance"],
    where: { invitationId: inv.id, isPublic: true },
    _count: { _all: true },
    _sum: { partySize: true },
  });

  let totalRsvps = 0;
  let attendingRsvps = 0;
  let totalGuests = 0;
  for (const row of grouped) {
    totalRsvps += row._count._all;
    if (row.attendance === "ATTENDING") {
      attendingRsvps = row._count._all;
      totalGuests = row._sum.partySize ?? 0;
    }
  }

  return NextResponse.json(
    {
      groomName: inv.groomName,
      brideName: inv.brideName,
      venueName: inv.venueName,
      eventDate: inv.eventDate.toISOString(),
      stats: {
        totalRsvps,
        attendingRsvps,
        totalGuests,
      },
      rsvps: inv.rsvps.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
      })),
    },
    { headers: PRIVATE_NO_STORE },
  );
}
