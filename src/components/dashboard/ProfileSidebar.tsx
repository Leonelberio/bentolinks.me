"use client";

import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { THEME_OPTIONS, normalizeTheme, type ThemeId } from "@/lib/theme";

type Profile = {
  id: string;
  name: string | null;
  username: string | null;
  email: string | null;
  image: string | null;
  bio: string | null;
  theme: string | null;
};

type ProfileSidebarProps = {
  profile: Profile | null;
  onUpdate: (data: { name?: string; username?: string; bio?: string; theme?: string }) => void;
};

export function ProfileSidebar({ profile, onUpdate }: ProfileSidebarProps) {
  const [name, setName] = useState(profile?.name ?? "");
  const [username, setUsername] = useState(profile?.username ?? "");
  const [bio, setBio] = useState(profile?.bio ?? "");
  const [theme, setTheme] = useState<ThemeId>(normalizeTheme(profile?.theme));

  useEffect(() => {
    if (profile) {
      setName(profile.name ?? "");
      setUsername(profile.username ?? "");
      setBio(profile.bio ?? "");
      setTheme(normalizeTheme(profile.theme));
    }
  }, [profile]);

  function handleSave() {
    onUpdate({
      name: name.trim() || undefined,
      username: username.trim() || undefined,
      bio: bio.trim() || undefined,
    });
  }

  function handleThemeChange(value: ThemeId) {
    setTheme(value);
    onUpdate({ theme: value });
  }

  if (!profile) return null;

  return (
    <aside className="w-64 shrink-0 space-y-5">
      {/* Avatar with colored ring */}
      <Avatar className="size-28 ring-4 ring-orange-400 ring-offset-2">
        <AvatarImage
          src={profile.image ?? undefined}
          alt={profile.name ?? "Avatar"}
        />
        <AvatarFallback className="text-3xl font-bold bg-orange-400 text-white">
          {(profile.name ?? profile.email ?? "?").slice(0, 1).toUpperCase()}
        </AvatarFallback>
      </Avatar>

      {/* Name - editable, large */}
      <div>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={handleSave}
          placeholder="Your name"
          className="h-auto border-0 bg-transparent p-0 text-2xl font-bold shadow-none placeholder:text-muted-foreground/40 focus-visible:ring-0"
        />
      </div>

      {/* Bio - editable */}
      <Textarea
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        onBlur={handleSave}
        placeholder="Add a bio..."
        rows={3}
        className="resize-none border-0 bg-transparent p-0 text-sm text-muted-foreground shadow-none placeholder:text-muted-foreground/40 focus-visible:ring-0"
      />

      {/* Username */}
      <div className="space-y-1">
        <label className="text-xs font-medium text-muted-foreground">
          Username
        </label>
        <Input
          value={username}
          onChange={(e) =>
            setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ""))
          }
          onBlur={handleSave}
          placeholder="username"
          className="h-8 text-sm"
        />
        <p className="text-xs text-muted-foreground">
          mylinks.app/{username || "username"}
        </p>
      </div>

      {/* Theme */}
      <div className="space-y-2">
        <label className="text-xs font-medium text-muted-foreground">
          Theme
        </label>
        <select
          value={theme}
          onChange={(e) => handleThemeChange(e.target.value as ThemeId)}
          className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {THEME_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label} — {opt.description}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}
