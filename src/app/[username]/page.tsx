import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil } from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { normalizeTheme } from "@/lib/theme";
import { ProfileSidebarPublic } from "./ProfileSidebarPublic";
import { GridPublic } from "./GridPublic";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ username: string }> };

export async function generateMetadata({ params }: Props) {
  const { username } = await params;
  const user = await prisma.user.findUnique({
    where: { username: username.toLowerCase() },
    select: { name: true, bio: true },
  });
  if (!user) return { title: "Not found" };
  return {
    title: `${user.name ?? username} | MyLinks`,
    description:
      user.bio ?? `View ${user.name ?? username}'s MyLinks profile`,
  };
}

export default async function ProfilePage({ params }: Props) {
  const { username } = await params;
  const user = await prisma.user.findUnique({
    where: { username: username.toLowerCase() },
    select: {
      id: true,
      name: true,
      username: true,
      image: true,
      bio: true,
      theme: true,
    },
  });
  if (!user) notFound();

  const themeClass = user.theme ? `theme-${normalizeTheme(user.theme)}` : "";

  const session = await auth();
  const currentUsername = (session?.user as { username?: string } | undefined)?.username;
  const isOwner = !!session?.user && currentUsername?.toLowerCase() === user.username.toLowerCase();

  const cards = await prisma.card.findMany({
    where: { userId: user.id },
    orderBy: [{ gridY: "asc" }, { gridX: "asc" }],
  });

  const cardRecords = cards.map((c) => ({
    id: c.id,
    userId: c.userId,
    type: c.type,
    gridX: c.gridX,
    gridY: c.gridY,
    gridW: c.gridW,
    gridH: c.gridH,
    title: c.title,
    content: c.content,
    url: c.url,
    platform: c.platform,
    location: c.location,
    latitude: c.latitude,
    longitude: c.longitude,
    createdAt: c.createdAt.toISOString(),
    updatedAt: c.updatedAt.toISOString(),
  }));

  return (
    <div className={cn("min-h-screen bg-muted/20", themeClass)}>
      {/* Top banner */}
      <div className="relative flex items-center justify-center gap-4 bg-violet-500 py-2 pr-4 text-sm font-medium text-white">
        <span>{user.name ?? user.username}&apos;s MyLinks</span>
        {isOwner && (
          <Link
            href="/dashboard"
            className="absolute right-4 flex items-center gap-1.5 rounded-md bg-white/20 px-2.5 py-1 font-medium text-white hover:bg-white/30"
            title="Edit page"
          >
            <Pencil className="size-4" />
            Edit
          </Link>
        )}
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 md:flex-row">
        <ProfileSidebarPublic
          name={user.name}
          username={user.username}
          image={user.image}
          bio={user.bio}
        />
        <div className="min-w-0 flex-1">
          <GridPublic cards={cardRecords} />
        </div>
      </div>
    </div>
  );
}
