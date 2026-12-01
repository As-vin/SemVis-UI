import { useState } from "react";
import { FileJson, Copy, Check, Wand2, Minimize2 } from "lucide-react";

export default function JsonBeautify() {
  const [input, setInput] = useState('{"name":"语义视觉","version":"2.0","features":["设计向导","术语查询","AI设计"]}');
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const format = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
      setError("");
    } catch (e: any) {
      setError(e.message || "JSON 格式错误");
      setOutput("");
    }
  };

  const minify = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError("");
    } catch (e: any) {
      setError(e.message || "JSON 格式错误");
      setOutput("");
    }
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
        <FileJson className="h-4 w-4 text-brand-400" />
        <span className="text-sm font-medium text-text-primary">JSON 美化器</span>
      </div>

      <div className="flex flex-1 gap-3 overflow-hidden p-3">
        <div className="flex flex-1 flex-col gap-2">
          <span className="text-[11px] font-medium text-text-tertiary">输入</span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 resize-none rounded-lg bg-bg-deepest p-3 font-mono text-xs text-text-primary outline-none ring-1 ring-bg-overlay focus:ring-brand-500/30"
            placeholder="粘贴 JSON 数据..."
          />
        </div>

        <div className="flex flex-col justify-center gap-2">
          <button onClick={format} className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400 transition-colors hover:bg-brand-500/20" title="格式化">
            <Wand2 className="h-4 w-4" />
          </button>
          <button onClick={minify} className="flex h-8 w-8 items-center justify-center rounded-lg bg-bg-overlay text-text-tertiary transition-colors hover:text-text-secondary" title="压缩">
            <Minimize2 className="h-4 w-4" />
          </button>
          <button onClick={copy} className="flex h-8 w-8 items-center justify-center rounded-lg bg-success-500/10 text-success-400 transition-colors hover:bg-success-500/20" title="复制结果">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-text-tertiary">结果</span>
            {error && <span className="text-[11px] text-danger-400">{error}</span>}
          </div>
          <textarea
            value={output}
            readOnly
            className={`flex-1 resize-none rounded-lg p-3 font-mono text-xs outline-none ring-1 ${error ? "bg-danger-500/5 text-danger-400 ring-danger-500/20" : "bg-bg-deepest text-text-primary ring-bg-overlay"}`}
            placeholder="格式化后的 JSON..."
          />
        </div>
      </div>
    </div>
  );
}
