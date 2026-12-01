import { useState } from "react";
import { Code2, Copy, Check } from "lucide-react";

const SNIPPETS = [
  { id: "ts-interface", label: "TS 接口", lang: "typescript", code: `interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
}` },
  { id: "react-component", label: "React 组件", lang: "tsx", code: `export default function Card({ title, children }: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl bg-bg-card p-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-2">{children}</div>
    </div>
  );
}` },
  { id: "rust-struct", label: "Rust 结构体", lang: "rust", code: `#[derive(Debug, Clone)]
pub struct Config {
    pub name: String,
    pub version: String,
    pub enabled: bool,
}` },
  { id: "tailwind-card", label: "Tailwind 卡片", lang: "html", code: `<div class="rounded-xl bg-bg-card p-4 ring-1 ring-bg-overlay">
  <h3 class="text-sm font-semibold text-text-primary">标题</h3>
  <p class="mt-1 text-xs text-text-secondary">内容描述</p>
</div>` },
  { id: "useState", label: "useState 模板", lang: "typescript", code: `const [value, setValue] = useState<string>("");
const [loading, setLoading] = useState(false);` },
];

export default function CodeSnippets() {
  const [selected, setSelected] = useState(SNIPPETS[0]);
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(selected.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex h-full flex-col rounded-xl bg-bg-card ring-1 ring-bg-overlay">
      <div className="flex items-center gap-2 border-b border-bg-overlay px-4 py-2.5">
        <Code2 className="h-4 w-4 text-brand-400" />
        <span className="text-sm font-medium text-text-primary">代码片段库</span>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-40 shrink-0 border-r border-bg-overlay p-2">
          {SNIPPETS.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelected(s)}
              className={`w-full rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                selected.id === s.id ? "bg-brand-500/10 text-brand-400" : "text-text-secondary hover:bg-bg-hover"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex flex-1 flex-col gap-2 p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-text-tertiary">{selected.lang}</span>
            <button
              onClick={copy}
              className="flex items-center gap-1 rounded-md bg-bg-overlay px-2 py-1 text-[11px] text-text-tertiary transition-colors hover:text-text-secondary"
            >
              {copied ? <Check className="h-3 w-3 text-success-500" /> : <Copy className="h-3 w-3" />}
              {copied ? "已复制" : "复制"}
            </button>
          </div>
          <pre className="flex-1 overflow-auto rounded-lg bg-bg-deepest p-3 font-mono text-xs text-text-secondary">
            <code>{selected.code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
