"use client";

import { EntryFacts, KindChip, ReadingList } from "@/components/prose";
import type { Entry } from "@/lib/types";
import { entryTitle } from "@/lib/types";

export function EntryBodyPreview({ entry }: { entry: Entry }) {
  return (
    <div>
      <KindChip kind={entry.kind} />
      <h3 className="mt-2 font-serif text-2xl">{entryTitle(entry)}</h3>
      <EntryFacts entry={entry} />
      <p className="mt-3 text-sm leading-7">{entry.summary}</p>
      <p className="mt-3 text-xs text-muted-foreground">slug：{entry.slug}</p>
      {entry.kind === "thinker" ? (
        <div className="mt-4">
          <p className="text-xs tracking-wide text-muted-foreground">主要著作</p>
          <div className="mt-2">
            <ReadingList items={entry.works} />
          </div>
        </div>
      ) : null}
      {entry.furtherReading.length ? (
        <div className="mt-4">
          <p className="text-xs tracking-wide text-muted-foreground">延伸阅读</p>
          <div className="mt-2">
            <ReadingList items={entry.furtherReading} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
