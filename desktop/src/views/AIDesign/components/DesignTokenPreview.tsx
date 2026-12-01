import { useState } from "react";
import { Palette, Copy, Check } from "lucide-react";

interface DesignTokens {
  colors: { name: string; value: string }[];
  fonts: { name: string; value: string }[];
  radii: { name: string; value: string }[];
  shadows: { name: string; value: string }[];
}

interface DesignTokenPreviewProps {
  tokens: DesignTokens;
}

function TokenSwatch({ color }: { color: string }) {
  return (
    <div
      className="token-swatch h-6 w-6 shrink-0 rounded-full border border-bg-overlay"
      style={{
        backgroundColor: color,
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.1)",
      }}
    />
  );
}

export default function DesignTokenPreview({ tokens }: DesignTokenPreviewProps) {
  const [copied, setCopied] = useState(false);

  const copyTokens = async () => {
    const css = `:root {
${tokens.colors.map((c) => `  --color-${c.name}: ${c.value};`).join("\n")}
${tokens.fonts.map((f) => `  --font-${f.name}: ${f.value};`).join("\n")}
${tokens.radii.map((r) => `  --radius-${r.name}: ${r.value};`).join("\n")}
${tokens.shadows.map((s) => `  --shadow-${s.name}: ${s.value};`).join("\n")}
}`;
    await navigator.clipboard.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const hasAny =
    tokens.colors.length > 0 ||
    tokens.fonts.length > 0 ||
    tokens.radii.length > 0 ||
    tokens.shadows.length > 0;

  if (!hasAny) {
    return (
      <div className="flex flex-col items-center justify-center py-6 text-text-tertiary">
        <Palette className="mb-2 h-8 w-8 opacity-30" />
        <p className="text-xs">未检测到 Design Token</p>
        <p className="mt-0.5 text-[10px]">使用 design-system 模式生成以提取 Token</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-bg-overlay bg-bg-card">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-bg-overlay px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <Palette className="h-4 w-4 text-text-secondary" />
          <span className="text-xs font-semibold text-text-primary">Design Token</span>
        </div>
        <button
          onClick={copyTokens}
          className="flex items-center gap-1 rounded px-2 py-1 text-[10px] text-text-secondary transition-colors hover:bg-bg-primary hover:text-text-primary"
        >
          {copied ? <Check className="h-3 w-3 text-success-400" /> : <Copy className="h-3 w-3" />}
          {copied ? "已复制" : "复制 Token"}
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Colors */}
        {tokens.colors.length > 0 && (
          <div>
            <h4 className="mb-2 text-[10px] font-medium uppercase tracking-wider text-text-tertiary">
              颜色
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {tokens.colors.map((c) => (
                <div key={c.name} className="flex items-center gap-2">
                  <TokenSwatch color={c.value} />
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium text-text-primary">{c.name}</p>
                    <p className="font-mono text-[10px] text-text-tertiary">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Fonts */}
        {tokens.fonts.length > 0 && (
          <div className="border-t border-bg-overlay pt-3">
            <h4 className="mb-2 text-[10px] font-medium uppercase tracking-wider text-text-tertiary">
              字体
            </h4>
            <div className="flex flex-wrap gap-3">
              {tokens.fonts.map((f) => (
                <div key={f.name} className="flex items-center gap-1.5">
                  <span className="text-[10px] text-text-secondary">{f.name}:</span>
                  <span className="text-[10px] font-medium text-text-primary" style={{ fontFamily: f.value }}>
                    {f.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Radii */}
        {tokens.radii.length > 0 && (
          <div className="border-t border-bg-overlay pt-3">
            <h4 className="mb-2 text-[10px] font-medium uppercase tracking-wider text-text-tertiary">
              圆角
            </h4>
            <div className="flex flex-wrap gap-3">
              {tokens.radii.map((r) => (
                <div key={r.name} className="flex items-center gap-1.5">
                  <div
                    className="h-4 w-4 border border-bg-overlay bg-bg-primary"
                    style={{ borderRadius: r.value }}
                  />
                  <span className="text-[10px] text-text-secondary">{r.name}:</span>
                  <span className="font-mono text-[10px] text-text-primary">{r.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Shadows */}
        {tokens.shadows.length > 0 && (
          <div className="border-t border-bg-overlay pt-3">
            <h4 className="mb-2 text-[10px] font-medium uppercase tracking-wider text-text-tertiary">
              阴影
            </h4>
            <div className="space-y-2">
              {tokens.shadows.map((s) => (
                <div key={s.name} className="flex items-center gap-2">
                  <div
                    className="h-6 w-6 rounded bg-bg-primary"
                    style={{ boxShadow: s.value }}
                  />
                  <span className="text-[10px] text-text-secondary">{s.name}:</span>
                  <span className="font-mono text-[10px] text-text-primary">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
