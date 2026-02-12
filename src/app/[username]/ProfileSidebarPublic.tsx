import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type Props = {
  name: string | null;
  username: string;
  image: string | null;
  bio: string | null;
};

export function ProfileSidebarPublic({ name, username, image, bio }: Props) {
  return (
    <aside className="w-full shrink-0 md:w-64">
      {/* Avatar with colored ring */}
      <Avatar className="size-28 ring-4 ring-orange-400 ring-offset-2">
        <AvatarImage src={image ?? undefined} alt={name ?? "Avatar"} />
        <AvatarFallback className="bg-orange-400 text-3xl font-bold text-white">
          {(name ?? username ?? "?").slice(0, 1).toUpperCase()}
        </AvatarFallback>
      </Avatar>

      <h1 className="mt-5 text-2xl font-bold text-foreground">
        {name ?? username}
      </h1>

      {bio && (
        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
          {bio}
        </p>
      )}
    </aside>
  );
}
