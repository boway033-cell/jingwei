import { groupForThinker } from "./content/thinker-groups";
import { entryTitle, type Entry } from "./types";

export function entryPlain(entry: Entry): string {
  const lines: string[] = [
    entryTitle(entry),
    entry.summary,
    ...entry.aliases,
    ...entry.tags,
    ...entry.pitfalls,
  ];

  if (entry.kind === "method") {
    lines.push(
      entry.definition,
      entry.level,
      ...entry.whenToUse,
      ...entry.strengths,
      ...entry.limits,
    );
    for (const step of entry.steps) lines.push(step.title, step.detail);
    for (const example of entry.examples) lines.push(example.title, example.detail);
  } else if (entry.kind === "thinker") {
    lines.push(
      entry.originalName,
      entry.years,
      entry.region,
      groupForThinker(entry.slug)?.label ?? "",
      entry.oneLiner,
      entry.biography,
      entry.influence,
    );
    for (const idea of entry.ideas) lines.push(idea.title, idea.detail);
    for (const work of entry.works) {
      lines.push(work.title, work.author ?? "", work.year ?? "", work.note ?? "");
    }
  } else {
    lines.push(entry.context, ...entry.claims, ...entry.critiques);
    for (const concept of entry.concepts) lines.push(concept.title, concept.detail);
  }

  for (const reading of entry.furtherReading) {
    lines.push(reading.title, reading.author ?? "", reading.note ?? "");
  }

  return lines.filter(Boolean).join("\n");
}

export function entryContext(entry: Entry, limit = 1400): string {
  const full = entryPlain(entry);
  if (full.length <= limit) return full;
  return `${full.slice(0, limit)}…`;
}

export function catalogLine(entry: Entry): string {
  const group = entry.kind === "thinker" ? groupForThinker(entry.slug)?.label : undefined;
  const title = group ? `${entryTitle(entry)}（${group}）` : entryTitle(entry);
  return `${entry.kind}\t${entry.slug}\t${title}\t${entry.summary}`;
}

export function snippetAround(text: string, query: string): string {
  const flat = text.replace(/\s+/g, " ").trim();
  const needle = query.trim().toLowerCase();
  if (!needle) return flat.slice(0, 140);
  const index = flat.toLowerCase().indexOf(needle);
  if (index < 0) return flat.slice(0, 160);
  const start = Math.max(0, index - 28);
  const end = Math.min(flat.length, index + needle.length + 56);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < flat.length ? "…" : "";
  return `${prefix}${flat.slice(start, end)}${suffix}`;
}
