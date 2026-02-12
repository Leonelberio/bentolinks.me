import type { CardType } from "@/generated/prisma/enums";

export type CardRecord = {
  id: string;
  userId: string;
  type: CardType;
  gridX: number;
  gridY: number;
  gridW: number;
  gridH: number;
  title: string | null;
  content: string | null;
  url: string | null;
  platform: string | null;
  location: string | null;
  latitude: number | null;
  longitude: number | null;
  createdAt: string;
  updatedAt: string;
};

export type LayoutItem = {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
};
