import type { AiSettings } from "./storage";

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface AiCall {
  settings: AiSettings;
  envActive: boolean;
}

export function aiReady(settings: AiSettings, envConfigured: boolean): boolean {
  if (settings.useEnv && envConfigured) return true;
  if (settings.apiKey.trim()) return true;
  return /localhost|127\.0\.0\.1/.test(settings.baseUrl);
}

export async function completeChat(call: AiCall, messages: ChatMessage[], temperature = 0.3): Promise<string> {
  const response = await fetch("/api/ai/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      useEnv: call.settings.useEnv && call.envActive,
      apiKey: call.settings.useEnv && call.envActive ? "" : call.settings.apiKey,
      baseUrl: call.settings.baseUrl,
      model: call.settings.model,
      temperature,
      messages,
    }),
  });
  const data = (await response.json()) as { content?: string; error?: string; detail?: string };
  if (!response.ok || !data.content) {
    const detail = data.detail ? `（${data.detail}）` : "";
    throw new Error((data.error || "模型没有返回内容") + detail);
  }
  return data.content;
}

export async function embedBatch(call: AiCall, input: string[]): Promise<number[][]> {
  const response = await fetch("/api/ai/embeddings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      useEnv: call.settings.useEnv && call.envActive,
      apiKey: call.settings.useEnv && call.envActive ? "" : call.settings.apiKey,
      baseUrl: call.settings.baseUrl,
      model: call.settings.embeddingModel,
      input,
    }),
  });
  const data = (await response.json()) as { embeddings?: number[][]; error?: string; detail?: string };
  if (!response.ok || !data.embeddings) {
    const detail = data.detail ? `（${data.detail}）` : "";
    throw new Error((data.error || "没有得到向量") + detail);
  }
  return data.embeddings;
}

export function extractJson(text: string): unknown {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const raw = fenced ? fenced[1] : trimmed;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) {
    throw new Error("模型没有返回可解析的 JSON 对象");
  }
  return JSON.parse(raw.slice(start, end + 1)) as unknown;
}

export function cosine(a: number[], b: number[]): number {
  const length = Math.min(a.length, b.length);
  let dot = 0;
  let left = 0;
  let right = 0;
  for (let index = 0; index < length; index += 1) {
    dot += a[index] * b[index];
    left += a[index] * a[index];
    right += b[index] * b[index];
  }
  if (left === 0 || right === 0) return 0;
  return dot / (Math.sqrt(left) * Math.sqrt(right));
}

export function corpusStamp(parts: string[]): string {
  let hash = 5381;
  const raw = parts.join("|");
  for (let index = 0; index < raw.length; index += 1) {
    hash = (hash * 33) ^ raw.charCodeAt(index);
  }
  return (hash >>> 0).toString(16);
}
