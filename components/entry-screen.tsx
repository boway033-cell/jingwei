"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { useCorpus } from "@/components/corpus-provider";
import { DraftDesk } from "@/components/draft-desk";
import { BulletList, EntryFacts, KindChip, Prose, ReadingList, RelatedList, SectionBlock } from "@/components/prose";
import { entryPath, KIND_LABEL, KIND_PATH } from "@/lib/kinds";
import { getSeed } from "@/lib/content";
import { groupForThinker, thinkerGroupPath } from "@/lib/content/thinker-groups";
import type { Entry, Kind } from "@/lib/types";
import { entryTitle } from "@/lib/types";

export function EntryFallback({ label = "正在展开条目…" }: { label?: string }) {
  return <p className="mx-auto max-w-3xl px-4 py-16 text-muted-foreground sm:px-6">{label}</p>;
}

export function EntryScreen({ kind, slug, seed }: { kind: Kind; slug: string; seed: Entry | null }) {
  const corpus = useCorpus();
  if (!corpus.ready) {
    if (!seed) return <EntryFallback label="正在核对本机是否有这条修订…" />;
    return <EntryArticle entry={seed} showLocal={false} />;
  }
  const entry = corpus.get(kind, slug);
  if (!entry) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <p className="font-serif text-3xl">文库里没有这个条目</p>
        <p className="mt-4 text-muted-foreground">它既不在种子文库，也不在这台浏览器保存的修订里。</p>
        <Link href={KIND_PATH[kind]} className={`${buttonVariants({ variant: "outline" })} mt-6`}>
          返回{KIND_LABEL[kind]}
        </Link>
      </div>
    );
  }
  return <EntryArticle entry={entry} showLocal={Boolean(entry.local)} />;
}

function EntryArticle({ entry, showLocal }: { entry: Entry; showLocal: boolean }) {
  const corpus = useCorpus();
  const seed = getSeed(entry.kind, entry.slug);
  const title = entryTitle(entry);
  const group = entry.kind === "thinker" ? groupForThinker(entry.slug) : undefined;

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <article>
        <p className="text-xs tracking-[0.18em] text-muted-foreground">
          <Link href={KIND_PATH[entry.kind]} className="hover:text-cinnabar">
            {KIND_LABEL[entry.kind]}
          </Link>
          {group ? (
            <>
              <span className="px-1.5" aria-hidden="true">
                /
              </span>
              <Link href={thinkerGroupPath(group.id)} className="hover:text-cinnabar">
                {group.label}
              </Link>
            </>
          ) : null}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <KindChip kind={entry.kind} />
          {entry.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
              {tag}
            </span>
          ))}
          {showLocal ? <span className="text-xs text-cinnabar">本机修订</span> : null}
        </div>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground sm:text-5xl">{title}</h1>
        <div className="mt-3">
          <EntryFacts entry={entry} />
        </div>
        <p className="reading mt-6 text-lg text-foreground/90">{entry.summary}</p>
        {showLocal ? (
          <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3 border border-cinnabar/30 bg-cinnabar/5 px-4 py-3 text-sm">
            <p>现在显示的是保存在这台浏览器里的修订。种子原文还在，恢复后不会影响其他条目。</p>
            {seed ? (
              <button
                type="button"
                className={buttonVariants({ variant: "outline", size: "sm" })}
                onClick={() => corpus.restore(entry.kind, entry.slug)}
              >
                恢复种子版本
              </button>
            ) : (
              <button
                type="button"
                className={buttonVariants({ variant: "outline", size: "sm" })}
                onClick={() => corpus.restore(entry.kind, entry.slug)}
              >
                从本机删除
              </button>
            )}
          </div>
        ) : null}
        <Body entry={entry} />
      </article>
      <aside className="no-print space-y-6 lg:sticky lg:top-28 lg:self-start">
        <div>
          <h2 className="text-xs tracking-[0.16em] text-muted-foreground">相关条目</h2>
          <div className="mt-3">
            <RelatedList links={entry.related} />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Link
            href={`/ask?q=${encodeURIComponent(`请依据文库说明「${title}」，并指出它和相关条目的差别。`)}`}
            className={buttonVariants({ variant: "default" })}
          >
            就这条提问
          </Link>
          <DraftDesk mode="revise" current={entry} triggerLabel="请模型起草修订" />
        </div>
      </aside>
    </div>
  );
}

function Body({ entry }: { entry: Entry }) {
  if (entry.kind === "method") {
    return (
      <>
        <SectionBlock title="它是什么">
          <Prose text={entry.definition} />
        </SectionBlock>
        <SectionBlock title="什么时候用">
          <BulletList items={entry.whenToUse} />
        </SectionBlock>
        <SectionBlock title="大致步骤">
          <ol className="space-y-5">
            {entry.steps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-2">
                <span className="font-serif text-2xl text-cinnabar">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-serif text-xl">{step.title}</h3>
                  <p className="reading mt-2">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </SectionBlock>
        <SectionBlock title="长处">
          <BulletList items={entry.strengths} />
        </SectionBlock>
        <SectionBlock title="限度">
          <BulletList items={entry.limits} />
        </SectionBlock>
        <SectionBlock title="经典例子">
          <div className="space-y-4">
            {entry.examples.map((example) => (
              <div key={example.title} className="border border-border bg-card px-4 py-4">
                <h3 className="font-serif text-xl">{example.title}</h3>
                <p className="reading mt-2">{example.detail}</p>
              </div>
            ))}
          </div>
        </SectionBlock>
        <Pitfalls items={entry.pitfalls} />
        <SectionBlock title="延伸阅读">
          <ReadingList items={entry.furtherReading} />
        </SectionBlock>
      </>
    );
  }

  if (entry.kind === "thinker") {
    return (
      <>
        <SectionBlock title="生平线索">
          <Prose text={entry.biography} />
        </SectionBlock>
        <SectionBlock title="关键观点">
          <div className="space-y-6">
            {entry.ideas.map((idea) => (
              <div key={idea.title}>
                <h3 className="font-serif text-xl">{idea.title}</h3>
                <p className="reading mt-2">{idea.detail}</p>
              </div>
            ))}
          </div>
        </SectionBlock>
        <SectionBlock title="主要著作">
          <ReadingList items={entry.works} />
        </SectionBlock>
        <SectionBlock title="影响">
          <Prose text={entry.influence} />
        </SectionBlock>
        <Pitfalls items={entry.pitfalls} />
        <SectionBlock title="延伸阅读">
          <ReadingList items={entry.furtherReading} />
        </SectionBlock>
      </>
    );
  }

  return (
    <>
      <SectionBlock title="核心主张">
        <BulletList items={entry.claims} />
      </SectionBlock>
      <SectionBlock title="历史位置">
        <Prose text={entry.context} />
      </SectionBlock>
      <SectionBlock title="关键概念">
        <div className="space-y-6">
          {entry.concepts.map((concept) => (
            <div key={concept.title}>
              <h3 className="font-serif text-xl">{concept.title}</h3>
              <p className="reading mt-2">{concept.detail}</p>
            </div>
          ))}
        </div>
      </SectionBlock>
      <SectionBlock title="批评">
        <BulletList items={entry.critiques} />
      </SectionBlock>
      <Pitfalls items={entry.pitfalls} />
      <SectionBlock title="延伸阅读">
        <ReadingList items={entry.furtherReading} />
      </SectionBlock>
    </>
  );
}

function Pitfalls({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <SectionBlock title="常见混淆">
      <div className="space-y-3 border-l-2 border-cinnabar bg-cinnabar/5 px-4 py-4">
        {items.map((item) => (
          <p key={item} className="reading">
            {item}
          </p>
        ))}
      </div>
    </SectionBlock>
  );
}

export function entryHref(entry: Entry) {
  return entryPath(entry.kind, entry.slug);
}
