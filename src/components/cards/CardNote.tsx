"use client";

import type { CardRecord } from "@/types/card";
import { Textarea } from "@/components/ui/textarea";
import { Trash2 } from "lucide-react";
import { useState, useEffect } from "react";

type Props = {
  card: CardRecord;
  isEditing?: boolean;
  onDelete?: () => void;
  onUpdate?: (data: Partial<CardRecord>) => void;
};

export function CardNote({ card, isEditing, onDelete, onUpdate }: Props) {
  const [content, setContent] = useState(card.content ?? "");

  useEffect(() => {
    setContent(card.content ?? "");
  }, [card.content]);

  function handleBlur() {
    if (onUpdate && content !== (card.content ?? "")) {
      onUpdate({ content });
    }
  }

  return (
    <div className="relative flex h-full flex-col rounded-2xl border border-border/60 bg-white p-4 shadow-sm dark:bg-card">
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
      {isEditing ? (
        <Textarea
          placeholder="Add note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onBlur={handleBlur}
          className="min-h-[100px] flex-1 resize-none border-0 bg-transparent p-0 text-sm shadow-none placeholder:text-muted-foreground/50 focus-visible:ring-0"
        />
      ) : (
        <p className="whitespace-pre-wrap text-sm text-muted-foreground">
          {card.content || "Add note..."}
        </p>
      )}
    </div>
  );
}
