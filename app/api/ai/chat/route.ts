import { callUpstream, messageText, readProviderError, resolveAiConfig } from "@/lib/upstream";

interface ChatBody {
  useEnv?: boolean;
  apiKey?: string;
  baseUrl?: string;
  model?: string;
  temperature?: number;
  messages?: { role: string; content: string }[];
}

export async function POST(request: Request) {
  let body: ChatBody;
  try {
    body = (await request.json()) as ChatBody;
  } catch {
    return Response.json({ error: "请求不是有效的 JSON。" }, { status: 400 });
  }

  if (!body.messages?.length) {
    return Response.json({ error: "缺少对话内容。" }, { status: 400 });
  }

  const resolved = resolveAiConfig(body, "gpt-4o-mini");
  if (!resolved.config) {
    return Response.json({ error: resolved.error }, { status: 400 });
  }

  const upstream = await callUpstream(resolved.config.baseUrl, resolved.config.apiKey, "/chat/completions", {
    model: resolved.config.model,
    temperature: body.temperature ?? 0.3,
    messages: body.messages,
  });

  let data: { choices?: { message?: { content?: unknown } }[] };
  try {
    data = JSON.parse(upstream.text) as { choices?: { message?: { content?: unknown } }[] };
  } catch {
    const failure = readProviderError(upstream.text, upstream.status);
    return Response.json(failure, { status: 502 });
  }

  if (!upstream.ok) {
    return Response.json(readProviderError(upstream.text, upstream.status), { status: upstream.status });
  }

  const content = messageText(data.choices?.[0]?.message?.content).trim();
  if (!content) {
    return Response.json({ error: "模型返回了空内容。" }, { status: 502 });
  }
  return Response.json({ content });
}
