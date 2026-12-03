export type Kind = "method" | "thinker" | "theory";

export interface LinkRef {
  kind: Kind;
  slug: string;
}

export interface Reading {
  title: string;
  author?: string;
  year?: string;
  note?: string;
}

interface EntryBase {
  slug: string;
  summary: string;
  aliases: string[];
  tags: string[];
  related: LinkRef[];
  furtherReading: Reading[];
  pitfalls: string[];
  local?: boolean;
  updatedAt?: string;
}

export interface MethodEntry extends EntryBase {
  kind: "method";
  title: string;
  level: "入门" | "进阶";
  definition: string;
  whenToUse: string[];
  steps: { title: string; detail: string }[];
  strengths: string[];
  limits: string[];
  examples: { title: string; detail: string }[];
}

export interface ThinkerEntry extends EntryBase {
  kind: "thinker";
  name: string;
  originalName: string;
  years: string;
  region: string;
  oneLiner: string;
  biography: string;
  ideas: { title: string; detail: string }[];
  works: Reading[];
  influence: string;
}

export interface TheoryEntry extends EntryBase {
  kind: "theory";
  title: string;
  claims: string[];
  context: string;
  concepts: { title: string; detail: string }[];
  critiques: string[];
}

export type Entry = MethodEntry | ThinkerEntry | TheoryEntry;

export interface PathStep {
  label: string;
  note: string;
  ref: LinkRef;
}

export interface LearningPath {
  slug: string;
  title: string;
  audience: string;
  summary: string;
  steps: PathStep[];
}

export function entryTitle(entry: Entry): string {
  return entry.kind === "thinker" ? entry.name : entry.title;
}

export function entryKey(kind: Kind, slug: string): string {
  return `${kind}:${slug}`;
}
