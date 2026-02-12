"use client";

import type { CardRecord } from "@/types/card";
import { Input } from "@/components/ui/input";
import { Trash2 } from "lucide-react";

type Props = {
  card: CardRecord;
  isEditing?: boolean;
  onDelete?: () => void;
  onUpdate?: (data: Partial<CardRecord>) => void;
};

export function CardTitle({ card, isEditing, onDelete, onUpdate }: Props) {
  return (
    <div className="relative flex h-full items-center rounded-2xl border border-border/60 bg-white px-4 shadow-sm dark:bg-card">
      {isEditing && onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-md p-1 text-muted-foreground opacity-0 transition-opacity hover:bg-muted hover:text-foreground [div:hover>&]:opacity-100"
          aria-label="Delete"
        >
          <Trash2 className="size-3.5" />
        </button>
      )}
      {isEditing ? (
        <Input
          placeholder="Add a title..."
          value={card.title ?? ""}
          onChange={(e) => onUpdate?.({ title: e.target.value })}
          onBlur={(e) => onUpdate?.({ title: e.target.value })}
          className="border-0 bg-transparent text-lg font-semibold text-muted-foreground/50 shadow-none placeholder:text-muted-foreground/40 focus-visible:ring-0"
        />
      ) : (
        <h3 className="text-lg font-semibold text-foreground">
          {card.title || "Add a title..."}
        </h3>
      )}
    </div>
  );
}
