import { AIConfig } from "./ai-config";
import { sendChatMessageStream, StreamChunk } from "./ai-chat";
import {
  DesignTask,
  setTaskDesigning,
  setTaskCompleted,
  setTaskFailed,
  addTaskVersion,
  addIterationMessage,
} from "./ai-task";
import { buildDesignPrompt, buildIterationPrompt, buildPromptSnapshot } from "./design-specs";

interface ActiveExecution {
  taskId: string;
  abort: () => void;
  streamText: string;
}

const activeExecutions = new Map<string, ActiveExecution>();
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

export function subscribeTaskExecutor(callback: () => void): () => void {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function getTaskStreamText(taskId: string): string {
  return activeExecutions.get(taskId)?.streamText ?? "";
}

export function isTaskRunning(taskId: string): boolean {
  return activeExecutions.has(taskId);
}

export function getRunningTaskIds(): string[] {
  return Array.from(activeExecutions.keys());
}

export function stopTask(taskId: string) {
  const exec = activeExecutions.get(taskId);
  if (exec) {
    exec.abort();
    activeExecutions.delete(taskId);
    notify();
  }
}

export function stopAllTasks() {
  activeExecutions.forEach((exec) => exec.abort());
  activeExecutions.clear();
  notify();
}

interface RunCallbacks {
  onStart?: () => void;
  onDone?: () => void;
  onError?: () => void;
}

export function runTask(
  task: DesignTask,
  config: AIConfig,
  iterationRequest?: string,
  callbacks?: RunCallbacks,
  baseHtml?: string
): { abort: () => void; promise: Promise<boolean> } {
  // 如果已在运行，先停止旧实例
  const existing = activeExecutions.get(task.id);
  if (existing) {
    existing.abort();
    activeExecutions.delete(task.id);
  }

  setTaskDesigning(task.id);

  const systemPrompt = buildDesignPrompt(
    task.styleId,
    task.paletteId,
    task.fontId,
    task.generationMode
  );

  const htmlBase = baseHtml ?? task.htmlCode;
  let messages: Array<{ role: string; content: string }>;
  if (iterationRequest && htmlBase) {
    const iterationMessages = buildIterationPrompt(
      htmlBase,
      iterationRequest,
      task.generationMode
    );
    messages = [
      { role: "system", content: systemPrompt },
      ...task.iterationMessages,
      ...iterationMessages,
    ];
  } else {
    messages = [
      { role: "system", content: systemPrompt },
      { role: "user", content: task.description || task.title },
    ];
  }

  const execution: ActiveExecution = {
    taskId: task.id,
    abort: () => {},
    streamText: "",
  };
  activeExecutions.set(task.id, execution);
  notify();
  callbacks?.onStart?.();

  let fullText = "";
  let aborted = false;

  const promise = new Promise<boolean>((resolve) => {
    const abortFn = sendChatMessageStream(config, messages, (chunk: StreamChunk) => {
      if (aborted) return;
      if (chunk.type === "text") {
        fullText += chunk.content;
        execution.streamText = fullText;
        notify();
      } else if (chunk.type === "error") {
        activeExecutions.delete(task.id);
        setTaskFailed(task.id, chunk.error);
        notify();
        callbacks?.onError?.();
        resolve(false);
      } else if (chunk.type === "done") {
        const htmlCode = extractHtmlFromResponse(fullText);
        const promptSnapshot = buildPromptSnapshot(task, systemPrompt, htmlCode);

        if (iterationRequest) {
          addIterationMessage(task.id, {
            role: "user",
            content: iterationRequest,
            timestamp: Date.now(),
          });
          addIterationMessage(task.id, {
            role: "assistant",
            content: htmlCode,
            timestamp: Date.now(),
          });
          addTaskVersion(task.id, htmlCode, promptSnapshot, iterationRequest);
        } else {
          setTaskCompleted(task.id, htmlCode, promptSnapshot, "首次生成");
        }

        activeExecutions.delete(task.id);
        notify();
        callbacks?.onDone?.();
        resolve(true);
      }
    });

    execution.abort = () => {
      aborted = true;
      abortFn();
      activeExecutions.delete(task.id);
      setTaskFailed(task.id, "用户手动中止");
      notify();
      resolve(false);
    };
  });

  return { abort: execution.abort, promise };
}

/* ------------------------------------------------------------------ */
/*  extractHtmlFromResponse                                            */
/* ------------------------------------------------------------------ */

export function extractHtmlFromResponse(text: string): string {
  const trimmed = text.trim();

  // 1. 手动解析 ```html 代码块（逐行查找，避免嵌套 ``` 导致提前终止）
  const lines = trimmed.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const lineTrim = lines[i].trim();
    if (lineTrim === "```html" || lineTrim.startsWith("```html ")) {
      const contentLines: string[] = [];
      for (let j = i + 1; j < lines.length; j++) {
        if (lines[j].trim() === "```") {
          const content = contentLines.join("\n").trim();
          if (content) return content;
          break;
        }
        contentLines.push(lines[j]);
      }
    }
  }

  // 2. 匹配通用 ``` 代码块（贪婪匹配，取最长内容）
  const genericBlocks = [...trimmed.matchAll(/```(?:\w+)?\s*\n([\s\S]*?)\n```/g)];
  if (genericBlocks.length > 0) {
    const longest = genericBlocks.reduce((a, b) =>
      (a[1]?.length ?? 0) > (b[1]?.length ?? 0) ? a : b
    );
    return longest[1].trim();
  }

  // 3. 清除残留的 Markdown 代码块标记
  let cleaned = trimmed;
  cleaned = cleaned.replace(/```html\s*\n?/gi, "");
  cleaned = cleaned.replace(/```(?:\w+)?\s*\n?/g, "");
  cleaned = cleaned.replace(/```\s*$/g, "");

  // 4. 提取 <!DOCTYPE...> 或 <html>...</html> 包裹的完整 HTML
  const docMatch = cleaned.match(/(?:<!DOCTYPE[\s\S]*?>)?\s*<html[\s\S]*?<\/html>/i);
  if (docMatch) return docMatch[0].trim();

  // 5. 兜底：返回清理后的文本
  return cleaned.trim();
}
