import { AIConfig, getProviderTemplate } from "./ai-config";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
}

export type StreamChunk = { type: "text"; content: string } | { type: "done" } | { type: "error"; error: string };

function getBaseUrl(config: AIConfig): string {
  if (config.baseUrl) return config.baseUrl.replace(/\/$/, "");
  const tpl = getProviderTemplate(config.provider);
  if (tpl?.defaultBaseUrl) return tpl.defaultBaseUrl.replace(/\/$/, "");
  return "";
}

function getApiType(config: AIConfig): "openai" | "claude" | "gemini" {
  const tpl = getProviderTemplate(config.provider);
  if (tpl) return tpl.apiType;
  return "openai";
}

export async function sendChatMessage(
  config: AIConfig,
  messages: Array<{ role: string; content: string }>
): Promise<string> {
  const baseUrl = getBaseUrl(config);
  const apiType = getApiType(config);
  const temperature = config.temperature ?? 0.7;
  const maxTokens = config.maxTokens ?? 8192;

  if (apiType === "gemini") {
    const url = `${baseUrl}/models/${config.model}:generateContent?key=${config.apiKey}`;
    const body = {
      contents: messages.map((m) => ({
        role: m.role === "assistant" ? "model" : m.role,
        parts: [{ text: m.content }],
      })),
      generationConfig: {
        temperature,
        maxOutputTokens: maxTokens,
      },
    };
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Gemini API ${res.status}: ${err.slice(0, 200)}`);
    }
    const data = await res.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  }

  if (apiType === "claude") {
    const url = `${baseUrl}/messages`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": config.apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: config.model,
        max_tokens: maxTokens,
        temperature,
        messages: messages.filter((m) => m.role !== "system").map((m) => ({
          role: m.role,
          content: m.content,
        })),
      }),
    });
    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Claude API ${res.status}: ${err.slice(0, 200)}`);
    }
    const data = await res.json();
    return data.content?.[0]?.text || "";
  }

  // OpenAI compatible (OpenAI, DeepSeek, Moonshot, Zhipu, DashScope, QianFan, SiliconFlow, OpenRouter, Ollama, Azure, Custom, etc.)
  const url = `${baseUrl}/chat/completions`;
  const body: Record<string, unknown> = {
    model: config.model,
    messages,
    temperature,
    max_tokens: maxTokens,
  };
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API ${res.status}: ${err.slice(0, 200)}`);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}

export function sendChatMessageStream(
  config: AIConfig,
  messages: Array<{ role: string; content: string }>,
  onChunk: (chunk: StreamChunk) => void
): () => void {
  const baseUrl = getBaseUrl(config);
  const apiType = getApiType(config);
  const temperature = config.temperature ?? 0.7;
  const maxTokens = config.maxTokens ?? 8192;
  const abortController = new AbortController();

  const run = async () => {
    try {
      if (apiType === "gemini") {
        const url = `${baseUrl}/models/${config.model}:generateContent?key=${config.apiKey}`;
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: messages.map((m) => ({
              role: m.role === "assistant" ? "model" : m.role,
              parts: [{ text: m.content }],
            })),
            generationConfig: { temperature, maxOutputTokens: maxTokens },
          }),
          signal: abortController.signal,
        });
        if (!res.ok) {
          const err = await res.text();
          onChunk({ type: "error", error: `Gemini API ${res.status}: ${err.slice(0, 200)}` });
          return;
        }
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
        onChunk({ type: "text", content: text });
        onChunk({ type: "done" });
        return;
      }

      if (apiType === "claude") {
        const url = `${baseUrl}/messages`;
        const res = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": config.apiKey,
            "anthropic-version": "2023-06-01",
            "anthropic-dangerous-direct-browser-access": "true",
          },
          body: JSON.stringify({
            model: config.model,
            max_tokens: maxTokens,
            temperature,
            messages: messages.filter((m) => m.role !== "system").map((m) => ({
              role: m.role,
              content: m.content,
            })),
            stream: true,
          }),
          signal: abortController.signal,
        });
        if (!res.ok) {
          const err = await res.text();
          onChunk({ type: "error", error: `Claude API ${res.status}: ${err.slice(0, 200)}` });
          return;
        }
        const reader = res.body?.getReader();
        if (!reader) {
          onChunk({ type: "error", error: "No response body" });
          return;
        }
        const decoder = new TextDecoder();
        let buffer = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data: ")) continue;
            const jsonStr = trimmed.slice(6);
            if (jsonStr === "[DONE]") {
              onChunk({ type: "done" });
              return;
            }
            try {
              const json = JSON.parse(jsonStr);
              const text = json.delta?.text || json.content_block?.text || "";
              if (text) onChunk({ type: "text", content: text });
            } catch { /* ignore malformed json */ }
          }
        }
        onChunk({ type: "done" });
        return;
      }

      // OpenAI compatible streaming (SSE)
      const url = `${baseUrl}/chat/completions`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
        },
        body: JSON.stringify({
          model: config.model,
          messages,
          temperature,
          max_tokens: maxTokens,
          stream: true,
        }),
        signal: abortController.signal,
      });
      if (!res.ok) {
        const err = await res.text();
        onChunk({ type: "error", error: `API ${res.status}: ${err.slice(0, 200)}` });
        return;
      }
      const reader = res.body?.getReader();
      if (!reader) {
        onChunk({ type: "error", error: "No response body" });
        return;
      }
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data: ")) continue;
          const jsonStr = trimmed.slice(6);
          if (jsonStr === "[DONE]") {
            onChunk({ type: "done" });
            return;
          }
          try {
            const json = JSON.parse(jsonStr);
            const text = json.choices?.[0]?.delta?.content || "";
            if (text) onChunk({ type: "text", content: text });
          } catch { /* ignore malformed json */ }
        }
      }
      onChunk({ type: "done" });
    } catch (err) {
      if ((err as Error).name === "AbortError") {
        onChunk({ type: "done" });
      } else {
        onChunk({ type: "error", error: err instanceof Error ? err.message : String(err) });
      }
    }
  };

  run();
  return () => abortController.abort();
}
