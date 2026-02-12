"use client";

import type { CardRecord } from "@/types/card";
import { Textarea } from "@/components/ui/textarea";
import { Trash2 } from "lucide-react";
import { useState, useEffect } from "react";

type Props = {
  card: CardRecord;
  isEditing?: boolean;
  compact?: boolean;
  onDelete?: () => void;
  onUpdate?: (data: Partial<CardRecord>) => void;
};

export function CardNote({ card, isEditing, compact, onDelete, onUpdate }: Props) {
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
    <div
      className={`relative flex h-full min-w-0 flex-col rounded-2xl border border-border/60 bg-white shadow-sm dark:bg-card ${compact ? "rounded-xl p-2" : "p-4"}`}
    >
      {isEditing && onDelete && (
        <button
          type="button"
          onClick={onDelete}
          className={`absolute z-10 rounded p-0.5 text-muted-foreground opacity-0 transition-opacity hover:bg-muted hover:text-foreground [div:hover>&]:opacity-100 ${compact ? "right-1 top-1" : "right-2 top-2"}`}
          aria-label="Delete"
        >
          <Trash2 className={compact ? "size-3" : "size-3.5"} />
        </button>
      )}
      {isEditing ? (
        <Textarea
          placeholder="Add note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onBlur={handleBlur}
          className={`min-w-0 flex-1 resize-none border-0 bg-transparent p-0 shadow-none placeholder:text-muted-foreground/50 focus-visible:ring-0 ${compact ? "min-h-[60px] text-xs" : "min-h-[100px] text-sm"}`}
        />
      ) : (
        <p className={`min-w-0 whitespace-pre-wrap text-muted-foreground line-clamp-6 ${compact ? "text-xs" : "text-sm"}`}>
          {card.content || "Add note..."}
        </p>
      )}
    </div>
  );
}
