export interface AiConfig {
  apiKey: string;
  baseUrl: string;
  model: string;
}

interface ConfigBody {
  useEnv?: boolean;
  apiKey?: string;
  baseUrl?: string;
  model?: string;
}

export function resolveAiConfig(body: ConfigBody, fallbackModel: string): { config: AiConfig | null; error?: string } {
  const useEnv = Boolean(body.useEnv);
  let apiKey = (useEnv ? process.env.OPENAI_API_KEY : body.apiKey)?.trim() || "";
  const baseUrl = cleanBase(
    body.baseUrl || (useEnv ? process.env.OPENAI_BASE_URL : "") || "https://api.openai.com/v1",
  );
  const model = body.model?.trim() || (useEnv ? process.env.OPENAI_MODEL : "") || fallbackModel;

  let parsed: URL;
  try {
    parsed = new URL(baseUrl);
  } catch {
    return { config: null, error: "接口地址不是有效的 URL。" };
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { config: null, error: "接口地址只支持 http 或 https。" };
  }
  if (parsed.hostname === "169.254.169.254" || parsed.hostname === "metadata.google.internal") {
    return { config: null, error: "这个地址不能作为模型接口。" };
  }

  if (!apiKey && /^(localhost|127\.0\.0\.1)$/.test(parsed.hostname)) {
    apiKey = "ollama";
  }
  if (!apiKey) {
    return {
      config: null,
      error: "还没有密钥。请在设置中填写，或在服务器环境变量 OPENAI_API_KEY 中配置后勾选使用环境变量。",
    };
  }

  return { config: { apiKey, baseUrl, model } };
}

export function cleanBase(url: string): string {
  return url.trim().replace(/\/+$/, "");
}

export async function callUpstream(baseUrl: string, apiKey: string, path: string, payload: unknown) {
  try {
    const response = await fetch(`${cleanBase(baseUrl)}${path}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(90_000),
    });
    const text = await response.text();
    return { ok: response.ok, status: response.status, text };
  } catch (error) {
    const message = error instanceof Error ? error.message : "未知网络错误";
    const refused = /ECONNREFUSED|fetch failed|ENOTFOUND|timed out|Timeout|abort/i.test(message);
    return {
      ok: false,
      status: 502,
      text: JSON.stringify({
        error: {
          message: refused
            ? "连不上这个接口。请确认地址能从运行本网站的机器访问。127.0.0.1 指的是服务器本机，不是另一台电脑上的浏览器。"
            : "调用接口失败。",
          detail: message,
        },
      }),
    };
  }
}

export function readProviderError(text: string, status: number): { error: string; detail?: string } {
  try {
    const data = JSON.parse(text) as {
      error?: { message?: string; detail?: string } | string;
      message?: string;
    };
    if (typeof data.error === "string") return { error: data.error };
    if (data.error?.message) return { error: data.error.message, detail: data.error.detail };
    if (data.message) return { error: data.message };
  } catch {
    // 上游返回的不是 JSON
  }
  const detail = text.replace(/\s+/g, " ").slice(0, 280);
  return { error: `接口返回 ${status}`, detail };
}

export function messageText(content: unknown): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === "string") return part;
        if (part && typeof part === "object" && "text" in part) return String((part as { text: unknown }).text);
        return "";
      })
      .join("");
  }
  return "";
}
