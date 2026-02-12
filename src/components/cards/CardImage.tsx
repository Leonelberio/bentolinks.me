"use client";

import type { CardRecord } from "@/types/card";
import Image from "next/image";
import { Trash2 } from "lucide-react";

type Props = {
  card: CardRecord;
  isEditing?: boolean;
  onDelete?: () => void;
  onUpdate?: (data: Partial<CardRecord>) => void;
};

export function CardImage({ card, isEditing, onDelete }: Props) {
  const src = card.content ?? card.url;

  return (
    <div className="relative h-full overflow-hidden rounded-2xl border border-border/60 bg-white shadow-sm dark:bg-card">
      {isEditing && onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className="absolute right-2 top-2 z-10 rounded-md bg-black/30 p-1 text-white backdrop-blur-sm hover:bg-black/50"
          aria-label="Delete"
        >
          <Trash2 className="size-3.5" />
        </button>
      )}
      {src ? (
        <div className="relative h-full min-h-[120px] w-full">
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
        <div className="flex min-h-[120px] items-center justify-center text-sm text-muted-foreground/50">
          Add image
        </div>
      )}
    </div>
  );
}
