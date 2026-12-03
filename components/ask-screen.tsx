"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useCorpus } from "@/components/corpus-provider";
import { DraftDesk } from "@/components/draft-desk";
import { useAiStatus } from "@/components/use-ai";
import { completeChat, extractJson } from "@/lib/ai";
import { entryPath, KIND_LABEL } from "@/lib/kinds";
import { ASK_SYSTEM } from "@/lib/prompts";
import { searchEntries } from "@/lib/search";
import {
  clearChat,
  getChatServerSnapshot,
  getChatSnapshot,
  saveChat,
  subscribeChat,
  type StoredMessage,
} from "@/lib/storage";
import { entryContext } from "@/lib/text";
import type { Kind } from "@/lib/types";
import { entryTitle } from "@/lib/types";

const askSchema = z.object({
  answer: z.string().min(1),
  citations: z
    .array(
      z.object({
        kind: z.enum(["method", "thinker", "theory"]),
        slug: z.string(),
        note: z.string().optional().default(""),
      }),
    )
    .default([]),
  beyondCorpus: z.boolean().optional().default(false),
  beyondNote: z.string().optional().default(""),
});

const SUGGESTIONS = [
  "涂尔干和韦伯如何不同地理解现代社会的秩序？",
  "做村落研究时，民族志和问卷调查各自能回答什么？",
  "布迪厄的习性和吉登斯的结构化理论差在哪里？",
  "常人方法论所说的方法，是不是调查步骤？",
  "风险社会是否意味着阶级不再重要？",
];

export function AskScreen() {
  const params = useSearchParams();
  const corpus = useCorpus();
  const ai = useAiStatus();
  const messages = useSyncExternalStore(subscribeChat, getChatSnapshot, getChatServerSnapshot);
  const urlQuestion = params.get("q") ?? "";
  const [question, setQuestion] = useState(urlQuestion);
  const [seenQuestion, setSeenQuestion] = useState(urlQuestion);
  const [busy, setBusy] = useState(false);
  if (urlQuestion !== seenQuestion) {
    setSeenQuestion(urlQuestion);
    setQuestion(urlQuestion);
  }

  function commit(next: StoredMessage[]) {
    saveChat(next);
  }

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const userMessage: StoredMessage = { id: crypto.randomUUID(), role: "user", content: trimmed };
    const pending = [...messages, userMessage];
    commit(pending);
    setQuestion("");
    setBusy(true);
    try {
      const hits = searchEntries(corpus.entries, trimmed).slice(0, 6);
      const context = hits
        .map((hit) => `【${hit.entry.kind}:${hit.entry.slug}】${entryTitle(hit.entry)}\n${entryContext(hit.entry)}`)
        .join("\n\n");
      const content = await completeChat(
        ai.call,
        [
          { role: "system", content: ASK_SYSTEM },
          {
            role: "user",
            content: `问题：${trimmed}\n\n文库摘录（只可把这些 slug 当作文库依据）：\n${context || "（没有检索到接近的条目）"}`,
          },
        ],
        0.3,
      );
      let assistant: StoredMessage;
      try {
        const parsed = askSchema.parse(extractJson(content));
        assistant = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: parsed.answer,
          citations: parsed.citations,
          beyondCorpus: parsed.beyondCorpus,
          beyondNote: parsed.beyondNote,
        };
      } catch {
        assistant = {
          id: crypto.randomUUID(),
          role: "assistant",
          content,
          beyondCorpus: true,
          beyondNote: "模型没有按约定返回结构。上面是原文，其中超出文库的部分没有被单独标出。",
        };
      }
      commit([...pending, assistant]);
    } catch (caught) {
      commit([
        ...pending,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "",
          error: caught instanceof Error ? caught.message : "问答失败",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div>
        <p className="text-xs tracking-[0.18em] text-muted-foreground">问答</p>
        <h1 className="mt-2 font-serif text-4xl">对着文库提问</h1>
        <p className="reading mt-4 max-w-3xl">
          回答会先在本地文库里找接近的条目，再把摘录交给模型。文库内的依据用条目链接标出。模型若走到摘录外面，会单独说明。
        </p>
        {!ai.configured ? (
          <div className="mt-6 border border-border bg-card p-4 text-sm leading-7">
            还没有连接模型。方法、人物、理论和词条检索都可以继续用。
            <Link href="/settings" className="ml-2 text-cinnabar">
              打开设置
            </Link>
          </div>
        ) : null}
        <div className="mt-6 space-y-5">
          {messages.length === 0 ? (
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-left text-sm hover:border-cinnabar/40"
                  onClick={() => void send(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          ) : null}
          {messages.map((message) => (
            <article key={message.id} className={message.role === "user" ? "border-l-2 border-ink pl-4" : "border border-border bg-card p-4"}>
              <p className="text-xs tracking-wide text-muted-foreground">{message.role === "user" ? "问题" : "回答"}</p>
              {message.error ? <p className="mt-2 text-sm text-cinnabar">{message.error}</p> : null}
              {message.content ? <AnswerText text={message.content} /> : null}
              {message.beyondCorpus ? (
                <div className="mt-4 border-l-2 border-cinnabar bg-cinnabar/5 px-3 py-2 text-sm leading-6">
                  <p className="font-medium">超出本地文库的部分</p>
                  <p className="mt-1">{message.beyondNote || "模型使用了摘录之外的知识，请另行核对。"}</p>
                </div>
              ) : null}
              {message.citations?.length ? (
                <ul className="mt-4 space-y-2">
                  {message.citations.map((citation) => (
                    <li key={`${citation.kind}:${citation.slug}:${citation.note}`}>
                      <Link href={entryPath(citation.kind, citation.slug)} className="text-sm text-cinnabar hover:underline">
                        {KIND_LABEL[citation.kind]} · {titleOf(corpus, citation.kind, citation.slug)}
                      </Link>
                      {citation.note ? <p className="text-sm text-muted-foreground">{citation.note}</p> : null}
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
          {busy ? <p className="text-sm text-muted-foreground">正在检索文库并等待模型…</p> : null}
        </div>
        <form
          className="mt-6 space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            void send(question);
          }}
        >
          <Textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="写一个具体问题。比较、限度和“不要混淆什么”通常比“介绍一下某某”更有用。"
            className="min-h-28 bg-card"
            aria-label="问题"
          />
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={busy || !question.trim() || !ai.configured}>
              提问
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                clearChat();
              }}
            >
              清空本次对话
            </Button>
            <DraftDesk mode="create" triggerLabel="把说明起草成新条目" />
          </div>
        </form>
      </div>
      <aside className="text-sm leading-7 text-muted-foreground lg:sticky lg:top-28 lg:self-start">
        <p className="font-serif text-lg text-foreground">怎么读回答</p>
        <p className="mt-2">链接指向本库条目。没有链接的句子，不要当成文库已经写过。</p>
        <p className="mt-2">对话保存在这个浏览器会话里，关闭标签后不一定还在。它不会上传到别处，除非你按下提问，那时问题文本会连同摘录发给你配置的接口。</p>
      </aside>
    </div>
  );
}

function titleOf(corpus: ReturnType<typeof useCorpus>, kind: Kind, slug: string) {
  return corpus.get(kind, slug) ? entryTitle(corpus.get(kind, slug)!) : slug;
}

function AnswerText({ text }: { text: string }) {
  const blocks = text.split(/\n\n+/);
  return (
    <div className="reading mt-2 space-y-3">
      {blocks.map((block, index) => {
        const lines = block.split("\n").filter(Boolean);
        if (lines.every((line) => line.trim().startsWith("- "))) {
          return (
            <ul key={index} className="space-y-1">
              {lines.map((line) => (
                <li key={line}>
                  <Inline text={line.replace(/^\s*-\s*/, "")} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index}>
            <Inline text={block} />
          </p>
        );
      })}
    </div>
  );
}

function Inline({ text }: { text: string }) {
  const corpus = useCorpus();
  const bits = text.split(/(\[\[[a-z]+:[a-z0-9-]+\|[^\]]+\]\]|\*\*[^*]+\*\*)/g);
  return (
    <>
      {bits.map((bit, index) => {
        const cite = bit.match(/^\[\[(method|thinker|theory):([a-z0-9-]+)\|([^\]]+)\]\]$/);
        if (cite) {
          const kind = cite[1] as Kind;
          const slug = cite[2];
          const label = cite[3];
          if (!corpus.get(kind, slug)) return <span key={index}>{label}</span>;
          return (
            <Link key={index} href={entryPath(kind, slug)} className="text-cinnabar underline-offset-4 hover:underline">
              {label}
            </Link>
          );
        }
        const bold = bit.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={index}>{bold[1]}</strong>;
        return <span key={index}>{bit}</span>;
      })}
    </>
  );
}
