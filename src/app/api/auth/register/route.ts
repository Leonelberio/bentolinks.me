import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, name, username } = body as {
      email?: string;
      password?: string;
      name?: string;
      username?: string;
    };
    if (!email || !password || !username?.trim()) {
      return NextResponse.json(
        { error: "Email, username, and password are required" },
        { status: 400 }
      );
    }
    const existing = await prisma.user.findFirst({
      where: {
        OR: [
          { email: email.toLowerCase().trim() },
          { username: username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "_") },
        ],
      },
    });
    if (existing) {
      return NextResponse.json(
        { error: "Email or username already in use" },
        { status: 400 }
      );
    }
    const hashed = await bcrypt.hash(password, 12);
    const slug = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, "_").slice(0, 30) || "user";
    let uniqueSlug = slug;
    let n = 0;
    while (await prisma.user.findUnique({ where: { username: uniqueSlug } })) {
      n += 1;
      uniqueSlug = `${slug}${n}`;
    }
    await prisma.user.create({
      data: {
        email: email.toLowerCase().trim(),
        password: hashed,
        name: name?.trim() || null,
        username: uniqueSlug,
      },
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Registration failed" },
      { status: 500 }
    );
  }
}
