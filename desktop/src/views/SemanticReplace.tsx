import { useState, useRef, useEffect } from "react";
import {
  Sparkles, Send, Check, RotateCcw, Palette, Wand2,
  Type, Paintbrush, Ruler, Zap
} from "lucide-react";

interface ParsedCommand {
  action: string;
  target: string;
  property: string;
  value: string;
  confidence: number;
}

interface ElementMatch {
  id: string;
  name: string;
  type: string;
  path: string;
  styles: Record<string, string>;
  selected: boolean;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  parsed?: ParsedCommand;
  applied?: boolean;
}

const DEMO_ELEMENTS: ElementMatch[] = [
  { id: "e1", name: "主标题", type: "text", path: "header > h1", styles: { color: "#F8FAFC", fontSize: "24px", fontWeight: "700" }, selected: false },
  { id: "e2", name: "副标题", type: "text", path: "header > p", styles: { color: "#94A3B8", fontSize: "14px" }, selected: false },
  { id: "e3", name: "导航栏", type: "container", path: "nav", styles: { background: "#1E293B", height: "48px" }, selected: false },
  { id: "e4", name: "主按钮", type: "button", path: "main > button.primary", styles: { background: "#6366F1", color: "#FFFFFF", borderRadius: "8px" }, selected: false },
  { id: "e5", name: "次要按钮", type: "button", path: "main > button.secondary", styles: { background: "transparent", color: "#818CF8", border: "1px solid #6366F1" }, selected: false },
  { id: "e6", name: "卡片背景", type: "container", path: "main > .card", styles: { background: "#1E293B", borderRadius: "12px", padding: "16px" }, selected: false },
  { id: "e7", name: "输入框", type: "input", path: "form > input", styles: { background: "#0F172A", border: "1px solid #334155", borderRadius: "6px" }, selected: false },
  { id: "e8", name: "链接文字", type: "text", path: "a.link", styles: { color: "#818CF8", textDecoration: "underline" }, selected: false },
];

const QUICK_ACTIONS = [
  { icon: <Type className="h-3.5 w-3.5" />, label: "标题改成蓝色", cmd: "把标题改成蓝色" },
  { icon: <Paintbrush className="h-3.5 w-3.5" />, label: "按钮变圆角", cmd: "按钮圆角大一些" },
  { icon: <Ruler className="h-3.5 w-3.5" />, label: "字体放大", cmd: "主标题字号调大" },
  { icon: <Palette className="h-3.5 w-3.5" />, label: "高对比主题", cmd: "应用高对比主题" },
];

const STYLE_PRESETS = [
  { name: "高对比主题", desc: "增强文字与背景对比度", changes: { "主标题": { color: "#FFFFFF" }, "主按钮": { background: "#4F46E5" }, "卡片背景": { background: "#0F172A" } } },
  { name: "暖色主题", desc: "暖色调品牌配色", changes: { "主标题": { color: "#FDE68A" }, "主按钮": { background: "#F59E0B" }, "链接文字": { color: "#FBBF24" } } },
  { name: "极简主题", desc: "去除多余装饰", changes: { "卡片背景": { background: "transparent", border: "1px solid #334155" }, "次要按钮": { border: "1px solid #475569", color: "#94A3B8" } } },
  { name: "霓虹主题", desc: "深色背景+荧光色", changes: { "主标题": { color: "#00FFFF" }, "主按钮": { background: "#FF00FF", color: "#FFFFFF" }, "链接文字": { color: "#39FF14" }, "卡片背景": { background: "#0A0A0F", border: "1px solid #1E1E28" } } },
];

export default function SemanticReplace() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [elements, setElements] = useState<ElementMatch[]>(DEMO_ELEMENTS);
  const [applying, setApplying] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const selectedCount = elements.filter((e) => e.selected).length;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const parseInput = (text: string): ParsedCommand => {
    const lower = text.toLowerCase();
    let cmd: ParsedCommand = { action: "修改", target: "", property: "", value: "", confidence: 0.75 };

    if (lower.includes("标题") || lower.includes("文字")) cmd.target = "主标题";
    else if (lower.includes("按钮")) cmd.target = "主按钮";
    else if (lower.includes("卡片") || lower.includes("背景")) cmd.target = "卡片背景";
    else if (lower.includes("链接")) cmd.target = "链接文字";
    else if (lower.includes("导航")) cmd.target = "导航栏";
    else cmd.target = "主标题";

    if (lower.includes("颜色") || lower.includes("色") || lower.includes("主题")) {
      cmd.property = "color";
      if (lower.includes("红") || lower.includes("霓虹")) cmd.value = "#EF4444";
      else if (lower.includes("绿")) cmd.value = "#10B981";
      else if (lower.includes("蓝")) cmd.value = "#3B82F6";
      else if (lower.includes("紫")) cmd.value = "#8B5CF6";
      else if (lower.includes("黄") || lower.includes("暖")) cmd.value = "#EAB308";
      else if (lower.includes("白")) cmd.value = "#FFFFFF";
      else if (lower.includes("青") || lower.includes("霓虹")) cmd.value = "#00FFFF";
      else if (lower.includes("粉") || lower.includes("霓虹")) cmd.value = "#FF00FF";
      else cmd.value = "#6366F1";
    } else if (lower.includes("大小") || lower.includes("字号") || lower.includes("字体")) {
      cmd.property = "fontSize";
      if (lower.includes("大")) cmd.value = "32px";
      else if (lower.includes("小")) cmd.value = "12px";
      else cmd.value = "18px";
    } else if (lower.includes("圆角")) {
      cmd.property = "borderRadius";
      if (lower.includes("大")) cmd.value = "16px";
      else if (lower.includes("小") || lower.includes("无")) cmd.value = "0px";
      else cmd.value = "8px";
    } else {
      cmd.property = "color";
      cmd.value = "#6366F1";
    }
    return cmd;
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      const parsed = parseInput(input.trim());
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `已解析您的意图：${parsed.action}「${parsed.target}」的「${parsed.property}」为「${parsed.value}」，置信度 ${(parsed.confidence * 100).toFixed(0)}%。点击下方卡片选择要应用的范围，然后确认执行。`,
        parsed,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      // Auto-select matching elements
      setElements((prev) =>
        prev.map((e) => ({
          ...e,
          selected: e.name === parsed.target || (parsed.target === "主标题" && e.type === "text") || (parsed.target === "按钮" && e.type === "button"),
        }))
      );
    }, 400);

    setInput("");
  };

  const applyPreset = (preset: (typeof STYLE_PRESETS)[0]) => {
    const userMsg: ChatMessage = { id: Date.now().toString(), role: "user", content: `应用预设：${preset.name}` };
    setMessages((prev) => [...prev, userMsg]);
    setApplying(true);

    setTimeout(() => {
      setElements((prev) =>
        prev.map((e) => {
          const changes = preset.changes[e.name as keyof typeof preset.changes] as Record<string, string> | undefined;
          if (changes) {
            return { ...e, styles: { ...e.styles, ...changes }, selected: true };
          }
          return e;
        })
      );
      setApplying(false);
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `已应用「${preset.name}」预设，影响 ${Object.keys(preset.changes).length} 个元素。`,
        applied: true,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    }, 600);
  };

  const applyParsed = (msg: ChatMessage) => {
    if (!msg.parsed) return;
    setApplying(true);
    setTimeout(() => {
      setElements((prev) =>
        prev.map((e) => {
          if (e.selected || e.name === msg.parsed!.target) {
            return { ...e, styles: { ...e.styles, [msg.parsed!.property]: msg.parsed!.value }, selected: true };
          }
          return e;
        })
      );
      setApplying(false);
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, applied: true, content: m.content.replace("点击下方卡片", "已应用") } : m))
      );
    }, 500);
  };

  const toggleElement = (id: string) => {
    setElements((prev) => prev.map((e) => (e.id === id ? { ...e, selected: !e.selected } : e)));
  };

  const resetAll = () => {
    setElements(DEMO_ELEMENTS.map((e) => ({ ...e, selected: false })));
    setMessages([]);
  };

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-bg-overlay px-6 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10">
            <Wand2 className="h-4 w-4 text-brand-400" />
          </div>
          <div>
            <span className="text-sm font-medium text-text-secondary">语义替换</span>
            <p className="text-[11px] text-text-tertiary">AI 设计助手 · 自然语言驱动样式变更</p>
          </div>
        </div>
        <button
          onClick={resetAll}
          className="flex items-center gap-1 rounded-md px-3 py-1.5 text-xs text-text-tertiary transition-colors hover:bg-bg-card hover:text-text-secondary"
        >
          <RotateCcw className="h-3 w-3" />
          重置
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left: Chat & Input */}
        <div className="flex w-[26rem] shrink-0 flex-col border-r border-bg-overlay">
          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-text-tertiary">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 mb-4">
                  <Sparkles className="h-6 w-6 text-brand-400" />
                </div>
                <p className="text-sm font-medium text-text-secondary">AI 语义设计助手</p>
                <p className="mt-1 text-xs">输入自然语言指令，AI 自动解析并应用样式变更</p>

                {/* Quick actions */}
                <div className="mt-6 grid grid-cols-2 gap-2 w-full">
                  {QUICK_ACTIONS.map((qa) => (
                    <button
                      key={qa.label}
                      onClick={() => { setInput(qa.cmd); }}
                      className="flex items-center gap-2 rounded-lg bg-bg-card px-3 py-2 text-left text-xs text-text-secondary transition-colors hover:bg-bg-hover hover:text-text-primary"
                    >
                      <span className="text-brand-400">{qa.icon}</span>
                      {qa.label}
                    </button>
                  ))}
                </div>

                {/* Presets */}
                <div className="mt-4 w-full">
                  <div className="mb-2 text-[10px] font-medium uppercase tracking-wider text-text-tertiary">主题预设</div>
                  <div className="space-y-1.5">
                    {STYLE_PRESETS.map((preset) => (
                      <button
                        key={preset.name}
                        onClick={() => applyPreset(preset)}
                        className="flex w-full items-center gap-3 rounded-lg bg-bg-card px-3 py-2 text-left transition-colors hover:bg-bg-hover"
                      >
                        <Palette className="h-4 w-4 text-brand-400" />
                        <div>
                          <div className="text-xs font-medium text-text-secondary">{preset.name}</div>
                          <div className="text-[10px] text-text-tertiary">{preset.desc}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[90%] rounded-2xl px-4 py-2.5 text-sm ${
                    msg.role === "user"
                      ? "bg-brand-500 text-white rounded-br-md"
                      : "bg-bg-card text-text-secondary rounded-bl-md ring-1 ring-bg-overlay"
                  }`}
                >
                  {msg.content}
                  {msg.role === "assistant" && !msg.applied && msg.parsed && (
                    <button
                      onClick={() => applyParsed(msg)}
                      disabled={applying}
                      className="mt-2 flex items-center gap-1.5 rounded-md bg-brand-500/10 px-3 py-1.5 text-xs text-brand-400 ring-1 ring-brand-500/30 transition-colors hover:bg-brand-500/20"
                    >
                      {applying ? (
                        <div className="h-3 w-3 animate-spin rounded-full border-2 border-brand-400 border-t-transparent" />
                      ) : (
                        <Zap className="h-3 w-3" />
                      )}
                      {applying ? "应用中..." : "应用变更"}
                    </button>
                  )}
                  {msg.applied && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-success-400">
                      <Check className="h-3 w-3" />
                      已应用
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-bg-overlay p-4">
            <div className="relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="输入设计指令，如：把标题改成蓝色..."
                className="h-16 w-full resize-none rounded-xl bg-bg-card p-3 pr-12 text-sm text-text-primary outline-none ring-1 ring-bg-overlay transition-all placeholder:text-text-tertiary focus:ring-brand-500/50"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim()}
                className="absolute bottom-2 right-2 rounded-lg bg-brand-500 p-2 text-white transition-colors hover:bg-brand-600 disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[10px] text-text-tertiary">
              <span>Enter 发送 · Shift+Enter 换行</span>
              <span>{selectedCount > 0 ? `已选择 ${selectedCount} 个元素` : ""}</span>
            </div>
          </div>
        </div>

        {/* Right: Live Preview & Elements */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Live Preview Canvas */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="mx-auto max-w-2xl">
              {/* Mock page preview */}
              <div
                className="rounded-2xl overflow-hidden ring-1 ring-bg-overlay shadow-lg"
                style={{ background: elements.find((e) => e.name === "卡片背景")?.styles.background || "#1E293B" }}
              >
                {/* Nav */}
                <div
                  className="flex items-center gap-4 px-5 py-3"
                  style={{ background: elements.find((e) => e.name === "导航栏")?.styles.background || "#1E293B", height: "48px" }}
                >
                  <div className="h-5 w-5 rounded bg-brand-500/30" />
                  <div className="h-2 w-16 rounded bg-text-tertiary/30" />
                  <div className="ml-auto flex gap-3">
                    <div className="h-2 w-8 rounded bg-text-tertiary/20" />
                    <div className="h-2 w-8 rounded bg-text-tertiary/20" />
                  </div>
                </div>

                {/* Header */}
                <div className="px-6 py-8 text-center">
                  <h1
                    className="text-2xl font-bold transition-all duration-500"
                    style={{
                      color: elements.find((e) => e.name === "主标题")?.styles.color || "#F8FAFC",
                      fontSize: elements.find((e) => e.name === "主标题")?.styles.fontSize || "24px",
                    }}
                  >
                    语义替换演示
                  </h1>
                  <p
                    className="mt-2 text-sm transition-all duration-500"
                    style={{ color: elements.find((e) => e.name === "副标题")?.styles.color || "#94A3B8" }}
                  >
                    在左侧输入自然语言指令，实时观察样式变化
                  </p>
                </div>

                {/* Content */}
                <div className="px-6 pb-8">
                  <div className="flex items-center justify-center gap-3">
                    <button
                      className="px-5 py-2 text-sm font-medium text-white transition-all duration-500"
                      style={{
                        background: elements.find((e) => e.name === "主按钮")?.styles.background || "#6366F1",
                        borderRadius: elements.find((e) => e.name === "主按钮")?.styles.borderRadius || "8px",
                      }}
                    >
                      开始使用
                    </button>
                    <button
                      className="px-5 py-2 text-sm font-medium transition-all duration-500"
                      style={{
                        color: elements.find((e) => e.name === "次要按钮")?.styles.color || "#818CF8",
                        border: elements.find((e) => e.name === "次要按钮")?.styles.border || "1px solid #6366F1",
                        borderRadius: "8px",
                      }}
                    >
                      了解更多
                    </button>
                  </div>

                  <div className="mt-4 flex justify-center">
                    <a
                      className="text-xs underline transition-all duration-500"
                      style={{ color: elements.find((e) => e.name === "链接文字")?.styles.color || "#818CF8" }}
                    >
                      查看文档
                    </a>
                  </div>
                </div>
              </div>

              {/* Element cards */}
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-medium text-text-tertiary">页面元素 · 点击选择要变更的目标</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setElements((prev) => prev.map((e) => ({ ...e, selected: true })))}
                      className="rounded px-2 py-1 text-[11px] text-text-tertiary transition-colors hover:bg-bg-card"
                    >
                      全选
                    </button>
                    <button
                      onClick={() => setElements((prev) => prev.map((e) => ({ ...e, selected: false })))}
                      className="rounded px-2 py-1 text-[11px] text-text-tertiary transition-colors hover:bg-bg-card"
                    >
                      清空
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {elements.map((el) => (
                    <button
                      key={el.id}
                      onClick={() => toggleElement(el.id)}
                      className={`flex items-start gap-3 rounded-xl p-3 text-left transition-all ${
                        el.selected
                          ? "bg-brand-500/10 ring-1 ring-brand-500/40"
                          : "bg-bg-card hover:bg-bg-hover ring-1 ring-bg-overlay"
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          el.selected ? "border-brand-500 bg-brand-500" : "border-bg-overlay"
                        }`}
                      >
                        {el.selected && <Check className="h-3 w-3 text-white" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-text-primary">{el.name}</span>
                          <span className="rounded bg-bg-deepest px-1 py-0.5 text-[10px] text-text-tertiary">{el.type}</span>
                        </div>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {Object.entries(el.styles).slice(0, 3).map(([k, v]) => (
                            <span key={k} className="rounded bg-bg-deepest px-1.5 py-0.5 text-[10px] text-text-secondary">
                              {k}: <span style={{ color: v.startsWith("#") ? v : undefined }}>{v}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
