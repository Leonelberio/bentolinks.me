"use client";

import { useCallback } from "react";
import GridLayout from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import type { CardRecord } from "@/types/card";
import { CardRenderer } from "@/components/cards/CardRenderer";

type GridEditorProps = {
  cards: CardRecord[];
  onLayoutChange: (
    layouts: { i: string; x: number; y: number; w: number; h: number }[]
  ) => void;
  onDeleteCard: (id: string) => void;
  onUpdateCard: (id: string, data: Partial<CardRecord>) => void;
};

export function GridEditor({
  cards,
  onLayoutChange,
  onDeleteCard,
  onUpdateCard,
}: GridEditorProps) {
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
    <div className="rounded-2xl bg-muted/30 p-3">
      <GridLayout
        className="layout"
        layout={layout}
        onLayoutChange={handleLayoutChange}
        width={800}
        gridConfig={{
          cols: 4,
          rowHeight: 140,
          margin: [12, 12],
        }}
        dragConfig={{ enabled: true }}
        resizeConfig={{ enabled: true }}
      >
        {cards.map((card) => (
          <div key={card.id} className="group">
            <CardRenderer
              card={card}
              isEditing
              onDelete={onDeleteCard}
              onUpdate={onUpdateCard}
            />
          </div>
        ))}
      </GridLayout>
    </div>
  );
}
