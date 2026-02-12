import type { Adapter } from "next-auth/adapters";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/db";

function slugFromEmail(email: string): string {
  return email
    .split("@")[0]
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "_")
    .slice(0, 30) || "user";
}

async function uniqueUsername(base: string): Promise<string> {
  let username = base;
  let n = 0;
  while (true) {
    const existing = await prisma.user.findUnique({ where: { username } });
    if (!existing) return username;
    n += 1;
    username = `${base}${n}`;
  }
}

export function BentoPrismaAdapter(): Adapter {
  const base = PrismaAdapter(prisma);
  return {
    ...base,
    createUser: async (data) => {
      const username =
        "username" in data && typeof data.username === "string"
          ? await uniqueUsername(
              data.username.toLowerCase().replace(/[^a-z0-9_]/g, "_").slice(0, 30) || "user"
            )
          : await uniqueUsername(slugFromEmail(data.email ?? "user"));
      return base.createUser!({
        ...data,
        username,
      } as Parameters<NonNullable<typeof base.createUser>>[0]) as ReturnType<
        NonNullable<typeof base.createUser>
      >;
    },
  };
}
