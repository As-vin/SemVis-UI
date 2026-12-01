export interface AIConfig {
  id: string;
  name: string;
  provider: string;
  apiKey: string;
  model: string;
  baseUrl: string;
  isDefault: boolean;
  temperature?: number;
  maxTokens?: number;
}

export interface AIConfigStatus {
  configId: string;
  lastTestedAt: number;
  result: "success" | "fail" | "unknown";
  latency?: number;
  error?: string;
}

export interface ProviderTemplate {
  key: string;
  label: string;
  defaultBaseUrl: string;
  apiType: "openai" | "claude" | "gemini";
  needApiKey: boolean;
  models: string[];
}

export const PROVIDER_TEMPLATES: ProviderTemplate[] = [
  {
    key: "openai",
    label: "OpenAI",
    defaultBaseUrl: "https://api.openai.com/v1",
    apiType: "openai",
    needApiKey: true,
    models: ["gpt-4.1", "gpt-4.1-mini", "gpt-4.1-nano", "gpt-4o", "gpt-4o-mini", "gpt-4-turbo", "o3-mini", "o1", "o1-mini"],
  },
  {
    key: "azure",
    label: "Azure OpenAI",
    defaultBaseUrl: "",
    apiType: "openai",
    needApiKey: true,
    models: ["gpt-4o", "gpt-4", "gpt-35-turbo"],
  },
  {
    key: "claude",
    label: "Claude (Anthropic)",
    defaultBaseUrl: "https://api.anthropic.com/v1",
    apiType: "claude",
    needApiKey: true,
    models: ["claude-3-7-sonnet-20250219", "claude-3-5-sonnet-20241022", "claude-3-5-haiku-20241022", "claude-3-opus-20240229"],
  },
  {
    key: "gemini",
    label: "Gemini (Google)",
    defaultBaseUrl: "https://generativelanguage.googleapis.com/v1beta",
    apiType: "gemini",
    needApiKey: true,
    models: ["gemini-2.5-pro", "gemini-2.5-flash", "gemini-2.0-pro", "gemini-2.0-flash", "gemini-1.5-pro", "gemini-1.5-flash"],
  },
  {
    key: "deepseek",
    label: "DeepSeek",
    defaultBaseUrl: "https://api.deepseek.com/v1",
    apiType: "openai",
    needApiKey: true,
    models: ["deepseek-v4-pro", "deepseek-v4-flash", "deepseek-chat", "deepseek-reasoner", "deepseek-coder"],
  },
  {
    key: "moonshot",
    label: "Moonshot (Kimi)",
    defaultBaseUrl: "https://api.moonshot.cn/v1",
    apiType: "openai",
    needApiKey: true,
    models: ["kimi-k2", "kimi-latest", "moonshot-v1-8k", "moonshot-v1-32k", "moonshot-v1-128k"],
  },
  {
    key: "zhipu",
    label: "智谱 AI (GLM)",
    defaultBaseUrl: "https://open.bigmodel.cn/api/paas/v4",
    apiType: "openai",
    needApiKey: true,
    models: ["glm-4-plus", "glm-4", "glm-4-air", "glm-4-long", "glm-4-flash", "glm-4v"],
  },
  {
    key: "dashscope",
    label: "阿里通义 (DashScope)",
    defaultBaseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    apiType: "openai",
    needApiKey: true,
    models: ["qwen3", "qwen3-coder", "qwen-max", "qwen-max-latest", "qwen-plus", "qwen-turbo", "qwen-coder-plus"],
  },
  {
    key: "qianfan",
    label: "百度千帆",
    defaultBaseUrl: "https://qianfan.baidubce.com/v2",
    apiType: "openai",
    needApiKey: true,
    models: ["ernie-4.5", "ernie-4.0-turbo", "ernie-x1", "ernie-3.5", "ernie-speed"],
  },
  {
    key: "siliconflow",
    label: "硅基流动",
    defaultBaseUrl: "https://api.siliconflow.cn/v1",
    apiType: "openai",
    needApiKey: true,
    models: [
      "deepseek-ai/DeepSeek-V3",
      "deepseek-ai/DeepSeek-R1",
      "Qwen/Qwen3-235B-A22B",
      "Qwen/Qwen2.5-72B-Instruct",
      "THUDM/GLM-4-9B-Chat",
      "meta-llama/Llama-3.3-70B-Instruct",
    ],
  },
  {
    key: "openrouter",
    label: "OpenRouter",
    defaultBaseUrl: "https://openrouter.ai/api/v1",
    apiType: "openai",
    needApiKey: true,
    models: [
      "openai/gpt-4o",
      "anthropic/claude-3.7-sonnet",
      "google/gemini-2.5-pro",
      "deepseek/deepseek-chat",
      "meta-llama/llama-3.3-70b-instruct",
    ],
  },
  {
    key: "xai",
    label: "xAI (Grok)",
    defaultBaseUrl: "https://api.x.ai/v1",
    apiType: "openai",
    needApiKey: true,
    models: ["grok-3", "grok-3-mini", "grok-2", "grok-2-vision"],
  },
  {
    key: "doubao",
    label: "字节跳动 (豆包)",
    defaultBaseUrl: "https://ark.cn-beijing.volces.com/api/v3",
    apiType: "openai",
    needApiKey: true,
    models: ["doubao-pro-256k", "doubao-pro-32k", "doubao-lite-32k", "doubao-vision-pro-32k"],
  },
  {
    key: "minimax",
    label: "MiniMax",
    defaultBaseUrl: "https://api.minimax.chat/v1",
    apiType: "openai",
    needApiKey: true,
    models: ["abab7", "abab6.5s", "abab6.5"],
  },
  {
    key: "spark",
    label: "讯飞星火",
    defaultBaseUrl: "https://spark-api-open.xf-yun.com/v1",
    apiType: "openai",
    needApiKey: true,
    models: ["4.0Ultra", "max-32k", "pro-128k", "lite"],
  },
  {
    key: "stepfun",
    label: "阶跃星辰",
    defaultBaseUrl: "https://api.stepfun.com/v1",
    apiType: "openai",
    needApiKey: true,
    models: ["step-2-16k", "step-2-mini", "step-1-8k", "step-1-32k", "step-1-128k", "step-1-256k"],
  },
  {
    key: "baichuan",
    label: "百川智能",
    defaultBaseUrl: "https://api.baichuan-ai.com/v1",
    apiType: "openai",
    needApiKey: true,
    models: ["Baichuan4", "Baichuan3-Turbo", "Baichuan3-Turbo-128k"],
  },
  {
    key: "groq",
    label: "Groq",
    defaultBaseUrl: "https://api.groq.com/openai/v1",
    apiType: "openai",
    needApiKey: true,
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "mixtral-8x7b-32768", "gemma2-9b-it"],
  },
  {
    key: "ollama",
    label: "Ollama (本地)",
    defaultBaseUrl: "http://localhost:11434/v1",
    apiType: "openai",
    needApiKey: false,
    models: ["llama3.3", "qwen2.5", "phi4", "deepseek-r1", "mistral", "gemma2"],
  },
  {
    key: "custom",
    label: "自定义接口",
    defaultBaseUrl: "",
    apiType: "openai",
    needApiKey: true,
    models: ["custom-model"],
  },
];

export function getProviderTemplate(key: string): ProviderTemplate | undefined {
  // 兼容旧数据中的 "local" → "ollama"
  if (key === "local") return PROVIDER_TEMPLATES.find((p) => p.key === "ollama");
  return PROVIDER_TEMPLATES.find((p) => p.key === key);
}

const CONFIGS_KEY = "semvis_ai_configs";
const STATUSES_KEY = "semvis_ai_statuses";
const OLD_CONFIG_KEY = "semvis_ai_config";

function migrateOldConfig(): AIConfig[] | null {
  try {
    const old = localStorage.getItem(OLD_CONFIG_KEY);
    if (!old) return null;
    const parsed = JSON.parse(old);
    if (parsed && parsed.provider) {
      const provider = parsed.provider === "local" ? "ollama" : parsed.provider;
      const config: AIConfig = {
        id: `cfg_${Date.now()}`,
        name: `${provider} 默认`,
        provider,
        apiKey: parsed.apiKey || "",
        model: parsed.model || "",
        baseUrl: parsed.baseUrl || "",
        isDefault: true,
        temperature: 0.7,
        maxTokens: 8192,
      };
      localStorage.setItem(CONFIGS_KEY, JSON.stringify([config]));
      localStorage.removeItem(OLD_CONFIG_KEY);
      return [config];
    }
  } catch { /* ignore */ }
  return null;
}

export function loadAIConfigs(): AIConfig[] {
  try {
    const raw = localStorage.getItem(CONFIGS_KEY);
    if (raw) {
      const list: AIConfig[] = JSON.parse(raw);
      // 兼容旧数据：补充默认值
      return list.map((c) => ({
        temperature: 0.7,
        maxTokens: 8192,
        ...c,
        provider: c.provider === "local" ? "ollama" : c.provider,
      }));
    }
  } catch { /* ignore */ }
  const migrated = migrateOldConfig();
  if (migrated) return migrated;
  return [];
}

export function saveAIConfigs(configs: AIConfig[]) {
  localStorage.setItem(CONFIGS_KEY, JSON.stringify(configs));
}

export function loadAIStatuses(): Record<string, AIConfigStatus> {
  try {
    const raw = localStorage.getItem(STATUSES_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return {};
}

export function saveAIStatuses(statuses: Record<string, AIConfigStatus>) {
  localStorage.setItem(STATUSES_KEY, JSON.stringify(statuses));
}

export function getDefaultConfig(configs?: AIConfig[]): AIConfig | null {
  const list = configs || loadAIConfigs();
  return list.find((c) => c.isDefault) || list[0] || null;
}

export function generateConfigId(): string {
  return `cfg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
}

function getBaseUrl(config: AIConfig): string {
  if (config.baseUrl) return config.baseUrl.replace(/\/$/, "");
  const tpl = getProviderTemplate(config.provider);
  if (tpl?.defaultBaseUrl) return tpl.defaultBaseUrl.replace(/\/$/, "");
  return "";
}

function getApiType(config: AIConfig): "openai" | "claude" | "gemini" {
  const tpl = getProviderTemplate(config.provider);
  if (tpl) return tpl.apiType;
  // 兜底：无法识别时按 openai 兼容处理
  return "openai";
}

export async function testConnection(config: AIConfig): Promise<AIConfigStatus> {
  const start = Date.now();
  const baseUrl = getBaseUrl(config);
  const apiType = getApiType(config);

  try {
    let url: string;
    let body: unknown;
    let headers: Record<string, string> = { "Content-Type": "application/json" };

    if (apiType === "gemini") {
      const key = config.apiKey;
      url = `${baseUrl}/models/${config.model}:generateContent?key=${key}`;
      body = { contents: [{ role: "user", parts: [{ text: "Hi" }] }] };
    } else if (apiType === "claude") {
      url = `${baseUrl}/messages`;
      headers["x-api-key"] = config.apiKey;
      headers["anthropic-version"] = "2023-06-01";
      body = { model: config.model, max_tokens: 5, messages: [{ role: "user", content: "Hi" }] };
    } else {
      // OpenAI compatible (绝大多数厂商)
      url = `${baseUrl}/chat/completions`;
      if (config.apiKey) headers["Authorization"] = `Bearer ${config.apiKey}`;
      body = { model: config.model, messages: [{ role: "user", content: "Hi" }], max_tokens: 5 };
    }

    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });

    const latency = Date.now() - start;

    if (!res.ok) {
      const errText = await res.text().catch(() => "Unknown error");
      return {
        configId: config.id,
        lastTestedAt: Date.now(),
        result: "fail",
        latency,
        error: `${res.status} ${res.statusText}: ${errText.slice(0, 200)}`,
      };
    }

    return {
      configId: config.id,
      lastTestedAt: Date.now(),
      result: "success",
      latency,
    };
  } catch (err) {
    return {
      configId: config.id,
      lastTestedAt: Date.now(),
      result: "fail",
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
