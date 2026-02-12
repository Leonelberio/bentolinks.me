import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ProfileSidebarPublic } from "./ProfileSidebarPublic";
import { GridPublic } from "./GridPublic";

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
    },
  });
  if (!user) notFound();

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
    <div className="min-h-screen bg-muted/20">
      {/* Top banner */}
      <div className="bg-violet-500 py-2 text-center text-sm font-medium text-white">
        {user.name ?? user.username}&apos;s MyLinks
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
