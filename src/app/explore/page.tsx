import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { UserPreviewCard } from "@/components/explore/UserPreviewCard";

export const metadata: Metadata = {
  title: "Explore | MyLinks",
  description: "Discover creative MyLinks profiles and get inspired.",
};

export default async function ExplorePage() {
  const users = await prisma.user.findMany({
    where: {
      cards: { some: {} },
    },
    select: {
      id: true,
      name: true,
      username: true,
      image: true,
      bio: true,
      theme: true,
      cards: {
        take: 6,
        orderBy: [{ gridY: "asc" }, { gridX: "asc" }],
        select: {
          type: true,
          platform: true,
          url: true,
          title: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-card/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-foreground"
          >
            MyLinks
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-full bg-foreground px-4 py-1.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Get inspired by the most creative MyLinks.
        </h1>
        <p className="mt-2 text-muted-foreground">
          Discover how people organize and share their links.
        </p>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        {users.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-lg font-medium text-muted-foreground">
              No profiles yet.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Be the first to{" "}
              <Link href="/signup" className="text-primary underline">
                create your MyLinks
              </Link>
              !
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {users.map((user) => (
              <UserPreviewCard
                key={user.id}
                name={user.name}
                username={user.username}
                image={user.image}
                bio={user.bio}
                theme={user.theme}
                cards={user.cards}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
