import { useState } from "react";
import { Braces, Copy, Check, Wand2 } from "lucide-react";

export default function TypeHelper() {
  const [input, setInput] = useState(`name: string
age: number
isAdmin: boolean`);
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = () => {
    const lines = input.split("\n").map((l) => l.trim()).filter(Boolean);
    const fields = lines.map((line) => {
      const [name, type] = line.split(":").map((s) => s.trim());
      return `  ${name}: ${type || "any"};`;
    });
    const result = `interface GeneratedType {\n${fields.join("\n")}\n}`;
    setOutput(result);
  };

  const copy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex h-full flex-col rounded-xl bg-bg-card ring-1 ring-bg-overlay">
      <div className="flex items-center gap-2 border-b border-bg-overlay px-4 py-2.5">
        <Braces className="h-4 w-4 text-brand-400" />
        <span className="text-sm font-medium text-text-primary">TypeScript 助手</span>
      </div>

      <div className="flex flex-1 gap-3 overflow-hidden p-3">
        <div className="flex flex-1 flex-col gap-2">
          <span className="text-[11px] font-medium text-text-tertiary">字段定义（每行: name: type）</span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 resize-none rounded-lg bg-bg-deepest p-3 font-mono text-xs text-text-primary outline-none ring-1 ring-bg-overlay focus:ring-brand-500/30"
          />
          <button
            onClick={generate}
            className="flex items-center justify-center gap-1.5 rounded-lg bg-brand-500 py-2 text-xs font-medium text-white transition-colors hover:bg-brand-600"
          >
            <Wand2 className="h-3.5 w-3.5" />
            生成接口
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-text-tertiary">生成结果</span>
            <button
              onClick={copy}
              className="flex items-center gap-1 rounded-md bg-bg-overlay px-2 py-1 text-[11px] text-text-tertiary transition-colors hover:text-text-secondary"
            >
              {copied ? <Check className="h-3 w-3 text-success-500" /> : <Copy className="h-3 w-3" />}
              {copied ? "已复制" : "复制"}
            </button>
          </div>
          <textarea
            value={output}
            readOnly
            className="flex-1 resize-none rounded-lg bg-bg-deepest p-3 font-mono text-xs text-text-secondary outline-none ring-1 ring-bg-overlay"
            placeholder="点击生成接口后显示结果..."
          />
        </div>
      </div>
    </div>
  );
}
