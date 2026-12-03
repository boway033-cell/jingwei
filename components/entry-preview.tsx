"use client";

import { EntryFacts, KindChip } from "@/components/prose";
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
    </div>
  );
}
