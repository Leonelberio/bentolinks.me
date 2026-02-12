import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import type { CardType } from "@/generated/prisma/enums";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const cards = await prisma.card.findMany({
    where: { userId: session.user.id },
    orderBy: [{ gridY: "asc" }, { gridX: "asc" }],
  });
  return NextResponse.json(cards);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const {
      type,
      gridX = 0,
      gridY = 0,
      gridW = 1,
      gridH = 1,
      title,
      content,
      url,
      platform,
      location,
      latitude,
      longitude,
    } = body as {
      type: CardType;
      gridX?: number;
      gridY?: number;
      gridW?: number;
      gridH?: number;
      title?: string;
      content?: string;
      url?: string;
      platform?: string;
      location?: string;
      latitude?: number;
      longitude?: number;
    };
    if (!type) {
      return NextResponse.json(
        { error: "Card type is required" },
        { status: 400 }
      );
    }
    const card = await prisma.card.create({
      data: {
        userId: session.user.id,
        type,
        gridX,
        gridY,
        gridW,
        gridH,
        title: title ?? null,
        content: content ?? null,
        url: url ?? null,
        platform: platform ?? null,
        location: location ?? null,
        latitude: latitude ?? null,
        longitude: longitude ?? null,
      },
    });
    return NextResponse.json(card);
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to create card" },
      { status: 500 }
    );
  }
}
