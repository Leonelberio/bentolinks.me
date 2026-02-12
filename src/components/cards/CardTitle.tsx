"use client";

import type { CardRecord } from "@/types/card";
import { Input } from "@/components/ui/input";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  card: CardRecord;
  isEditing?: boolean;
  compact?: boolean;
  onDelete?: () => void;
  onUpdate?: (data: Partial<CardRecord>) => void;
};

export function CardTitle({ card, isEditing, compact, onDelete, onUpdate }: Props) {
  return (
    <div
      className={cn(
        "relative flex h-full min-w-0 items-center rounded-2xl border border-border/60 bg-white shadow-sm dark:bg-card",
        compact ? "rounded-xl px-2" : "px-4",
        isEditing && onDelete && (compact ? "pl-7" : "pl-10")
      )}
    >
      {isEditing && onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className={cn("absolute top-1/2 z-10 -translate-y-1/2 rounded p-0.5 text-muted-foreground opacity-0 transition-opacity hover:bg-muted hover:text-foreground [div:hover>&]:opacity-100", compact ? "left-1" : "left-2")}
          aria-label="Delete"
        >
          <Trash2 className={compact ? "size-3" : "size-3.5"} />
        </button>
      )}
      {isEditing ? (
        <Input
          placeholder="Add a title..."
          value={card.title ?? ""}
          onChange={(e) => onUpdate?.({ title: e.target.value })}
          onBlur={(e) => onUpdate?.({ title: e.target.value })}
          className={cn("w-full min-w-0 border-0 bg-transparent font-semibold text-foreground shadow-none placeholder:text-muted-foreground/50 focus-visible:ring-0", compact ? "text-sm" : "text-lg")}
        />
      ) : (
        <h3 className={cn("truncate font-semibold text-foreground", compact ? "text-sm" : "text-lg")}>
          {card.title || "Add a title..."}
        </h3>
      )}
    </div>
  );
}
