export interface ProviderPreset {
  id: string;
  name: string;
  baseUrl: string;
  model: string;
  embeddingModel: string;
  note: string;
}

export const PROVIDERS: ProviderPreset[] = [
  {
    id: "openai",
    name: "OpenAI",
    baseUrl: "https://api.openai.com/v1",
    model: "gpt-4o-mini",
    embeddingModel: "text-embedding-3-small",
    note: "官方 Chat Completions。嵌入模型可留空。",
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    baseUrl: "https://openrouter.ai/api/v1",
    model: "openai/gpt-4o-mini",
    embeddingModel: "",
    note: "用同一把密钥调用多家模型，模型名需带服务商前缀。",
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    baseUrl: "https://api.deepseek.com/v1",
    model: "deepseek-chat",
    embeddingModel: "",
    note: "兼容 Chat Completions。",
  },
  {
    id: "moonshot",
    name: "Moonshot（月之暗面）",
    baseUrl: "https://api.moonshot.cn/v1",
    model: "moonshot-v1-8k",
    embeddingModel: "",
    note: "长文库摘录更适合 32k 或 128k 模型。",
  },
  {
    id: "dashscope",
    name: "通义千问（兼容模式）",
    baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    model: "qwen-plus",
    embeddingModel: "",
    note: "使用阿里云兼容 OpenAI 的地址，不是旧版原生地址。",
  },
  {
    id: "groq",
    name: "Groq",
    baseUrl: "https://api.groq.com/openai/v1",
    model: "llama-3.3-70b-versatile",
    embeddingModel: "",
    note: "速度较快。模型名会随 Groq 目录变化。",
  },
  {
    id: "ollama",
    name: "Ollama（本机）",
    baseUrl: "http://127.0.0.1:11434/v1",
    model: "qwen2.5:7b",
    embeddingModel: "",
    note: "密钥可留空。127.0.0.1 指运行本网站的那台机器，不是另一台电脑上的浏览器。",
  },
  {
    id: "custom",
    name: "自定义",
    baseUrl: "https://api.openai.com/v1",
    model: "",
    embeddingModel: "",
    note: "任何提供 /chat/completions 的 OpenAI 兼容服务。",
  },
];

export function providerById(id: string): ProviderPreset {
  return PROVIDERS.find((item) => item.id === id) ?? PROVIDERS[PROVIDERS.length - 1];
}
