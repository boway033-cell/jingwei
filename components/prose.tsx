"use client";

import Link from "next/link";
import { getSeed } from "@/lib/content";
import { groupForThinker } from "@/lib/content/thinker-groups";
import { entryPath, KIND_LABEL } from "@/lib/kinds";
import type { Entry, Kind, LinkRef, Reading } from "@/lib/types";
import { entryTitle, readingHref } from "@/lib/types";
import { useCorpus } from "@/components/corpus-provider";

export function Prose({ text }: { text: string }) {
  return (
    <div className="reading space-y-4 text-foreground/95">
      {text.split(/\n\n+/).map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[0.7rem_minmax(0,1fr)] gap-3">
          <span className="mt-[0.75rem] h-1.5 w-1.5 rounded-full bg-cinnabar" />
          <span className="reading">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function SectionBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-serif text-[1.65rem] leading-tight text-ink">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const kindTone: Record<Kind, string> = {
  method: "text-ink border-ink/30",
  thinker: "text-cinnabar border-cinnabar/40",
  theory: "text-moss border-moss/40",
};

export function KindChip({ kind }: { kind: Kind }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs tracking-wide ${kindTone[kind]}`}>
      {KIND_LABEL[kind]}
    </span>
  );
}

export function ReadingList({ items }: { items: Reading[] }) {
  if (!items.length) return null;
  return (
    <ul className="space-y-3">
      {items.map((item) => {
        const title = `《${item.title.replace(/^《|》$/g, "")}》`;
        const href = readingHref(item.url);
        return (
          <li key={`${item.title}-${item.year ?? ""}-${href ?? ""}`} className="border-l border-border pl-3">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif text-lg leading-snug text-cinnabar underline decoration-cinnabar/40 underline-offset-4 hover:decoration-cinnabar focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {title}
                <span className="ml-2 font-sans text-sm tracking-wide">阅读原文</span>
                <span className="sr-only">（在新标签页打开）</span>
              </a>
            ) : (
              <p className="font-serif text-lg leading-snug">{title}</p>
            )}
            <p className="mt-1 text-sm text-muted-foreground">
              {[item.author, item.year].filter(Boolean).join(" · ")}
              {item.note ? ` · ${item.note}` : ""}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

export function RelatedList({ links }: { links: LinkRef[] }) {
  const { get, ready } = useCorpus();
  if (!links.length) return <p className="text-sm text-muted-foreground">这条暂时没有交叉引用。</p>;
  return (
    <ul className="space-y-2">
      {links.map((link) => {
        const entry = (ready ? get(link.kind, link.slug) : undefined) ?? getSeed(link.kind, link.slug);
        return (
          <li key={`${link.kind}:${link.slug}`}>
            <Link href={entryPath(link.kind, link.slug)} className="group block rounded-lg border border-border bg-card px-3 py-2 hover:border-cinnabar/40">
              <span className="text-[11px] tracking-wide text-muted-foreground">{KIND_LABEL[link.kind]}</span>
              <span className="mt-0.5 block font-serif text-base leading-snug group-hover:text-cinnabar">
                {entry ? entryTitle(entry) : link.slug}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function EntryFacts({ entry }: { entry: Entry }) {
  if (entry.kind === "thinker") {
    const group = groupForThinker(entry.slug);
    return (
      <p className="text-sm text-muted-foreground">
        {entry.originalName} · {entry.years} · {entry.region}
        {group ? ` · ${group.label}` : ""}
      </p>
    );
  }
  if (entry.kind === "method") {
    return <p className="text-sm text-muted-foreground">{entry.level}</p>;
  }
  return null;
}
