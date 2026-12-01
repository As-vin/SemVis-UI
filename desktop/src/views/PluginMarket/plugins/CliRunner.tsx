import { useState, useRef, useEffect } from "react";
import { Terminal, Send, Trash2 } from "lucide-react";

const COMMANDS: Record<string, string> = {
  help: "可用命令:\n  help     显示帮助\n  clear    清空终端\n  echo     回显文本\n  date     显示当前时间\n  whoami   显示当前用户\n  version  显示版本信息",
  whoami: "user@semvis-ui",
  version: "语义视觉 UI v2.0.0\nTauri v2 + React 19 + Tailwind CSS",
  date: new Date().toLocaleString("zh-CN"),
};

export default function CliRunner() {
  const [history, setHistory] = useState<{ type: "in" | "out"; text: string }[]>([
    { type: "out", text: "语义视觉 UI 终端 v1.0.0\n输入 'help' 查看可用命令。" },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [history]);

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setHistory((prev) => [...prev, { type: "in", text: `> ${trimmed}` }]);

    const [name, ...args] = trimmed.split(/\s+/);
    let output = "";

    if (name === "clear") {
      setHistory([]);
      return;
    } else if (name === "echo") {
      output = args.join(" ") || "";
    } else if (COMMANDS[name]) {
      output = COMMANDS[name];
    } else {
      output = `命令未找到: ${name}\n输入 'help' 查看可用命令。`;
    }

    setTimeout(() => {
      setHistory((prev) => [...prev, { type: "out", text: output }]);
    }, 80);
  };

  return (
    <div className="flex h-full flex-col rounded-xl bg-bg-card ring-1 ring-bg-overlay">
      <div className="flex items-center gap-2 border-b border-bg-overlay px-4 py-2.5">
        <Terminal className="h-4 w-4 text-brand-400" />
        <span className="text-sm font-medium text-text-primary">终端命令行</span>
        <button
          onClick={() => setHistory([{ type: "out", text: "语义视觉 UI 终端 v1.0.0\n输入 'help' 查看可用命令。" }])}
          className="ml-auto flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-text-tertiary transition-colors hover:bg-bg-hover hover:text-text-secondary"
        >
          <Trash2 className="h-3 w-3" />
          重置
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 font-mono text-xs">
        {history.map((h, i) => (
          <div key={i} className={`mb-1 whitespace-pre-wrap ${h.type === "in" ? "text-brand-400" : "text-text-secondary"}`}>
            {h.text}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 border-t border-bg-overlay px-3 py-2">
        <span className="text-xs text-brand-400">{`>`}</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              runCommand(input);
              setInput("");
            }
          }}
          placeholder="输入命令..."
          className="flex-1 bg-transparent text-xs text-text-primary outline-none placeholder:text-text-tertiary"
          autoFocus
        />
        <button
          onClick={() => { runCommand(input); setInput(""); }}
          className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-500/10 text-brand-400 transition-colors hover:bg-brand-500/20"
        >
          <Send className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
