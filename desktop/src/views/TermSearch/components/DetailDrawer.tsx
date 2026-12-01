import { useEffect, useRef, useState } from "react";
import {
  X, Copy, Check, Heart, CheckCircle2, XCircle,
  Sparkles, Send, ArrowRight, Code, Eye, Pencil,
} from "lucide-react";
import { Term } from "../types";
import { getTermComponentOrFallback } from "../terms/registry";
import { useCopyState } from "../terms/copyUtils";

function LinkableText({
  text,
  links,
  onNavigate,
}: {
  text: string;
  links?: Array<{ termId: string; displayText: string }>;
  onNavigate?: (termId: string) => void;
}) {
  if (!links || links.length === 0 || !onNavigate) return <>{text}</>;

  const sorted = [...links].sort((a, b) => b.displayText.length - a.displayText.length);
  const pattern = sorted
    .map((l) => l.displayText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  if (!pattern) return <>{text}</>;

  const regex = new RegExp(`(${pattern})`, "g");
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, i) => {
        const link = sorted.find((l) => l.displayText === part);
        if (link) {
          return (
            <button
              key={i}
              onClick={() => onNavigate(link.termId)}
              className="inline font-medium text-brand-400 underline decoration-brand-400/40 underline-offset-2 transition-colors hover:text-brand-300 hover:decoration-brand-400"
            >
              {part}
            </button>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export function DetailDrawer({
  term,
  onClose,
  onNavigate,
  allTerms,
}: {
  term: Term;
  onClose: () => void;
  onNavigate?: (termId: string) => void;
  allTerms?: Term[];
}) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const { copiedMap, copy } = useCopyState();
  const [favorited, setFavorited] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [editingKeywords, setEditingKeywords] = useState(false);
  const [localKeywords, setLocalKeywords] = useState<string[]>(term.searchKeywords || []);
  const keywordInputRef = useRef<HTMLInputElement>(null);

  const compDef = getTermComponentOrFallback(term.componentId);
  const Component = compDef.component;
  const code = compDef.code;

  const displayKeywords = Array.from(new Set([...term.aliases, ...term.tags])).slice(0, 3);
  const primaryTemplate = term.promptTemplates[0];

  const similarTerms = allTerms
    ? allTerms.filter(
        (t) =>
          t.id !== term.id &&
          (t.category === term.category || t.tags.some((tag) => term.tags.includes(tag)))
      ).slice(0, 5)
    : [];

  useEffect(() => {
    const key = "semvis_favorites";
    try {
      const list = JSON.parse(localStorage.getItem(key) || "[]") as string[];
      setFavorited(list.includes(term.id));
    } catch { /* ignore */ }
  }, [term.id]);

  useEffect(() => {
    const saved = localStorage.getItem(`semvis_keywords_${term.id}`);
    if (saved) {
      try {
        setLocalKeywords(JSON.parse(saved));
      } catch { /* ignore */ }
    } else {
      setLocalKeywords(term.searchKeywords || []);
    }
  }, [term.id]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  const toggleFavorite = () => {
    const key = "semvis_favorites";
    try {
      const list = JSON.parse(localStorage.getItem(key) || "[]") as string[];
      const next = favorited ? list.filter((id) => id !== term.id) : [...list, term.id];
      localStorage.setItem(key, JSON.stringify(next));
      setFavorited(!favorited);
    } catch { /* ignore */ }
  };

  const copyAll = () => {
    const lines = [
      `【${term.nameCn}】 ${term.nameEn}`,
      `分类：${term.category} | 领域：${term.domain}`,
      ``,
      `▎定义`,
      term.definition,
      ``,
      `▎适用场景`,
      ...term.applicable.map((s) => `• ${s}`),
      ``,
      `▎不适用场景`,
      ...term.inapplicable.map((s) => `• ${s}`),
      ...(primaryTemplate ? ["", `▎AI提示词模板 — ${primaryTemplate.name}`, primaryTemplate.template] : []),
    ];
    copy("all", lines.join("\n"));
  };

  const sendToAI = () => {
    if (!primaryTemplate) return;
    window.dispatchEvent(
      new CustomEvent("semvis-send-to-ai", {
        detail: { text: `请根据以下设计意图生成组件代码：\n${primaryTemplate.template}` },
      })
    );
  };

  const saveKeywords = () => {
    const input = keywordInputRef.current?.value || "";
    const parsed = input.split(/[,，]/).map((s) => s.trim()).filter((s) => s.length > 0);
    const unique = Array.from(new Set(parsed));
    setLocalKeywords(unique);
    localStorage.setItem(`semvis_keywords_${term.id}`, JSON.stringify(unique));
    setEditingKeywords(false);
  };

  const sendCodeToAI = () => {
    window.dispatchEvent(
      new CustomEvent("semvis-send-to-ai", {
        detail: { text: `请基于以下组件代码进行优化或修改：\n\n${code.full}` },
      })
    );
  };

  return (
    <div ref={drawerRef} className="absolute inset-y-0 right-0 z-20 flex w-[28rem] flex-col border-l border-bg-overlay bg-bg-primary shadow-xl">
      {/* Block 1: Title bar */}
      <div className="flex items-start justify-between px-6 pt-6 pb-2">
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-text-primary">{term.nameCn}</h2>
          <p className="mt-0.5 text-sm text-text-tertiary">{term.nameEn}</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={toggleFavorite}
            title={favorited ? "取消收藏" : "收藏术语"}
            className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm transition-colors ${
              favorited
                ? "text-danger-400 hover:bg-danger-500/10"
                : "text-text-tertiary hover:bg-bg-card hover:text-text-primary"
            }`}
          >
            <Heart className={`h-4 w-4 ${favorited ? "fill-current" : ""}`} />
          </button>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-text-tertiary transition-colors hover:bg-bg-card hover:text-text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Block 2: Meta */}
      <div className="px-6 pb-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="shrink-0 rounded-full bg-brand-500/10 px-2.5 py-0.5 text-[11px] font-medium text-brand-400">
            {term.category}
          </span>
          {displayKeywords.map((k) => (
            <span
              key={k}
              className="rounded-md bg-bg-card px-2 py-0.5 text-[11px] text-text-secondary ring-1 ring-bg-overlay"
            >
              {k}
            </span>
          ))}
        </div>
      </div>

      {/* Content scroll area */}
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        {/* Block 3: Flip card preview */}
        <div className="relative mt-4" style={{ perspective: '1000px' }}>
          <div
            className="relative h-[180px] w-full"
            style={{
              transformStyle: 'preserve-3d',
              transition: 'transform 0.5s ease',
              transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            {/* Front: Preview */}
            <div
              className="absolute inset-0 rounded-xl bg-bg-deepest/80 ring-1 ring-bg-overlay p-5"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <button
                onClick={() => setFlipped(true)}
                title="查看代码"
                className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-md bg-bg-card text-text-tertiary shadow-sm ring-1 ring-bg-overlay transition-colors hover:text-text-primary"
              >
                <Code className="h-3.5 w-3.5" />
              </button>
              <div className="flex h-full items-center justify-center">
                <div className="scale-110">
                  <Component interactive={true} />
                </div>
              </div>
            </div>

            {/* Back: Code */}
            <div
              className="absolute inset-0 rounded-xl bg-bg-deepest/80 ring-1 ring-bg-overlay p-5"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5">
                <button
                  onClick={sendCodeToAI}
                  title="在AI设计中编辑"
                  className="flex h-7 items-center gap-1 rounded-md bg-brand-500/10 px-2 text-[10px] font-medium text-brand-400 ring-1 ring-brand-500/30 transition-colors hover:bg-brand-500/20"
                >
                  <Sparkles className="h-3 w-3" />
                  AI编辑
                </button>
                <button
                  onClick={() => copy("full", code.full)}
                  title={copiedMap["full"] ? "已复制" : "复制代码"}
                  className="flex h-7 w-7 items-center justify-center rounded-md bg-bg-card text-text-tertiary shadow-sm ring-1 ring-bg-overlay transition-colors hover:text-text-primary"
                >
                  {copiedMap["full"] ? (
                    <Check className="h-3.5 w-3.5 text-success-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  onClick={() => setFlipped(false)}
                  title="预览效果"
                  className="flex h-7 w-7 items-center justify-center rounded-md bg-bg-card text-text-tertiary shadow-sm ring-1 ring-bg-overlay transition-colors hover:text-text-primary"
                >
                  <Eye className="h-3.5 w-3.5" />
                </button>
              </div>
              <pre className="h-full overflow-auto pr-2 pt-1 text-[11px] leading-relaxed text-text-secondary">
                <code>{code.full}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Block 4: Definition */}
        <div className="mt-5">
          <p className="text-sm leading-relaxed text-text-primary">
            <LinkableText text={term.definition} links={term.links} onNavigate={onNavigate} />
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-bg-card p-3 ring-1 ring-bg-overlay">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-success-500">
              <CheckCircle2 className="h-3.5 w-3.5" />
              适用场景
            </div>
            <ul className="space-y-1.5">
              {term.applicable.map((s, i) => (
                <li key={i} className="flex items-start gap-1.5 text-xs text-text-secondary">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-success-500" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg bg-bg-card p-3 ring-1 ring-bg-overlay">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-danger-500">
              <XCircle className="h-3.5 w-3.5" />
              不适用场景
            </div>
            <ul className="space-y-1.5">
              {term.inapplicable.map((s, i) => (
                <li key={i} className="flex items-start gap-1.5 text-xs text-text-secondary">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-danger-500" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Block 5: AI Prompt */}
        {primaryTemplate && (
          <div className="mt-5">
            <div className="relative rounded-lg bg-brand-500/5 p-4 text-sm leading-relaxed text-text-primary ring-1 ring-brand-500/20">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-brand-400">
                <Sparkles className="h-3.5 w-3.5" />
                AI 提示词
              </div>
              {primaryTemplate.template}
              <button
                onClick={() => copy("template", primaryTemplate.template)}
                className="absolute right-2 top-2 z-10 rounded bg-bg-card p-1 text-text-tertiary shadow-sm ring-1 ring-bg-overlay transition-colors hover:text-text-primary"
              >
                {copiedMap["template"] ? (
                  <Check className="h-3.5 w-3.5 text-success-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        )}

        {/* Linked terms */}
        {term.links && term.links.length > 0 && onNavigate && allTerms && (
          <div className="mt-5">
            <div className="mb-2 text-xs font-medium text-text-tertiary">相关术语</div>
            <div className="flex flex-wrap gap-2">
              {term.links.map((link) => {
                const related = allTerms.find((t) => t.id === link.termId);
                if (!related) return null;
                return (
                  <button
                    key={link.termId}
                    onClick={() => onNavigate(link.termId)}
                    className="group inline-flex items-center gap-1 rounded-lg bg-bg-card px-3 py-1.5 text-xs text-text-secondary ring-1 ring-bg-overlay transition-all hover:bg-brand-500/5 hover:text-brand-400 hover:ring-brand-500/20"
                  >
                    {related.nameCn}
                    <ArrowRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Similar terms */}
        {similarTerms.length > 0 && onNavigate && (
          <div className="mt-5">
            <div className="mb-2 text-xs font-medium text-text-tertiary">相似推荐</div>
            <div className="flex flex-wrap gap-2">
              {similarTerms.map((t) => (
                <button
                  key={t.id}
                  onClick={() => onNavigate(t.id)}
                  className="group inline-flex items-center gap-1 rounded-lg bg-bg-card px-3 py-1.5 text-xs text-text-secondary ring-1 ring-bg-overlay transition-all hover:bg-brand-500/5 hover:text-brand-400 hover:ring-brand-500/20"
                >
                  {t.nameCn}
                  <ArrowRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search keywords */}
        <div className="mt-5">
          <div className="mb-1.5 flex items-center gap-2">
            <span className="text-xs font-medium text-text-tertiary">联想词</span>
            <button
              onClick={() => {
                if (editingKeywords) {
                  saveKeywords();
                } else {
                  setEditingKeywords(true);
                  setTimeout(() => keywordInputRef.current?.focus(), 0);
                }
              }}
              title={editingKeywords ? "保存" : "编辑联想词"}
              className="rounded p-0.5 text-text-tertiary transition-colors hover:bg-bg-card hover:text-text-primary"
            >
              {editingKeywords ? <Check className="h-3 w-3" /> : <Pencil className="h-3 w-3" />}
            </button>
          </div>
          {editingKeywords ? (
            <div>
              <input
                ref={keywordInputRef}
                defaultValue={localKeywords.join("，")}
                placeholder="用逗号分隔多个关键词"
                className="w-full rounded-md bg-bg-card px-2.5 py-1.5 text-xs text-text-primary ring-1 ring-bg-overlay placeholder:text-text-tertiary focus:outline-none focus:ring-brand-500/40"
                onKeyDown={(e) => { if (e.key === "Enter") saveKeywords(); }}
              />
              <p className="mt-1 text-[10px] text-text-tertiary">用逗号(,)或中文逗号(，)分隔</p>
            </div>
          ) : (
            localKeywords.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {localKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-md bg-bg-deepest px-2 py-0.5 text-[11px] text-text-tertiary"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-text-tertiary">暂无联想词</p>
            )
          )}
        </div>
      </div>

      {/* Bottom fixed actions */}
      {primaryTemplate && (
        <div className="shrink-0 border-t border-bg-overlay px-6 py-3">
          <div className="flex gap-2">
            <button
              onClick={copyAll}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-bg-card py-2 text-xs font-medium text-text-secondary ring-1 ring-bg-overlay transition-colors hover:bg-bg-hover hover:text-text-primary"
            >
              {copiedMap["all"] ? <Check className="h-3.5 w-3.5 text-success-500" /> : <Copy className="h-3.5 w-3.5" />}
              复制全部
            </button>
            <button
              onClick={sendToAI}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-500/10 py-2 text-xs font-medium text-brand-400 ring-1 ring-brand-500/30 transition-colors hover:bg-brand-500/20"
            >
              <Send className="h-3.5 w-3.5" />
              发送到AI设计
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
