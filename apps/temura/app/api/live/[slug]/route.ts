import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  const inv = await prisma.invitation.findUnique({
    where: { slug },
    select: {
      id: true,
      tierId: true,
      status: true,
      groomName: true,
      brideName: true,
      eventDate: true,
      venueName: true,
      rsvps: {
        where: { isPublic: true, message: { not: null } },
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

  if (!inv || inv.status !== "PUBLISHED" || inv.tierId < 4) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(
    {
      groomName: inv.groomName,
      brideName: inv.brideName,
      eventDate: inv.eventDate,
      venueName: inv.venueName,
      messages: inv.rsvps,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=5, stale-while-revalidate=10",
      },
    },
  );
}
