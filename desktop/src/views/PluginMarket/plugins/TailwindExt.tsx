import { useState } from "react";
import { Palette, Copy, Check } from "lucide-react";

const THEME_VARS = [
  { name: "bg-deepest", value: "#0a0a0f", desc: "最深背景" },
  { name: "bg-primary", value: "#111118", desc: "主背景" },
  { name: "bg-card", value: "#16161f", desc: "卡片背景" },
  { name: "bg-hover", value: "#1e1e2a", desc: "悬停背景" },
  { name: "bg-overlay", value: "#272736", desc: "边框/分割线" },
  { name: "text-primary", value: "#e8e8ef", desc: "主文字" },
  { name: "text-secondary", value: "#a0a0b0", desc: "次要文字" },
  { name: "text-tertiary", value: "#6e6e80", desc: "辅助文字" },
  { name: "brand-500", value: "#6366f1", desc: "品牌主色" },
  { name: "brand-400", value: "#818cf8", desc: "品牌浅色" },
  { name: "success-500", value: "#22c55e", desc: "成功色" },
  { name: "danger-500", value: "#ef4444", desc: "危险色" },
];

export default function TailwindExt() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string, name: string) => {
    navigator.clipboard.writeText(text);
    setCopied(name);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="flex h-full flex-col rounded-xl bg-bg-card ring-1 ring-bg-overlay">
      <div className="flex items-center gap-2 border-b border-bg-overlay px-4 py-2.5">
        <Palette className="h-4 w-4 text-brand-400" />
        <span className="text-sm font-medium text-text-primary">Tailwind 主题变量</span>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {THEME_VARS.map((v) => (
            <div
              key={v.name}
              className="flex items-center gap-3 rounded-lg bg-bg-deepest p-2.5 ring-1 ring-bg-overlay"
            >
              <div
                className="h-8 w-8 shrink-0 rounded-md ring-1 ring-bg-overlay"
                style={{ backgroundColor: v.value }}
              />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-medium text-text-primary">{v.name}</div>
                <div className="text-[10px] text-text-tertiary">{v.desc}</div>
              </div>
              <button
                onClick={() => copy(v.value, v.name)}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-bg-hover hover:text-text-secondary"
              >
                {copied === v.name ? <Check className="h-3 w-3 text-success-500" /> : <Copy className="h-3 w-3" />}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
