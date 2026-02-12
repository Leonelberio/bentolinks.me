import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  try {
    const body = await request.json();
    const card = await prisma.card.findFirst({
      where: { id, userId: session.user.id },
    });
    if (!card) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    const updated = await prisma.card.update({
      where: { id },
      data: {
        ...(body.gridX !== undefined && { gridX: body.gridX }),
        ...(body.gridY !== undefined && { gridY: body.gridY }),
        ...(body.gridW !== undefined && { gridW: body.gridW }),
        ...(body.gridH !== undefined && { gridH: body.gridH }),
        ...(body.title !== undefined && { title: body.title }),
        ...(body.content !== undefined && { content: body.content }),
        ...(body.url !== undefined && { url: body.url }),
        ...(body.platform !== undefined && { platform: body.platform }),
        ...(body.location !== undefined && { location: body.location }),
        ...(body.latitude !== undefined && { latitude: body.latitude }),
        ...(body.longitude !== undefined && { longitude: body.longitude }),
      },
    });
    return NextResponse.json(updated);
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to update card" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const card = await prisma.card.findFirst({
    where: { id, userId: session.user.id },
  });
  if (!card) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  await prisma.card.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
