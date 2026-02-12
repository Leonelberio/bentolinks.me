"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Link2,
  ImageIcon,
  MessageSquareQuote,
  MapPin,
  Mail,
  Monitor,
  Smartphone,
} from "lucide-react";
import type { CardType } from "@/generated/prisma/enums";

type ToolbarBottomProps = {
  onAddCard: (
    type: CardType,
    payload?: { url?: string; title?: string }
  ) => void;
  onShare: () => void;
  username: string | null;
  shareCopied?: boolean;
  previewMode?: "desktop" | "mobile";
  onPreviewModeChange?: (mode: "desktop" | "mobile") => void;
};

const ADD_CARD_BUTTONS: {
  type: CardType;
  icon: React.ReactNode;
  label: string;
}[] = [
  {
    type: "SOCIAL_LINK",
    icon: <Link2 className="size-4 shrink-0 sm:size-4" />,
    label: "Add link",
  },
  {
    type: "IMAGE",
    icon: <ImageIcon className="size-4 shrink-0 sm:size-4" />,
    label: "Add image",
  },
  {
    type: "NOTE",
    icon: <MessageSquareQuote className="size-4 shrink-0 sm:size-4" />,
    label: "Add note",
  },
  { type: "MAP", icon: <MapPin className="size-4 shrink-0 sm:size-4" />, label: "Add map" },
  {
    type: "TITLE",
    icon: <Mail className="size-4 shrink-0 sm:size-4" />,
    label: "Add title",
  },
];

export function ToolbarBottom({
  onAddCard,
  onShare,
  shareCopied,
  previewMode = "desktop",
  onPreviewModeChange,
}: ToolbarBottomProps) {
  const [linkInput, setLinkInput] = useState("");

  function handlePaste() {
    navigator.clipboard.readText().then((text) => setLinkInput(text));
  }

  function handleAddLink() {
    const url = linkInput.trim();
    if (url) {
      onAddCard("SOCIAL_LINK", { url });
      setLinkInput("");
    }
  }

  return (
    <div className="px-4 pb-4">
      <div className="mx-auto max-w-4xl">
        {/* Link input bar */}
        <div className="mb-3 flex items-center gap-2">
          <div className="relative flex-1 max-w-sm">
            <Input
              placeholder="Enter Link"
              value={linkInput}
              onChange={(e) => setLinkInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddLink()}
              className="h-10 rounded-xl border-border bg-white pr-16 shadow-sm dark:bg-card"
            />
            <button
              type="button"
              onClick={handlePaste}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md border border-border bg-white px-3 py-1 text-xs font-medium text-foreground shadow-sm hover:bg-muted dark:bg-card"
            >
              Paste
            </button>
          </div>
        </div>

        {/* Main toolbar - scroll on small screens, touch-friendly targets */}
        <div className="flex items-center gap-1 overflow-x-auto rounded-2xl border border-border/60 bg-white/95 px-2 py-2 shadow-lg backdrop-blur sm:gap-2 sm:overflow-visible sm:px-3 dark:bg-card/95">
          {/* Share button */}
          <button
            type="button"
            onClick={onShare}
            className="inline-flex h-10 min-h-10 min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-emerald-500 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600 sm:h-9 sm:min-h-0 sm:min-w-0"
          >
            {shareCopied ? "Copied!" : "Share my MyLinks"}
          </button>

          {/* Separator */}
          <div className="mx-0.5 h-6 w-px shrink-0 bg-border sm:mx-1" />

          {/* Add card type buttons - 44px min touch target on mobile */}
          {ADD_CARD_BUTTONS.map(({ type, icon, label }) => (
            <button
              key={type}
              type="button"
              onClick={() => onAddCard(type)}
              title={label}
              className="inline-flex size-10 min-w-10 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:size-8 sm:min-w-0"
            >
              {icon}
            </button>
          ))}

          {/* Separator */}
          <div className="mx-0.5 h-6 w-px shrink-0 bg-border sm:mx-1" />

          {/* Preview mode toggles */}
          <button
            type="button"
            onClick={() => onPreviewModeChange?.("desktop")}
            className={`inline-flex size-10 min-w-10 shrink-0 items-center justify-center rounded-lg transition-colors sm:size-8 sm:min-w-0 ${
              previewMode === "desktop"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
            title="Desktop preview"
          >
            <Monitor className="size-4 shrink-0" />
          </button>
          <button
            type="button"
            onClick={() => onPreviewModeChange?.("mobile")}
            className={`inline-flex size-10 min-w-10 shrink-0 items-center justify-center rounded-lg transition-colors sm:size-8 sm:min-w-0 ${
              previewMode === "mobile"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
            title="Mobile preview"
          >
            <Smartphone className="size-4 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
