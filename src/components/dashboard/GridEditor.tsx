"use client";

import { useCallback } from "react";
import { GripVertical } from "lucide-react";
import GridLayout from "react-grid-layout";
import { verticalCompactor } from "react-grid-layout/core";
import { cn } from "@/lib/utils";
import "react-grid-layout/css/styles.css";
import type { CardRecord } from "@/types/card";
import { CardRenderer } from "@/components/cards/CardRenderer";

type GridEditorProps = {
  cards: CardRecord[];
  previewMode?: "desktop" | "mobile";
  onLayoutChange: (
    layouts: { i: string; x: number; y: number; w: number; h: number }[]
  ) => void;
  onDeleteCard: (id: string) => void;
  onUpdateCard: (id: string, data: Partial<CardRecord>) => void;
};

const MOBILE_WIDTH = 380;
const DESKTOP_WIDTH = 800;

export function GridEditor({
  cards,
  previewMode = "desktop",
  onLayoutChange,
  onDeleteCard,
  onUpdateCard,
}: GridEditorProps) {
  const isMobilePreview = previewMode === "mobile";
  const gridWidth = isMobilePreview ? MOBILE_WIDTH : DESKTOP_WIDTH;
  const cols = isMobilePreview ? 2 : 4;

  const layout = cards.map((c) => ({
    i: c.id,
    x: c.gridX,
    y: c.gridY,
    w: c.gridW,
    h: c.gridH,
  }));

  const handleLayoutChange = useCallback(
    (
      newLayout: readonly {
        i: string;
        x: number;
        y: number;
        w: number;
        h: number;
      }[]
    ) => {
      onLayoutChange(
        newLayout.map(({ i, x, y, w, h }) => ({ i, x, y, w, h }))
      );
    },
    [onLayoutChange]
  );

  return (
    <div
      className={cn(
        "rounded-2xl bg-muted/30 p-3",
        isMobilePreview && "mx-auto max-w-[380px] border border-border/50 shadow-inner"
      )}
    >
      <GridLayout
        className="layout"
        layout={layout}
        onLayoutChange={handleLayoutChange}
        width={gridWidth}
        compactor={verticalCompactor}
        gridConfig={{
          cols,
          rowHeight: isMobilePreview ? 100 : 140,
          margin: isMobilePreview ? [8, 8] : [12, 12],
        }}
        dragConfig={{ enabled: true, handle: ".grid-drag-handle" }}
        resizeConfig={{ enabled: true }}
      >
        {cards.map((card) => (
          <div key={card.id} className="group relative flex h-full flex-col">
            <div
              className="grid-drag-handle absolute right-6 top-1 z-10 flex min-h-10 min-w-10 cursor-grab items-center justify-center rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground active:cursor-grabbing sm:right-8 sm:min-h-0 sm:min-w-0 sm:p-1"
              title="Drag to move"
            >
              <GripVertical className="size-4 shrink-0 sm:size-4" />
            </div>
            <CardRenderer
              card={card}
              isEditing
              compact={isMobilePreview}
              onDelete={onDeleteCard}
              onUpdate={onUpdateCard}
            />
          </div>
        ))}
      </GridLayout>
    </div>
  );
}
