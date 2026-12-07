import type { Entry, Kind, LinkRef } from "../types";
import { entryKey } from "../types";
import { learningPaths } from "./paths";
import { methods } from "./methods";
import { theories } from "./theories";
import { assertThinkerGroups } from "./thinker-groups";
import { thinkersA } from "./thinkers-a";
import { thinkersB } from "./thinkers-b";
import { thinkersCn } from "./thinkers-cn";

export const SEED_VERSION = "2026.3";

export const thinkers = [...thinkersA, ...thinkersB, ...thinkersCn];

export const seedEntries: Entry[] = [...methods, ...thinkers, ...theories];

export const featuredRefs: LinkRef[] = [
  { kind: "thinker", slug: "fei" },
  { kind: "method", slug: "ethnography" },
  { kind: "theory", slug: "practice" },
  { kind: "thinker", slug: "weber" },
];

const seedMap = new Map(seedEntries.map((entry) => [entryKey(entry.kind, entry.slug), entry]));

export function getSeed(kind: Kind, slug: string): Entry | undefined {
  return seedMap.get(entryKey(kind, slug));
}

export function listSeed(kind: Kind): Entry[] {
  return seedEntries.filter((entry) => entry.kind === kind);
}

export function assertCorpus(): void {
  const keys = new Set<string>();
  for (const entry of seedEntries) {
    const key = entryKey(entry.kind, entry.slug);
    if (keys.has(key)) throw new Error(`重复条目 ${key}`);
    keys.add(key);
    if (entry.summary.trim().length < 40) throw new Error(`摘要过短 ${key}`);
  }

  for (const entry of seedEntries) {
    for (const link of entry.related) {
      const key = entryKey(link.kind, link.slug);
      if (!keys.has(key)) {
        throw new Error(`${entry.kind}:${entry.slug} 指向不存在的 ${key}`);
      }
    }
  }

  for (const path of learningPaths) {
    if (path.steps.length < 4) throw new Error(`路径过短 ${path.slug}`);
    for (const step of path.steps) {
      const key = entryKey(step.ref.kind, step.ref.slug);
      if (!keys.has(key)) throw new Error(`路径 ${path.slug} 指向不存在的 ${key}`);
    }
  }

  assertThinkerGroups(thinkers.map((entry) => entry.slug));
}

assertCorpus();

export { learningPaths, methods, theories };
