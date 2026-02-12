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
import { normalizeTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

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
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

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
      theme?: string;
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
    }: {
      type: CardType;
      url?: string;
      title?: string;
    }) => {
      const w = type === "TITLE" ? 4 : 1;
      const h = type === "NOTE" || type === "MAP" ? 2 : 1;
      const cols = 4;

      // Find the bottom of the existing grid
      const bottomY = cards.reduce(
        (max, c) => Math.max(max, c.gridY + c.gridH),
        0
      );

      // Try to find a gap in the grid, scanning row by row
      let bestX = 0;
      let bestY = bottomY; // fallback: append at the bottom
      const occupied = (sx: number, sy: number, sw: number, sh: number) =>
        cards.some(
          (c) =>
            c.gridX < sx + sw &&
            c.gridX + c.gridW > sx &&
            c.gridY < sy + sh &&
            c.gridY + c.gridH > sy
        );

      let found = false;
      for (let y = 0; y <= bottomY && !found; y++) {
        for (let x = 0; x <= cols - w; x++) {
          if (!occupied(x, y, w, h)) {
            bestX = x;
            bestY = y;
            found = true;
            break;
          }
        }
      }

      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          gridX: bestX,
          gridY: bestY,
          gridW: w,
          gridH: h,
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
      });
    },
    [addCardMutation]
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

  const themeClass = profile?.theme ? `theme-${normalizeTheme(profile.theme)}` : "";

  return (
    <div className={cn("min-h-screen bg-muted/20 pb-32", themeClass)}>
      {/* Top bar - subtle, matches Bento */}
      <header className="sticky top-0 z-40 border-b border-border/40 bg-card/90 backdrop-blur">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-4 px-4">
          <div className="flex items-center gap-4">
            <span className="text-lg font-bold tracking-tight">MyLinks</span>
            <a
              href="/explore"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Explore
            </a>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              <span className="text-xs text-muted-foreground">
                The app is fully free — support if you&apos;d like
              </span>
              <a
                href="https://www.buymeacoffee.com/adagbelean9"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0"
                aria-label="Buy me a coffee"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=&slug=adagbelean9&button_colour=FFDD00&font_colour=000000&font_family=Cookie&outline_colour=000000&coffee_colour=ffffff"
                  alt="Buy me a coffee"
                  className="h-8 w-auto"
                />
              </a>
            </div>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Sign out
            </button>
          </div>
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
            previewMode={previewMode}
            onLayoutChange={handleLayoutChange}
            onDeleteCard={(id) => deleteCardMutation.mutate(id)}
            onUpdateCard={(id, data) =>
              updateCardMutation.mutate({ id, data })
            }
          />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/40 bg-card/95 pt-2 backdrop-blur">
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
          previewMode={previewMode}
          onPreviewModeChange={setPreviewMode}
        />
      </div>
    </div>
  );
}
