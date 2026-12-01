import { useMemo, useState } from "react";
import { Term } from "../types";
import { HighlightText } from "./HighlightText";
import { getTermComponentOrFallback } from "../terms/registry";
import { Signal, SignalHigh, SignalLow } from "lucide-react";

const LEVEL_META: Record<string, { label: string; icon: React.ReactNode; color: string }> = {
  "基础": { label: "基础", icon: <SignalLow className="h-3 w-3" />, color: "#10B981" },
  "进阶": { label: "进阶", icon: <Signal className="h-3 w-3" />, color: "#F59E0B" },
  "高级": { label: "高级", icon: <SignalHigh className="h-3 w-3" />, color: "#EF4444" },
};

const CATEGORY_GRADIENTS: Record<string, string> = {
  "按钮": "from-sky-400/20 via-sky-300/5 to-bg-card",
  "输入框": "from-emerald-400/20 via-emerald-300/5 to-bg-card",
  "选择控件": "from-teal-400/20 via-teal-300/5 to-bg-card",
  "弹窗": "from-violet-400/20 via-violet-300/5 to-bg-card",
  "加载": "from-amber-400/20 via-amber-300/5 to-bg-card",
  "滑块": "from-rose-400/20 via-rose-300/5 to-bg-card",
  "导航": "from-indigo-400/20 via-indigo-300/5 to-bg-card",
  "数据展示": "from-cyan-400/20 via-cyan-300/5 to-bg-card",
  "反馈状态": "from-lime-400/20 via-lime-300/5 to-bg-card",
  "图表": "from-fuchsia-400/20 via-fuchsia-300/5 to-bg-card",
  "视觉样式": "from-slate-400/20 via-slate-300/5 to-bg-card",
};

export function TermCard({
  term,
  query,
  onClick,
  variant = "grid",
}: {
  term: Term;
  query: string;
  onClick: () => void;
  variant?: "grid" | "list" | "compact";
}) {
  const compDef = useMemo(() => getTermComponentOrFallback(term.componentId), [term.componentId]);
  const Component = compDef.component;
  const [hovered, setHovered] = useState(false);
  const levelMeta = term.level ? LEVEL_META[term.level] : null;

  if (variant === "list") {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group flex cursor-pointer items-center gap-4 rounded-xl bg-bg-card p-4 text-left ring-1 ring-bg-overlay transition-all hover:ring-brand-500/30 hover:shadow-md"
      >
        <div className={`flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-bg-primary/50 transition-transform duration-300 ${hovered ? "scale-105" : "scale-100"}`}>
          <Component interactive={false} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-text-primary">
              <HighlightText text={term.nameCn} query={query} />
            </span>
            <span className="text-xs text-text-tertiary">
              <HighlightText text={term.nameEn} query={query} />
            </span>
            {levelMeta && (
              <span
                className="ml-auto inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-medium"
                style={{ background: `${levelMeta.color}15`, color: levelMeta.color }}
              >
                {levelMeta.icon}
                {levelMeta.label}
              </span>
            )}
          </div>
          <p className="mt-1 line-clamp-1 text-xs text-text-secondary">{term.definition}</p>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {term.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="rounded bg-bg-primary px-1.5 py-0.5 text-[10px] text-text-tertiary">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}
        className="group flex cursor-pointer items-center gap-3 rounded-lg bg-bg-card px-3 py-2.5 text-left ring-1 ring-bg-overlay transition-all hover:ring-brand-500/30"
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-bg-primary/60">
          <div className="scale-50">
            <Component interactive={false} />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-text-primary">
              <HighlightText text={term.nameCn} query={query} />
            </span>
            {levelMeta && (
              <span
                className="inline-flex items-center rounded px-1 py-0 text-[9px] font-medium"
                style={{ background: `${levelMeta.color}15`, color: levelMeta.color }}
              >
                {levelMeta.label}
              </span>
            )}
          </div>
          <p className="line-clamp-1 text-[11px] text-text-secondary">{term.definition}</p>
        </div>
      </div>
    );
  }

  // Grid variant (default)
  const gradient = CATEGORY_GRADIENTS[term.category] || "from-bg-primary/40 via-bg-primary/20 to-bg-card";
  const cloudTags = Array.from(new Set([...term.aliases, ...term.tags])).slice(0, 5);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex cursor-pointer flex-col rounded-xl bg-bg-card text-left ring-1 ring-bg-overlay transition-all hover:ring-brand-500/30 hover:shadow-md"
    >
      {/* Preview area with category-driven gradient */}
      <div className={`relative flex h-40 items-center justify-center overflow-hidden rounded-t-xl bg-gradient-to-b ${gradient}`}>
        <div className={`transition-transform duration-300 ${hovered ? "scale-105" : "scale-95"}`}>
          <Component interactive={false} />
        </div>
        {hovered && (
          <div className="absolute inset-0 bg-brand-500/5 animate-in fade-in duration-300" />
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-base font-semibold text-text-primary">
              <HighlightText text={term.nameCn} query={query} />
            </div>
            <div className="mt-0.5 text-xs text-text-tertiary">
              <HighlightText text={term.nameEn} query={query} />
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className="rounded-md bg-brand-500/10 px-2 py-0.5 text-[10px] font-medium text-brand-400">
              {term.category}
            </span>
            {levelMeta && (
              <span
                className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[9px] font-medium"
                style={{ background: `${levelMeta.color}15`, color: levelMeta.color }}
              >
                {levelMeta.icon}
                {levelMeta.label}
              </span>
            )}
          </div>
        </div>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-text-secondary">
          {term.definition}
        </p>

        {/* Tag cloud: aliases + tags merged */}
        {cloudTags.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1">
            {cloudTags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-bg-primary px-1.5 py-0.5 text-[10px] text-text-tertiary transition-colors group-hover:bg-brand-500/5 group-hover:text-brand-400"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
