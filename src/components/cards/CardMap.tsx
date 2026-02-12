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

export function CardMap({ card, isEditing, compact, onDelete, onUpdate }: Props) {
  const location = card.location ?? "";

  return (
    <div
      className={cn(
        "relative flex h-full min-w-0 flex-col rounded-2xl border border-border/60 bg-white shadow-sm dark:bg-card",
        compact && "rounded-xl"
      )}
    >
      {isEditing && onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className={cn(
            "absolute z-10 rounded p-0.5 text-muted-foreground opacity-0 transition-opacity hover:bg-muted hover:text-foreground [div:hover>&]:opacity-100",
            compact ? "right-1 top-1" : "right-2 top-2"
          )}
          aria-label="Delete"
        >
          <Trash2 className={compact ? "size-3" : "size-3.5"} />
        </button>
      )}

      {/* Title area */}
      <div className={cn(compact ? "px-2 pt-2" : "px-4 pt-4")}>
        {isEditing ? (
          <Input
            placeholder="Add a title..."
            value={card.title ?? ""}
            onChange={(e) => onUpdate?.({ title: e.target.value })}
            className={cn(
              "min-w-0 border-0 bg-transparent p-0 font-semibold shadow-none placeholder:text-muted-foreground/40 focus-visible:ring-0",
              compact ? "text-sm" : "text-base"
            )}
          />
        ) : (
          card.title && (
            <p className={cn("truncate font-semibold text-foreground", compact ? "text-sm" : "text-base")}>
              {card.title}
            </p>
          )
        )}
      </div>

      {/* Map placeholder */}
      <div
        className={cn(
          "flex flex-1 min-w-0 items-center justify-center rounded-xl border border-border/40 bg-muted/30",
          compact ? "mx-2 mt-1" : "mx-4 mt-2"
        )}
      >
        {/* Empty map area */}
      </div>

      {/* Location label */}
      <div className={cn(compact ? "px-2 pb-2 pt-1" : "px-4 pb-3 pt-2")}>
        {isEditing ? (
          <Input
            placeholder="Berlin, Germany"
            value={location}
            onChange={(e) => onUpdate?.({ location: e.target.value })}
            onBlur={(e) => onUpdate?.({ location: e.target.value })}
            className={cn(
              "min-w-0 border-0 bg-transparent p-0 shadow-none placeholder:text-muted-foreground/50 focus-visible:ring-0",
              compact ? "h-6 text-xs" : "h-8 text-sm"
            )}
          />
        ) : (
          <span className={cn("truncate text-foreground block", compact ? "text-xs" : "text-sm")}>
            {location || "Add location..."}
          </span>
        )}
      </div>
    </div>
  );
}
