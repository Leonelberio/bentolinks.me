import { NextResponse } from "next/server";
import { createHash } from "crypto";

const SITE_ACCESS_COOKIE = "site_access";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

function getCookieValue(password: string): string {
  return createHash("sha256").update(password).digest("hex");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const password = typeof body.password === "string" ? body.password.trim() : "";
    const expectedPassword = process.env.SITE_ACCESS_PASSWORD ?? "031997";

    if (password !== expectedPassword) {
      return NextResponse.json(
        { error: "Invalid password" },
        { status: 401 }
      );
    }

    const value = getCookieValue(expectedPassword);
    const res = NextResponse.json({ success: true });
    res.cookies.set(SITE_ACCESS_COOKIE, value, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: COOKIE_MAX_AGE,
      path: "/",
    });

    return res;
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
