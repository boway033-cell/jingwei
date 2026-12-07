"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCorpus } from "@/components/corpus-provider";
import { KindChip } from "@/components/prose";
import { useAiStatus } from "@/components/use-ai";
import { completeChat, corpusStamp, cosine, embedBatch, extractJson } from "@/lib/ai";
import { groupForThinker, thinkerGroupPath } from "@/lib/content/thinker-groups";
import { entryPath, KIND_LABEL } from "@/lib/kinds";
import { SEARCH_SYSTEM } from "@/lib/prompts";
import { searchEntries } from "@/lib/search";
import { loadEmbeddings } from "@/lib/storage";
import { catalogLine } from "@/lib/text";
import type { Kind } from "@/lib/types";
import { entryKey, entryTitle } from "@/lib/types";

const searchSchema = z.object({
  rationale: z.string().default(""),
  hits: z
    .array(
      z.object({
        kind: z.enum(["method", "thinker", "theory"]),
        slug: z.string(),
        why: z.string().default(""),
      }),
    )
    .default([]),
});

const SUGGESTIONS = ["差序格局", "习性", "民族志", "涂尔干", "风险社会", "常人方法论", "交叉性", "弱关系"];

export function SearchScreen() {
  const params = useSearchParams();
  const initial = params.get("q") ?? "";
  const corpus = useCorpus();
  const ai = useAiStatus();
  const [q, setQ] = useState(initial);
  const [seenInitial, setSeenInitial] = useState(initial);
  if (initial !== seenInitial) {
    setSeenInitial(initial);
    setQ(initial);
  }
  const [kind, setKind] = useState<Kind | "all">("all");
  const [aiNote, setAiNote] = useState("");
  const [aiHits, setAiHits] = useState<{ kind: Kind; slug: string; why: string }[]>([]);
  const [aiError, setAiError] = useState("");
  const [aiBusy, setAiBusy] = useState(false);
  const [semantic, setSemantic] = useState<{ slugKey: string; score: number }[]>([]);
  const [semanticError, setSemanticError] = useState("");
  const [semanticBusy, setSemanticBusy] = useState(false);

  const pool = corpus.ready ? corpus.entries : corpus.entries;
  const hits = useMemo(() => {
    const found = searchEntries(pool, q).filter((hit) => kind === "all" || hit.entry.kind === kind);
    return found;
  }, [pool, q, kind]);

  async function askModel() {
    setAiBusy(true);
    setAiError("");
    try {
      const content = await completeChat(
        ai.call,
        [
          { role: "system", content: SEARCH_SYSTEM },
          {
            role: "user",
            content: `问题：${q.trim()}\n\n目录：\n${pool.map((entry) => catalogLine(entry)).join("\n")}`,
          },
        ],
        0.2,
      );
      const parsed = searchSchema.safeParse(extractJson(content));
      if (!parsed.success) {
        setAiError("模型没有返回可用的条目列表。词条匹配仍然有效。");
        setAiHits([]);
        setAiNote("");
        return;
      }
      setAiNote(parsed.data.rationale);
      setAiHits(parsed.data.hits.filter((hit) => pool.some((entry) => entry.kind === hit.kind && entry.slug === hit.slug)));
    } catch (caught) {
      setAiError(caught instanceof Error ? caught.message : "模型检索失败");
    } finally {
      setAiBusy(false);
    }
  }

  async function runSemantic() {
    setSemanticBusy(true);
    setSemanticError("");
    try {
      const index = loadEmbeddings();
      const stamp = corpusStamp(pool.map((entry) => `${entryKey(entry.kind, entry.slug)}:${entry.updatedAt ?? ""}:${entry.summary}`));
      if (!index || index.stamp !== stamp || index.model !== ai.settings.embeddingModel) {
        setSemanticError("语义索引还没有建立，或文库、模型已经变了。请到设置里重新建立。");
        setSemantic([]);
        return;
      }
      const [vector] = await embedBatch(ai.call, [q.trim()]);
      const ranked = Object.entries(index.vectors)
        .map(([key, item]) => ({ slugKey: key, score: cosine(vector, item) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 8);
      setSemantic(ranked);
    } catch (caught) {
      setSemanticError(caught instanceof Error ? caught.message : "语义检索失败");
    } finally {
      setSemanticBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <p className="text-xs tracking-[0.18em] text-muted-foreground">检索</p>
      <h1 className="mt-2 font-serif text-4xl sm:text-5xl">在文库里找</h1>
      <p className="reading mt-4 max-w-3xl text-lg">
        词条匹配在浏览器里完成，不需要密钥。模型重组和语义相近是另外两层，会标明来源，不会悄悄替换词条结果。
      </p>
      <form
        className="mt-6 flex flex-col gap-3 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          const url = new URL(window.location.href);
          url.searchParams.set("q", q);
          window.history.replaceState(null, "", url);
        }}
      >
        <Input value={q} onChange={(event) => setQ(event.target.value)} aria-label="检索词" placeholder="例如：符号暴力、焦点小组、韦伯" className="h-11 bg-card" />
      </form>
      <div className="mt-4 flex flex-wrap gap-2">
        {(["all", "method", "thinker", "theory"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setKind(item)}
            className={`rounded-full px-3 py-1 text-sm ${kind === item ? "bg-foreground text-background" : "bg-secondary"}`}
          >
            {item === "all" ? "全部" : KIND_LABEL[item]}
          </button>
        ))}
      </div>
      {q.trim().length < 2 ? (
        <div className="mt-8">
          <p className="text-sm text-muted-foreground">至少输入两个字。也可以从这些入口开始：</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {SUGGESTIONS.map((item) => (
              <button key={item} type="button" className="rounded-full border border-border bg-card px-3 py-1 text-sm" onClick={() => setQ(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section>
            <h2 className="font-serif text-2xl">词条匹配 · {hits.length}</h2>
            {hits.length === 0 ? (
              <p className="mt-4 text-muted-foreground">没有直接匹配。试试别名，例如「惯习」「杜尔凯姆」「俗民方法论」，或把问题交给模型重组。</p>
            ) : (
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {hits.slice(0, 30).map((hit) => {
                  const group = hit.entry.kind === "thinker" ? groupForThinker(hit.entry.slug) : undefined;
                  return (
                    <li key={entryKey(hit.entry.kind, hit.entry.slug)} className="py-4">
                      <Link href={entryPath(hit.entry.kind, hit.entry.slug)} className="font-serif text-2xl hover:text-cinnabar">
                        {entryTitle(hit.entry)}
                      </Link>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <KindChip kind={hit.entry.kind} />
                        {group ? (
                          <Link href={thinkerGroupPath(group.id)} className="text-xs text-muted-foreground hover:text-cinnabar">
                            {group.label}
                          </Link>
                        ) : null}
                      </div>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{hit.snippet}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
          <aside className="space-y-6">
            <section className="border border-border bg-card p-4">
              <h2 className="font-serif text-xl">模型重组</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">让模型只在现有目录里挑选条目，并说明为什么相关。</p>
              {ai.configured ? (
                <Button className="mt-3" disabled={aiBusy || q.trim().length < 2} onClick={() => void askModel()}>
                  {aiBusy ? "正在阅读目录…" : "按这个问题重组"}
                </Button>
              ) : (
                <Link href="/settings" className="mt-3 inline-block text-sm text-cinnabar">
                  连接接口后才能使用
                </Link>
              )}
              {aiError ? <p className="mt-3 text-sm text-cinnabar">{aiError}</p> : null}
              {aiNote ? <p className="reading mt-3 text-base">{aiNote}</p> : null}
              <ul className="mt-3 space-y-3">
                {aiHits.map((hit) => {
                  const entry = pool.find((item) => item.kind === hit.kind && item.slug === hit.slug);
                  if (!entry) return null;
                  return (
                    <li key={`${hit.kind}:${hit.slug}`}>
                      <Link href={entryPath(hit.kind, hit.slug)} className="font-serif text-lg hover:text-cinnabar">
                        {entryTitle(entry)}
                      </Link>
                      <p className="text-sm leading-6 text-muted-foreground">{hit.why}</p>
                    </li>
                  );
                })}
              </ul>
            </section>
            <section className="border border-border bg-card p-4">
              <h2 className="font-serif text-xl">语义相近</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">可选。需要在设置里填写嵌入模型并建立索引。它按向量距离排序，不保证比词条匹配更准。</p>
              {ai.settings.embeddingModel ? (
                <Button className="mt-3" variant="outline" disabled={semanticBusy || q.trim().length < 2} onClick={() => void runSemantic()}>
                  {semanticBusy ? "正在计算…" : "计算语义相近"}
                </Button>
              ) : (
                <Link href="/settings" className="mt-3 inline-block text-sm text-cinnabar">
                  未设置嵌入模型
                </Link>
              )}
              {semanticError ? <p className="mt-3 text-sm text-cinnabar">{semanticError}</p> : null}
              <ul className="mt-3 space-y-2">
                {semantic.map((item) => {
                  const entry = pool.find((entryItem) => entryKey(entryItem.kind, entryItem.slug) === item.slugKey);
                  if (!entry) return null;
                  return (
                    <li key={item.slugKey} className="flex items-baseline justify-between gap-3">
                      <Link href={entryPath(entry.kind, entry.slug)} className="font-serif hover:text-cinnabar">
                        {entryTitle(entry)}
                      </Link>
                      <span className="text-xs text-muted-foreground">{item.score.toFixed(2)}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          </aside>
        </div>
      )}
    </div>
  );
}
