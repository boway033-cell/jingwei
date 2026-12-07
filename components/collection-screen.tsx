"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { useCorpus } from "@/components/corpus-provider";
import { DraftDesk } from "@/components/draft-desk";
import { KindChip } from "@/components/prose";
import { entryPath, KIND_LABEL } from "@/lib/kinds";
import { seedEntries } from "@/lib/content";
import {
  groupForThinker,
  isThinkerGroupId,
  orderThinkersInGroup,
  THINKER_GROUPS,
  thinkerGroupPath,
  type ThinkerGroupId,
} from "@/lib/content/thinker-groups";
import type { Entry, Kind } from "@/lib/types";
import { entryTitle } from "@/lib/types";

const INTRO: Record<Kind, { title: string; lede: string }> = {
  method: {
    title: "研究方法",
    lede: "方法回答的是：哪一种证据配得上你的问题。这里把问卷、田野、档案、实验和制图分开写清，也写清它们互相拆台的地方。",
  },
  thinker: {
    title: "人物",
    lede: "按中国、古典、现代、后现代四组查阅。写的是观点、著作和后来的误读，不是履历表。每条都链回理论和可以用的方法。",
  },
  theory: {
    title: "理论",
    lede: "每条理论先写主张，再写它出现的论战位置、关键概念和站得住的批评。冲突、功能、互动、实践和交叉性放在同一套目录里，方便对照。",
  },
};

export function ThinkersBrowser() {
  const params = useSearchParams();
  return <CollectionScreen kind="thinker" group={params.get("group") ?? undefined} />;
}

export function CollectionScreen({ kind, group }: { kind: Kind; group?: string }) {
  const { ready, entries } = useCorpus();
  const source = (ready ? entries : seedEntries).filter((entry) => entry.kind === kind);
  const activeGroup: ThinkerGroupId | null = kind === "thinker" && isThinkerGroupId(group) ? group : null;
  const roster = useMemo(() => {
    if (!activeGroup) return source;
    return source.filter((entry) => groupForThinker(entry.slug)?.id === activeGroup);
  }, [activeGroup, source]);
  const tags = useMemo(() => Array.from(new Set(roster.flatMap((entry) => entry.tags))), [roster]);
  const [tag, setTag] = useState("全部");
  const [q, setQ] = useState("");
  const activeTag = tag === "全部" || tags.includes(tag) ? tag : "全部";
  const shown = roster.filter((entry) => {
    const tagOk = activeTag === "全部" || entry.tags.includes(activeTag);
    const needle = q.trim().toLowerCase();
    if (!tagOk || needle.length < 1) return tagOk;
    const groupLabel = entry.kind === "thinker" ? (groupForThinker(entry.slug)?.label ?? "") : "";
    if (groupLabel.toLowerCase() === needle) return true;
    const text = `${entryTitle(entry)} ${entry.summary} ${entry.aliases.join(" ")}`.toLowerCase();
    return text.includes(needle);
  });
  const copy = INTRO[kind];
  const unit = kind === "thinker" ? "人" : "条";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.18em] text-muted-foreground">
            {KIND_LABEL[kind]} · {source.length} {unit}
            {shown.length !== source.length ? ` · 当前显示 ${shown.length} ${unit}` : ""}
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl">{copy.title}</h1>
          <p className="reading mt-4 text-lg">{copy.lede}</p>
        </div>
        <DraftDesk mode="create" kind={kind} triggerLabel={`起草新的${KIND_LABEL[kind]}`} />
      </div>
      {kind === "thinker" ? <ThinkerGroupNav source={source} activeGroup={activeGroup} /> : null}
      <div className={`flex flex-col gap-3 sm:flex-row sm:items-center ${kind === "thinker" ? "mt-6" : "mt-8"}`}>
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
              className={`rounded-full px-3 py-1 text-sm ${activeTag === item ? "bg-foreground text-background" : "bg-secondary text-secondary-foreground"}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      {kind === "thinker" ? (
        <ThinkerCatalog shown={shown} activeGroup={activeGroup} narrowed={activeTag !== "全部" || q.trim().length > 0} />
      ) : shown.length === 0 ? (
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

function ThinkerGroupNav({ source, activeGroup }: { source: Entry[]; activeGroup: ThinkerGroupId | null }) {
  return (
    <nav
      aria-label="人物分组"
      className="sticky top-44 z-30 -mx-4 mt-8 border-y border-border/80 bg-background/95 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 md:top-32"
    >
      <p className="mb-2 text-xs tracking-[0.18em] text-muted-foreground">分组</p>
      <ul className="flex flex-wrap gap-2">
        <li>
          <GroupPill href="/thinkers" current={activeGroup === null} label="全部" count={source.length} />
        </li>
        {THINKER_GROUPS.map((item) => (
          <li key={item.id}>
            <GroupPill
              href={thinkerGroupPath(item.id)}
              current={activeGroup === item.id}
              label={item.label}
              count={source.filter((entry) => groupForThinker(entry.slug)?.id === item.id).length}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}

function GroupPill({ href, current, label, count }: { href: string; current: boolean; label: string; count: number }) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`inline-flex items-baseline rounded-full px-3 py-1 text-sm ${current ? "bg-foreground text-background" : "bg-secondary text-secondary-foreground"}`}
    >
      {label}
      <span className="ml-1.5 text-xs tabular-nums opacity-70">{count}</span>
      <span className="sr-only">人</span>
    </Link>
  );
}

function ThinkerCatalog({
  shown,
  activeGroup,
  narrowed,
}: {
  shown: Entry[];
  activeGroup: ThinkerGroupId | null;
  narrowed: boolean;
}) {
  const sections = (activeGroup ? THINKER_GROUPS.filter((item) => item.id === activeGroup) : THINKER_GROUPS)
    .map((item) => ({
      group: item,
      entries: orderThinkersInGroup(
        shown.filter((entry) => groupForThinker(entry.slug)?.id === item.id),
        item,
      ),
    }))
    .filter((section) => section.entries.length > 0);
  const loose = shown.filter((entry) => !groupForThinker(entry.slug));

  if (sections.length === 0 && loose.length === 0) {
    return <p className="mt-10 text-muted-foreground">这一组里没有符合筛选的人物。换一个分组或标签，或把筛选词缩短。</p>;
  }

  return (
    <div className="mt-8 space-y-12">
      {sections.map((section) => (
        <section key={section.group.id} aria-labelledby={`group-${section.group.id}`}>
          <header className="flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-3xl">
              <h2 id={`group-${section.group.id}`} className="font-serif text-3xl">
                {section.group.label}
                <span className="ml-3 font-sans text-sm tracking-normal text-muted-foreground">{section.entries.length} 人</span>
              </h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{section.group.lede}</p>
            </div>
            {activeGroup ? (
              <Link href="/thinkers" className="text-sm text-cinnabar">
                四组一起看
              </Link>
            ) : (
              <Link href={thinkerGroupPath(section.group.id)} className="text-sm text-cinnabar">
                只看这一组
              </Link>
            )}
          </header>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {section.entries.map((entry, index) => (
              <li key={`${entry.kind}:${entry.slug}`}>
                <CatalogRow entry={entry} index={index + 1} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      {loose.length > 0 ? (
        <section aria-labelledby="group-local">
          <h2 id="group-local" className="font-serif text-3xl">
            尚未分组
          </h2>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            {narrowed ? "筛选之后，这些本机新增的人物还没有归入四组。" : "这些人物是本机新增的，还没有归入四组。"}
          </p>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {loose.map((entry, index) => (
              <li key={`${entry.kind}:${entry.slug}`}>
                <CatalogRow entry={entry} index={index + 1} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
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
