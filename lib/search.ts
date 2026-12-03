import { entryPlain, snippetAround } from "./text";
import { entryTitle, type Entry } from "./types";

export interface SearchHit {
  entry: Entry;
  score: number;
  snippet: string;
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

export function searchEntries(entries: Entry[], query: string): SearchHit[] {
  const q = normalize(query);
  if (q.length < 2) return [];

  const terms = q
    .split(/[\s,，、;；/]+/)
    .map((term) => term.trim())
    .filter((term) => term.length >= 2);

  const hits: SearchHit[] = [];

  for (const entry of entries) {
    const title = normalize(entryTitle(entry));
    const aliases = entry.aliases.map(normalize);
    const summary = normalize(entry.summary);
    const blob = normalize(entryPlain(entry));
    let score = 0;

    if (title === q || aliases.some((alias) => alias === q)) score += 220;
    else if (title.includes(q)) score += 140;
    else if (aliases.some((alias) => alias.includes(q))) score += 120;

    if (summary.includes(q)) score += 48;
    else if (blob.includes(q)) score += 28;

    for (const term of terms) {
      if (term === q) continue;
      if (title.includes(term) || aliases.some((alias) => alias.includes(term))) {
        score += 36;
      } else if (blob.includes(term)) {
        score += 10;
      }
    }

    if (entry.tags.some((tag) => normalize(tag) === q)) score += 30;

    if (score <= 0) continue;
    hits.push({
      entry,
      score,
      snippet: snippetAround(entryPlain(entry), q),
    });
  }

  hits.sort((a, b) => b.score - a.score || entryTitle(a.entry).localeCompare(entryTitle(b.entry), "zh"));
  return hits;
}
