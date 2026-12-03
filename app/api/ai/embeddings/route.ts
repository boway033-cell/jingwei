import { callUpstream, readProviderError, resolveAiConfig } from "@/lib/upstream";

interface EmbeddingBody {
  useEnv?: boolean;
  apiKey?: string;
  baseUrl?: string;
  model?: string;
  input?: string[];
}

export async function POST(request: Request) {
  let body: EmbeddingBody;
  try {
    body = (await request.json()) as EmbeddingBody;
  } catch {
    return Response.json({ error: "请求不是有效的 JSON。" }, { status: 400 });
  }

  const input = (body.input || []).map((item) => item.slice(0, 4000)).filter(Boolean);
  if (!input.length) return Response.json({ error: "没有需要编码的文本。" }, { status: 400 });
  if (!body.model?.trim()) {
    return Response.json({ error: "还没有填写嵌入模型。语义索引是可选项，不填也不影响词条检索和问答。" }, { status: 400 });
  }

  const resolved = resolveAiConfig(body, body.model);
  if (!resolved.config) return Response.json({ error: resolved.error }, { status: 400 });

  const upstream = await callUpstream(resolved.config.baseUrl, resolved.config.apiKey, "/embeddings", {
    model: body.model.trim(),
    input,
  });

  let data: { data?: { embedding?: number[]; index?: number }[] };
  try {
    data = JSON.parse(upstream.text) as { data?: { embedding?: number[]; index?: number }[] };
  } catch {
    return Response.json(readProviderError(upstream.text, upstream.status), { status: 502 });
  }
  if (!upstream.ok) {
    return Response.json(readProviderError(upstream.text, upstream.status), { status: upstream.status });
  }

  const rows = [...(data.data || [])].sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  const embeddings = rows.map((row) => row.embedding || []);
  if (embeddings.length !== input.length || embeddings.some((item) => item.length === 0)) {
    return Response.json({ error: "嵌入接口的返回数量和输入对不上。" }, { status: 502 });
  }
  return Response.json({ embeddings });
}
