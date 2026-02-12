import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      username: true,
      email: true,
      image: true,
      bio: true,
      theme: true,
    },
  });
  if (!user) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(user);
}

export async function PUT(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { name, username, bio, image, theme } = body as {
      name?: string;
      username?: string;
      bio?: string;
      image?: string;
      theme?: string;
    };
    const data: { name?: string | null; username?: string; bio?: string | null; image?: string | null; theme?: string | null } = {};
    if (name !== undefined) data.name = name?.trim() || null;
    if (bio !== undefined) data.bio = bio?.trim() || null;
    if (image !== undefined) data.image = image || null;
    if (theme !== undefined) {
      const valid = ["default", "ocean", "forest", "warm", "soft", "sharp"].includes(theme);
      data.theme = valid ? theme : "default";
    }
    if (username !== undefined) {
      const slug = String(username).trim().toLowerCase().replace(/[^a-z0-9_]/g, "_").slice(0, 30) || "user";
      const existing = await prisma.user.findFirst({
        where: { username: slug, id: { not: session.user.id } },
      });
      if (existing) {
        return NextResponse.json(
          { error: "Username already taken" },
          { status: 400 }
        );
      }
      data.username = slug;
    }
    const updated = await prisma.user.update({
      where: { id: session.user.id },
      data,
    });
    return NextResponse.json({
      id: updated.id,
      name: updated.name,
      username: updated.username,
      email: updated.email,
      image: updated.image,
      bio: updated.bio,
      theme: updated.theme,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}
