"use client";

import type { CardRecord } from "@/types/card";
import { CardSocialLink } from "./CardSocialLink";
import { CardNote } from "./CardNote";
import { CardMap } from "./CardMap";
import { CardImage } from "./CardImage";
import { CardTitle } from "./CardTitle";

type CardRendererProps = {
  card: CardRecord;
  isEditing?: boolean;
  compact?: boolean;
  onDelete?: (id: string) => void;
  onUpdate?: (id: string, data: Partial<CardRecord>) => void;
};

export function CardRenderer({
  card,
  isEditing = false,
  compact = false,
  onDelete,
  onUpdate,
}: CardRendererProps) {
  const common = {
    isEditing,
    compact,
    onDelete: onDelete ? () => onDelete(card.id) : undefined,
    onUpdate: onUpdate
      ? (data: Partial<CardRecord>) => onUpdate(card.id, data)
      : undefined,
  };

  switch (card.type) {
    case "SOCIAL_LINK":
      return (
        <CardSocialLink
          card={card}
          {...common}
        />
      );
    case "NOTE":
      return <CardNote card={card} {...common} />;
    case "MAP":
      return <CardMap card={card} {...common} />;
    case "IMAGE":
      return <CardImage card={card} {...common} />;
    case "TITLE":
      return <CardTitle card={card} {...common} />;
    default:
      return (
        <div className="flex h-full items-center justify-center rounded-lg border bg-muted/50 p-4 text-sm text-muted-foreground">
          Unknown card type
        </div>
      );
  }
}
