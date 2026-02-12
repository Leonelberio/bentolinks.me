"use client";

import { useCallback, useRef, useState } from "react";
import { signOut } from "next-auth/react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { GridEditor } from "@/components/dashboard/GridEditor";
import { ToolbarBottom } from "@/components/dashboard/ToolbarBottom";
import { ProfileSidebar } from "@/components/dashboard/ProfileSidebar";
import type { CardRecord } from "@/types/card";
import type { CardType } from "@/generated/prisma/enums";
import { Settings, Eye } from "lucide-react";

async function fetchProfile() {
  const res = await fetch("/api/profile");
  if (!res.ok) throw new Error("Failed to fetch profile");
  return res.json();
}

async function fetchCards() {
  const res = await fetch("/api/cards");
  if (!res.ok) throw new Error("Failed to fetch cards");
  return res.json();
}

export function DashboardClient() {
  const queryClient = useQueryClient();
  const layoutTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [shareCopied, setShareCopied] = useState(false);

  const { data: profile } = useQuery({
    queryKey: ["profile"],
    queryFn: fetchProfile,
  });

  const { data: cards = [], isLoading } = useQuery({
    queryKey: ["cards"],
    queryFn: fetchCards,
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (data: {
      name?: string;
      username?: string;
      bio?: string;
    }) => {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update profile");
      return res.json();
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["profile"] }),
  });

  const addCardMutation = useMutation({
    mutationFn: async ({
      type,
      url,
      title,
      gridY,
    }: {
      type: CardType;
      url?: string;
      title?: string;
      gridY?: number;
    }) => {
      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          gridX: 0,
          gridY: gridY ?? cards.length,
          gridW: type === "TITLE" ? 4 : 1,
          gridH: type === "NOTE" || type === "MAP" ? 2 : 1,
          url: url || null,
          title: title || null,
        }),
      });
      if (!res.ok) throw new Error("Failed to add card");
      return res.json();
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["cards"] }),
  });

  const updateCardMutation = useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CardRecord>;
    }) => {
      const res = await fetch(`/api/cards/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update card");
      return res.json();
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["cards"] }),
  });

  const deleteCardMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/cards/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete card");
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["cards"] }),
  });

  const handleLayoutChange = useCallback(
    (
      layouts: { i: string; x: number; y: number; w: number; h: number }[]
    ) => {
      if (layoutTimeoutRef.current) clearTimeout(layoutTimeoutRef.current);
      layoutTimeoutRef.current = setTimeout(() => {
        layouts.forEach(({ i, x, y, w, h }) => {
          updateCardMutation.mutate({
            id: i,
            data: { gridX: x, gridY: y, gridW: w, gridH: h },
          });
        });
      }, 400);
    },
    [updateCardMutation]
  );

  const handleAddCard = useCallback(
    (type: CardType, payload?: { url?: string; title?: string }) => {
      addCardMutation.mutate({
        type,
        url: payload?.url,
        title: payload?.title,
        gridY: cards.length,
      });
    },
    [addCardMutation, cards.length]
  );

  const handleShare = useCallback(() => {
    const base =
      typeof window !== "undefined" ? window.location.origin : "";
    const path = profile?.username ? `/${profile.username}` : "/";
    const url = `${base}${path}`;
    navigator.clipboard.writeText(url);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  }, [profile?.username]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/20 pb-32">
      {/* Top bar - subtle, matches Bento */}
      <header className="sticky top-0 z-40 border-b border-border/40 bg-white/90 backdrop-blur dark:bg-background/90">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-4">
          <span className="text-lg font-bold tracking-tight">MyLinks</span>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* Main content */}
      <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8">
        {/* Left - Profile */}
        <ProfileSidebar
          profile={profile ?? null}
          onUpdate={(data) => updateProfileMutation.mutate(data)}
        />

        {/* Right - Grid */}
        <div className="min-w-0 flex-1">
          <GridEditor
            cards={cards}
            onLayoutChange={handleLayoutChange}
            onDeleteCard={(id) => deleteCardMutation.mutate(id)}
            onUpdateCard={(id, data) =>
              updateCardMutation.mutate({ id, data })
            }
          />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/40 bg-white/95 pt-2 backdrop-blur dark:bg-card/95">
        {/* Stats row */}
        <div className="mx-auto flex h-8 max-w-4xl items-center gap-3 px-4">
          <button
            type="button"
            className="text-muted-foreground hover:text-foreground"
            title="Settings"
          >
            <Settings className="size-4" />
          </button>
          <button
            type="button"
            className="text-muted-foreground hover:text-foreground"
            title="Analytics"
          >
            <Eye className="size-4" />
          </button>
          <span className="text-xs text-muted-foreground">
            No Views Yesterday
          </span>
        </div>

        {/* Toolbar */}
        <ToolbarBottom
          onAddCard={handleAddCard}
          onShare={handleShare}
          username={profile?.username ?? null}
          shareCopied={shareCopied}
        />
      </div>
    </div>
  );
}
