"use client";

import { useState, useSyncExternalStore } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCorpus } from "@/components/corpus-provider";
import { useAiStatus } from "@/components/use-ai";
import { completeChat, corpusStamp, embedBatch } from "@/lib/ai";
import { providerById, PROVIDERS } from "@/lib/providers";
import { entryKey, entryTitle } from "@/lib/types";
import {
  clearEmbeddings,
  getEmbeddingModelSnapshot,
  getSettingsServerSnapshot,
  getSettingsSnapshot,
  saveEmbeddings,
  saveSettings,
  subscribeEmbeddings,
  subscribeSettings,
  type AiSettings,
  type LibraryState,
} from "@/lib/storage";
import { parseEntry } from "@/lib/schema";

export function SettingsScreen() {
  const corpus = useCorpus();
  const ai = useAiStatus();
  const settings = useSyncExternalStore(subscribeSettings, getSettingsSnapshot, getSettingsServerSnapshot);
  const indexModel = useSyncExternalStore(subscribeEmbeddings, getEmbeddingModelSnapshot, () => "");
  const [showKey, setShowKey] = useState(false);
  const [testMessage, setTestMessage] = useState("");
  const [testing, setTesting] = useState(false);
  const [indexMessage, setIndexMessage] = useState("");
  const [indexing, setIndexing] = useState(false);
  const [importMessage, setImportMessage] = useState("");

  function patch(partial: Partial<AiSettings>) {
    saveSettings({ ...getSettingsSnapshot(), ...partial });
  }

  const preset = providerById(settings.providerId);

  async function testConnection() {
    setTesting(true);
    setTestMessage("");
    try {
      const content = await completeChat(
        { settings, envActive: ai.env.envConfigured },
        [{ role: "user", content: "请只回复：已连通" }],
        0,
      );
      setTestMessage(content.includes("已连通") ? "已连通。接口接受了这把密钥和模型名。" : `接口有返回：${content.slice(0, 160)}`);
    } catch (caught) {
      setTestMessage(caught instanceof Error ? caught.message : "测试失败");
    } finally {
      setTesting(false);
    }
  }

  async function buildIndex() {
    setIndexing(true);
    setIndexMessage("");
    try {
      const entries = corpus.entries;
      const vectors: Record<string, number[]> = {};
      for (let index = 0; index < entries.length; index += 8) {
        const batch = entries.slice(index, index + 8);
        setIndexMessage(`正在编码 ${index + 1}–${Math.min(index + 8, entries.length)} / ${entries.length}`);
        const embeddings = await embedBatch(
          { settings, envActive: ai.env.envConfigured },
          batch.map((entry) => `${entryTitle(entry)}\n${entry.summary}\n${entry.aliases.join(" ")}`),
        );
        batch.forEach((entry, offset) => {
          vectors[entryKey(entry.kind, entry.slug)] = embeddings[offset];
        });
      }
      const stamp = corpusStamp(entries.map((entry) => `${entryKey(entry.kind, entry.slug)}:${entry.updatedAt ?? ""}:${entry.summary}`));
      saveEmbeddings({ model: settings.embeddingModel.trim(), stamp, vectors });
      setIndexMessage(`语义索引已保存在这台浏览器，共 ${entries.length} 条。`);
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "建立索引失败";
      setIndexMessage(/quota/i.test(message) ? "浏览器存储空间不够，索引没有保存。词条检索和问答不受影响。" : message);
    } finally {
      setIndexing(false);
    }
  }

  function exportLibrary() {
    const blob = new Blob([JSON.stringify(corpus.library, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "jingwei-library.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function importLibrary(file: File) {
    setImportMessage("");
    try {
      const raw = JSON.parse(await file.text()) as LibraryState;
      if (!raw || raw.version !== 1 || !raw.overrides) {
        setImportMessage("这个文件不是经纬的修订导出。");
        return;
      }
      const overrides: LibraryState["overrides"] = {};
      const rejected: string[] = [];
      for (const [key, value] of Object.entries(raw.overrides)) {
        const parsed = parseEntry(value);
        if (parsed.entry) overrides[key] = { ...parsed.entry, local: true };
        else rejected.push(key);
      }
      corpus.replaceLibrary({ version: 1, overrides, updatedAt: new Date().toISOString() });
      setImportMessage(`已导入 ${Object.keys(overrides).length} 条。${rejected.length ? `有 ${rejected.length} 条结构不合格，被跳过。` : ""}`);
    } catch {
      setImportMessage("文件无法读取。");
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <p className="text-xs tracking-[0.18em] text-muted-foreground">设置</p>
      <h1 className="mt-2 font-serif text-4xl">连接你自己的模型</h1>
      <p className="reading mt-4">
        密钥只写在这台浏览器的 localStorage。提问时，浏览器把它发给正在运行本网站的 Next.js 服务器，由服务器转发到你填写的地址。服务器不把密钥写入磁盘。不要在公用电脑上保存密钥。
      </p>
      <section className="mt-8 space-y-4 border border-border bg-card p-4 sm:p-6">
        <div className="space-y-2">
          <Label htmlFor="provider">服务商</Label>
          <select
            id="provider"
            className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-sm"
            value={settings.providerId}
            onChange={(event) => {
              const next = providerById(event.target.value);
              patch({
                providerId: next.id,
                baseUrl: next.baseUrl,
                model: next.model || settings.model,
                embeddingModel: next.embeddingModel,
              });
            }}
          >
            {PROVIDERS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
          <p className="text-sm text-muted-foreground">{preset.note}</p>
        </div>
        <Field label="接口地址" id="base-url">
          <Input id="base-url" value={settings.baseUrl} onChange={(event) => patch({ baseUrl: event.target.value })} />
        </Field>
        <Field label="对话模型" id="model">
          <Input id="model" value={settings.model} onChange={(event) => patch({ model: event.target.value })} />
        </Field>
        <Field label="嵌入模型（可空）" id="embedding">
          <Input
            id="embedding"
            value={settings.embeddingModel}
            placeholder="例如 text-embedding-3-small"
            onChange={(event) => patch({ embeddingModel: event.target.value })}
          />
        </Field>
        <Field label="API 密钥" id="api-key">
          <div className="flex gap-2">
            <Input
              id="api-key"
              type={showKey ? "text" : "password"}
              autoComplete="off"
              value={settings.apiKey}
              onChange={(event) => patch({ apiKey: event.target.value })}
            />
            <Button type="button" variant="outline" onClick={() => setShowKey((value) => !value)}>
              {showKey ? "隐藏" : "显示"}
            </Button>
          </div>
        </Field>
        <label className="flex items-start gap-2 text-sm leading-6">
          <input
            type="checkbox"
            className="mt-1"
            checked={settings.useEnv}
            onChange={(event) => patch({ useEnv: event.target.checked })}
          />
          <span>
            使用服务器环境变量 <code>OPENAI_API_KEY</code>，不把浏览器里的密钥发去接口。地址和模型仍以本页为准。
            {ai.env.envConfigured ? " 当前服务器已配置密钥。" : " 当前服务器没有读到这个变量。"}
            {ai.env.envModel ? ` 环境变量中的模型名是 ${ai.env.envModel}。` : ""}
          </span>
        </label>
        {ai.env.envBaseUrl ? (
          <Button
            type="button"
            variant="secondary"
            onClick={() =>
              patch({
                baseUrl: ai.env.envBaseUrl || settings.baseUrl,
                model: ai.env.envModel || settings.model,
                embeddingModel: ai.env.envEmbeddingModel || settings.embeddingModel,
              })
            }
          >
            填入环境变量中的地址和模型
          </Button>
        ) : null}
        <div className="flex flex-wrap gap-2">
          <Button type="button" disabled={testing} onClick={() => void testConnection()}>
            {testing ? "正在测试…" : "测试连接"}
          </Button>
        </div>
        {testMessage ? <p className="text-sm leading-6">{testMessage}</p> : null}
      </section>

      <section className="mt-6 space-y-3 border border-border bg-card p-4 sm:p-6">
        <h2 className="font-serif text-2xl">语义索引</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          这一步会为每条摘要请求嵌入接口，并把向量存在 localStorage。没有嵌入模型时，检索页的词条匹配和模型重组仍然可用。
          {indexModel ? ` 现有索引模型：${indexModel}。` : " 还没有索引。"}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" disabled={indexing || !settings.embeddingModel.trim()} onClick={() => void buildIndex()}>
            {indexing ? "正在建立…" : "建立或重建语义索引"}
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              clearEmbeddings();
              setIndexMessage("已清除本机语义索引。");
            }}
          >
            清除索引
          </Button>
        </div>
        {indexMessage ? <p className="text-sm leading-6">{indexMessage}</p> : null}
      </section>

      <section className="mt-6 space-y-3 border border-border bg-card p-4 sm:p-6">
        <h2 className="font-serif text-2xl">本机修订</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          当前有 {corpus.overrideCount} 条修订。它们覆盖同名种子条目，或作为新条目出现。清除后回到种子文库，此操作只影响这台浏览器。
        </p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" onClick={exportLibrary}>
            导出修订
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (window.confirm("清除这台浏览器里的全部修订？种子文库会重新显示。")) corpus.clearLibrary();
            }}
          >
            清除全部修订
          </Button>
        </div>
        <Label htmlFor="import-file">导入修订 JSON</Label>
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="import-file" className={buttonVariants({ variant: "outline" })}>
            选择 JSON 文件
          </label>
          <input
            id="import-file"
            type="file"
            accept="application/json"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void importLibrary(file);
            }}
          />
        </div>
        {importMessage ? <p className="text-sm leading-6">{importMessage}</p> : null}
        <p className="text-xs text-muted-foreground">导入会替换当前的本机修订，不会删除种子文件。若要先备份，请先导出。</p>
      </section>

      <section className="mt-6 text-sm leading-7 text-muted-foreground">
        <h2 className="font-serif text-2xl text-foreground">环境变量</h2>
        <p className="mt-2">
          也可以在运行网站的机器上设置 <code>OPENAI_API_KEY</code>、<code>OPENAI_BASE_URL</code>、<code>OPENAI_MODEL</code> 和 <code>OPENAI_EMBEDDING_MODEL</code>。把网站公开到网上并配置密钥时，任何能打开页面的人都能消耗这把密钥。这个应用是为本地阅读准备的。
        </p>
        <p className="mt-2">
          请求从服务器发出。填写 <code>127.0.0.1</code> 时，指的是运行 <code>npm run dev</code> 的那台机器。
        </p>
      </section>
    </div>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}
