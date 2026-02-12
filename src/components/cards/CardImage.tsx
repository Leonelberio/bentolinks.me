"use client";

import type { CardRecord } from "@/types/card";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  card: CardRecord;
  isEditing?: boolean;
  compact?: boolean;
  onDelete?: () => void;
  onUpdate?: (data: Partial<CardRecord>) => void;
};

export function CardImage({ card, isEditing, compact, onDelete }: Props) {
  const src = card.content ?? card.url;

  return (
    <div
      className={cn(
        "relative h-full min-w-0 overflow-hidden rounded-2xl border border-border/60 bg-white shadow-sm dark:bg-card",
        compact && "rounded-xl"
      )}
    >
      {isEditing && onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className={cn(
            "absolute z-10 rounded bg-black/30 p-0.5 text-white backdrop-blur-sm hover:bg-black/50",
            compact ? "right-1 top-1" : "right-2 top-2"
          )}
          aria-label="Delete"
        >
          <Trash2 className={compact ? "size-3" : "size-3.5"} />
        </button>
      )}
      {src ? (
        <div className={cn("relative h-full w-full", compact ? "min-h-[80px]" : "min-h-[120px]")}>
          {src.startsWith("/") ? (
            <Image
              src={src}
              alt={card.title ?? "Image"}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={card.title ?? "Image"}
              className="size-full object-cover"
            />
          )}
        </div>
      ) : (
        <div
          className={cn(
            "flex w-full items-center justify-center text-muted-foreground/50",
            compact ? "min-h-[80px] text-xs" : "min-h-[120px] text-sm"
          )}
        >
          Add image
        </div>
      )}
    </div>
  );
}
