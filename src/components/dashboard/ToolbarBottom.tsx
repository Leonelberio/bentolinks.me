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
};

const ADD_CARD_BUTTONS: {
  type: CardType;
  icon: React.ReactNode;
  label: string;
}[] = [
  {
    type: "SOCIAL_LINK",
    icon: <Link2 className="size-4" />,
    label: "Add link",
  },
  {
    type: "IMAGE",
    icon: <ImageIcon className="size-4" />,
    label: "Add image",
  },
  {
    type: "NOTE",
    icon: <MessageSquareQuote className="size-4" />,
    label: "Add note",
  },
  { type: "MAP", icon: <MapPin className="size-4" />, label: "Add map" },
  {
    type: "TITLE",
    icon: <Mail className="size-4" />,
    label: "Add title",
  },
];

export function ToolbarBottom({
  onAddCard,
  onShare,
  shareCopied,
}: ToolbarBottomProps) {
  const [linkInput, setLinkInput] = useState("");
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">(
    "desktop"
  );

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

        {/* Main toolbar */}
        <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-white/95 px-3 py-2 shadow-lg backdrop-blur dark:bg-card/95">
          {/* Share button */}
          <button
            type="button"
            onClick={onShare}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-emerald-500 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-600"
          >
            {shareCopied ? "Copied!" : "Share my MyLinks"}
          </button>

          {/* Separator */}
          <div className="mx-1 h-6 w-px bg-border" />

          {/* Add card type buttons */}
          {ADD_CARD_BUTTONS.map(({ type, icon, label }) => (
            <button
              key={type}
              type="button"
              onClick={() => onAddCard(type)}
              title={label}
              className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {icon}
            </button>
          ))}

          {/* Separator */}
          <div className="mx-1 h-6 w-px bg-border" />

          {/* Preview mode toggles */}
          <button
            type="button"
            onClick={() => setPreviewMode("desktop")}
            className={`inline-flex size-8 items-center justify-center rounded-lg transition-colors ${
              previewMode === "desktop"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
            title="Desktop preview"
          >
            <Monitor className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode("mobile")}
            className={`inline-flex size-8 items-center justify-center rounded-lg transition-colors ${
              previewMode === "mobile"
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
            title="Mobile preview"
          >
            <Smartphone className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
