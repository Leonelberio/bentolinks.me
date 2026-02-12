"use client";

import GridLayout from "react-grid-layout";
import { verticalCompactor } from "react-grid-layout/core";
import "react-grid-layout/css/styles.css";
import type { CardRecord } from "@/types/card";
import { CardRenderer } from "@/components/cards/CardRenderer";

type GridPublicProps = { cards: CardRecord[] };

export function GridPublic({ cards }: GridPublicProps) {
  const layout = cards.map((c) => ({
    i: c.id,
    x: c.gridX,
    y: c.gridY,
    w: c.gridW,
    h: c.gridH,
  }));

  return (
    <div className="rounded-2xl">
      <GridLayout
        className="layout"
        layout={layout}
        width={800}
        compactor={verticalCompactor}
        gridConfig={{
          cols: 4,
          rowHeight: 140,
          margin: [12, 12],
        }}
        dragConfig={{ enabled: false }}
        resizeConfig={{ enabled: false }}
      >
        {cards.map((card) => (
          <div key={card.id}>
            <CardRenderer card={card} isEditing={false} />
          </div>
        ))}
      </GridLayout>
    </div>
  );
}
