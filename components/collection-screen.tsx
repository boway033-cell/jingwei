"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { useCorpus } from "@/components/corpus-provider";
import { DraftDesk } from "@/components/draft-desk";
import { KindChip } from "@/components/prose";
import { entryPath, KIND_LABEL } from "@/lib/kinds";
import { seedEntries } from "@/lib/content";
import type { Entry, Kind } from "@/lib/types";
import { entryTitle } from "@/lib/types";

const INTRO: Record<Kind, { title: string; lede: string }> = {
  method: {
    title: "研究方法",
    lede: "方法回答的是：哪一种证据配得上你的问题。这里把问卷、田野、档案、实验和制图分开写清，也写清它们互相拆台的地方。",
  },
  thinker: {
    title: "人物",
    lede: "人物页写的是观点、著作和后来的误读，不是履历表。从马克思、涂尔干、韦伯到费孝通，每条都链回理论和可以用的方法。",
  },
  theory: {
    title: "理论",
    lede: "每条理论先写主张，再写它出现的论战位置、关键概念和站得住的批评。冲突、功能、互动、实践和交叉性放在同一套目录里，方便对照。",
  },
};

export function CollectionScreen({ kind }: { kind: Kind }) {
  const { ready, entries } = useCorpus();
  const source = (ready ? entries : seedEntries).filter((entry) => entry.kind === kind);
  const tags = useMemo(() => Array.from(new Set(source.flatMap((entry) => entry.tags))), [source]);
  const [tag, setTag] = useState("全部");
  const [q, setQ] = useState("");
  const shown = source.filter((entry) => {
    const tagOk = tag === "全部" || entry.tags.includes(tag);
    const text = `${entryTitle(entry)} ${entry.summary} ${entry.aliases.join(" ")}`.toLowerCase();
    return tagOk && (q.trim().length < 1 || text.includes(q.trim().toLowerCase()));
  });
  const copy = INTRO[kind];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.18em] text-muted-foreground">
            {KIND_LABEL[kind]} · {source.length} 条
            {shown.length !== source.length ? ` · 当前显示 ${shown.length} 条` : ""}
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl">{copy.title}</h1>
          <p className="reading mt-4 text-lg">{copy.lede}</p>
        </div>
        <DraftDesk mode="create" kind={kind} triggerLabel={`起草新的${KIND_LABEL[kind]}`} />
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="sr-only" htmlFor="filter-q">
          在本类中筛选
        </label>
        <Input
          id="filter-q"
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder="在这一类里筛选"
          className="h-9 w-full bg-card sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          {["全部", ...tags].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTag(item)}
              className={`rounded-full px-3 py-1 text-sm ${tag === item ? "bg-foreground text-background" : "bg-secondary text-secondary-foreground"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      {shown.length === 0 ? (
        <p className="mt-10 text-muted-foreground">这一类里没有符合筛选的条目。换一个标签，或把筛选词缩短。</p>
      ) : (
        <ul className="mt-8 divide-y divide-border border-y border-border">
          {shown.map((entry, index) => (
            <li key={`${entry.kind}:${entry.slug}`}>
              <CatalogRow entry={entry} index={index + 1} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CatalogRow({ entry, index }: { entry: Entry; index: number }) {
  return (
    <Link href={entryPath(entry.kind, entry.slug)} className="grid gap-3 py-5 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-6">
      <span className="font-serif text-2xl text-cinnabar/80">{String(index).padStart(2, "0")}</span>
      <span>
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-serif text-2xl leading-snug">{entryTitle(entry)}</span>
          {entry.local ? <KindChip kind={entry.kind} /> : null}
          {entry.local ? <span className="text-xs text-cinnabar">本机修订</span> : null}
        </span>
        <span className="mt-2 block max-w-3xl text-sm leading-7 text-muted-foreground">{entry.summary}</span>
      </span>
    </Link>
  );
}
