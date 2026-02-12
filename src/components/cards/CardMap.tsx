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

export function CardMap({ card, isEditing, onDelete, onUpdate }: Props) {
  const location = card.location ?? "";

  return (
    <div className="relative flex h-full flex-col rounded-2xl border border-border/60 bg-white shadow-sm dark:bg-card">
      {isEditing && onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="absolute right-2 top-2 z-10 rounded-md p-1 text-muted-foreground opacity-0 transition-opacity hover:bg-muted hover:text-foreground [div:hover>&]:opacity-100"
          aria-label="Delete"
        >
          <Trash2 className="size-3.5" />
        </button>
      )}

      {/* Title area */}
      <div className="px-4 pt-4">
        {isEditing ? (
          <Input
            placeholder="Add a title..."
            value={card.title ?? ""}
            onChange={(e) => onUpdate?.({ title: e.target.value })}
            className="border-0 bg-transparent p-0 text-base font-semibold shadow-none placeholder:text-muted-foreground/40 focus-visible:ring-0"
          />
        ) : (
          card.title && (
            <p className="text-base font-semibold text-foreground">
              {card.title}
            </p>
          )
        )}
      </div>

      {/* Map placeholder */}
      <div className="mx-4 mt-2 flex flex-1 items-center justify-center rounded-xl bg-muted/30 border border-border/40">
        {/* Empty map area */}
      </div>

      {/* Location label */}
      <div className="px-4 pb-3 pt-2">
        {isEditing ? (
          <Input
            placeholder="Berlin, Germany"
            value={location}
            onChange={(e) => onUpdate?.({ location: e.target.value })}
            onBlur={(e) => onUpdate?.({ location: e.target.value })}
            className="h-8 border-0 bg-transparent p-0 text-sm shadow-none placeholder:text-muted-foreground/50 focus-visible:ring-0"
          />
        ) : (
          <span className="text-sm text-foreground">
            {location || "Add location..."}
          </span>
        )}
      </div>
    </div>
  );
}
