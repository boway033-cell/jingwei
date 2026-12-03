import type { Kind } from "./types";

export const KIND_LABEL: Record<Kind, string> = {
  method: "研究方法",
  thinker: "人物",
  theory: "理论",
};

export const KIND_PATH: Record<Kind, string> = {
  method: "/methods",
  thinker: "/thinkers",
  theory: "/theories",
};

export function entryPath(kind: Kind, slug: string): string {
  return `${KIND_PATH[kind]}/${slug}`;
}

export const KIND_ORDER: Kind[] = ["method", "thinker", "theory"];
