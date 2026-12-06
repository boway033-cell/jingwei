"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useCorpus } from "@/components/corpus-provider";
import { EntryBodyPreview } from "@/components/entry-preview";
import { useAiStatus } from "@/components/use-ai";
import { completeChat, extractJson } from "@/lib/ai";
import { catalogLine } from "@/lib/text";
import { DRAFT_SYSTEM, ENTRY_SHAPE } from "@/lib/prompts";
import { lockKindAndSlug, parseEntry } from "@/lib/schema";
import { entryPath, KIND_LABEL } from "@/lib/kinds";
import type { Entry, Kind } from "@/lib/types";
import { entryTitle } from "@/lib/types";
import Link from "next/link";

export function DraftDesk({
  mode,
  kind,
  current,
  triggerLabel,
}: {
  mode: "create" | "revise";
  kind?: Kind;
  current?: Entry;
  triggerLabel: string;
}) {
  const router = useRouter();
  const corpus = useCorpus();
  const ai = useAiStatus();
  const [open, setOpen] = useState(false);
  const [instruction, setInstruction] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [issues, setIssues] = useState<string[]>([]);
  const [draft, setDraft] = useState<Entry | null>(null);
  const [jsonText, setJsonText] = useState("");
  const fixedKind = mode === "revise" ? current?.kind : kind;

  const catalog = useMemo(
    () => corpus.entries.map((entry) => catalogLine(entry)).join("\n"),
    [corpus.entries],
  );

  function reset() {
    setError("");
    setIssues([]);
    setDraft(null);
    setJsonText("");
  }

  async function draftWithModel() {
    setBusy(true);
    setError("");
    setIssues([]);
    try {
      const task =
        mode === "revise" && current
          ? `请修订已有条目，必须保持 kind=${current.kind}、slug=${current.slug}。`
          : `请新写一个${fixedKind ? KIND_LABEL[fixedKind] : ""}条目。kind 必须是 ${fixedKind ?? "method、thinker 或 theory"}。`;
      const content = await completeChat(ai.call, [
        { role: "system", content: DRAFT_SYSTEM },
        {
          role: "user",
          content: `${task}\n\n用户说明：\n${instruction.trim() || "请在不编造文献的前提下，把条目写得更完整、更便于本科生核对。"}\n\n已有目录（related 只能使用其中的 slug）：\n${catalog}\n\n${
            current ? `当前条目：\n${JSON.stringify(current)}\n` : ""
          }\n结构说明：\n${ENTRY_SHAPE}`,
        },
      ], 0.4);
      acceptRaw(content);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "起草失败");
    } finally {
      setBusy(false);
    }
  }

  function acceptRaw(content: string) {
    try {
      let parsed = extractJson(content);
      if (parsed && typeof parsed === "object" && fixedKind) {
        parsed = { ...(parsed as object), kind: fixedKind };
      }
      if (mode === "revise" && current && parsed && typeof parsed === "object") {
        parsed = lockKindAndSlug(parsed as Entry, current.kind, current.slug);
      }
      const result = parseEntry(parsed);
      setJsonText(JSON.stringify(parsed, null, 2));
      setDraft(result.entry);
      setIssues(result.issues);
      if (!result.entry) setError("稿件还不能写入。可以改下面的 JSON，或换一种说法再起草。");
      else setError("");
    } catch (caught) {
      setDraft(null);
      setJsonText(content);
      setIssues([]);
      setError(caught instanceof Error ? caught.message : "无法解析模型输出");
    }
  }

  function recheck() {
    try {
      let parsed = JSON.parse(jsonText) as unknown;
      if (mode === "revise" && current && parsed && typeof parsed === "object") {
        parsed = lockKindAndSlug(parsed as Entry, current.kind, current.slug);
        setJsonText(JSON.stringify(parsed, null, 2));
      }
      const result = parseEntry(parsed);
      setDraft(result.entry);
      setIssues(result.issues);
      setError(result.entry ? "" : "JSON 已读到，但还不符合条目结构。");
    } catch (caught) {
      setDraft(null);
      setIssues([]);
      setError(caught instanceof Error ? caught.message : "JSON 无法解析");
    }
  }

  function apply() {
    if (!draft) return;
    corpus.apply(draft);
    setOpen(false);
    router.push(entryPath(draft.kind, draft.slug));
  }

  const exists = draft ? corpus.get(draft.kind, draft.slug) : undefined;

  return (
    <>
      <Button variant="outline" type="button" onClick={() => setOpen(true)}>
        {triggerLabel}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-3xl max-h-[min(90vh,920px)] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{mode === "revise" ? `修订「${current ? entryTitle(current) : ""}」` : "起草新条目"}</DialogTitle>
            <DialogDescription>
              模型只生成预览。你确认后，条目才写入这台浏览器，不会改动仓库里的种子文件。
            </DialogDescription>
          </DialogHeader>
          {!ai.configured ? (
            <div className="rounded-lg border border-border bg-muted/60 p-3 text-sm">
              还没有可用的模型接口。浏览和词条检索不需要它。
              <Link href="/settings" className="ml-2 text-cinnabar underline-offset-4 hover:underline">
                去设置连接
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              <Textarea
                value={instruction}
                onChange={(event) => setInstruction(event.target.value)}
                placeholder={
                  mode === "revise"
                    ? "例如：补一条中国研究里的限度，并改写容易和邻近概念混淆的那一段。"
                    : "例如：增加「制度民族志」条目，说明多萝西·史密斯如何从日常文本追踪统治关系。"
                }
                className="min-h-24"
              />
              <Button disabled={busy} onClick={() => void draftWithModel()}>
                {busy ? "正在起草…" : "生成预览"}
              </Button>
            </div>
          )}
          {error ? <p className="text-sm text-cinnabar">{error}</p> : null}
          {issues.length ? (
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {issues.map((issue) => (
                <li key={issue}>{issue}</li>
              ))}
            </ul>
          ) : null}
          {jsonText ? (
            <div>
              <p className="mb-2 text-xs tracking-wide text-muted-foreground">
                结构化稿件，可直接改。著作和延伸阅读可以加 url，只接受 https 链接；留空则只显示书目。
              </p>
              <Textarea value={jsonText} onChange={(event) => setJsonText(event.target.value)} className="min-h-40 font-mono text-xs" />
              <Button variant="secondary" className="mt-2" onClick={recheck}>
                按此 JSON 重新校验
              </Button>
            </div>
          ) : null}
          {draft ? (
            <div className="border border-border bg-card p-4">
              <EntryBodyPreview entry={draft} />
            </div>
          ) : null}
          <DialogFooter>
            <Button variant="outline" onClick={reset}>
              清空稿件
            </Button>
            <Button disabled={!draft || issues.length > 0} onClick={apply}>
              {exists ? "确认覆盖本机中的同名条目" : "确认写入本机文库"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
