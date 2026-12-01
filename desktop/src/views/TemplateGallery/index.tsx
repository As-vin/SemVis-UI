import { useMemo, useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutTemplate, Search, X, Copy, Check, Eye, Smartphone, BarChart3, FileText,
  Palette, Radius, Tag, Code, Shapes, Info
} from "lucide-react";
import { TEMPLATES, TEMPLATE_CATEGORIES, TemplateMeta } from "./templates";

const STYLE_TAG_MAP: Record<string, { label: string; color: string }> = {
  flat: { label: "扁平", color: "#3B82F6" },
  soft: { label: "柔和", color: "#8B5CF6" },
  glass: { label: "玻璃", color: "#06B6D4" },
  hard: { label: "硬核", color: "#EF4444" },
  depth: { label: "纵深", color: "#F59E0B" },
  neon: { label: "霓虹", color: "#10B981" },
  clay: { label: "黏土", color: "#EC4899" },
  gradient: { label: "渐变", color: "#8B5CF6" },
  mono: { label: "单色", color: "#6B7280" },
  pixel: { label: "像素", color: "#E60012" },
  paper: { label: "纸感", color: "#C08A4A" },
  term: { label: "终端", color: "#1FB800" },
};

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  all: <LayoutTemplate className="h-3.5 w-3.5" />,
  general: <Palette className="h-3.5 w-3.5" />,
  landing: <FileText className="h-3.5 w-3.5" />,
  bi: <BarChart3 className="h-3.5 w-3.5" />,
  mobile: <Smartphone className="h-3.5 w-3.5" />,
};

export default function TemplateGallery({ onBack }: { onBack?: () => void }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [previewTemplate, setPreviewTemplate] = useState<TemplateMeta | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [htmlContent, setHtmlContent] = useState<string>("");
  const [loadingHtml, setLoadingHtml] = useState(false);
  const [viewMode, setViewMode] = useState<"preview" | "code">("preview");
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showDetail, setShowDetail] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const ignoreDocClick = useRef(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (showDetail) return;
      if (ignoreDocClick.current) {
        ignoreDocClick.current = false;
        return;
      }
      if (menuRef.current) {
        const rect = menuRef.current.getBoundingClientRect();
        const x = e.clientX;
        const y = e.clientY;
        if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
          setMenuOpen(false);
        }
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [menuOpen, showDetail]);

  const filtered = useMemo(() => {
    let list = TEMPLATES;
    if (category !== "all") {
      list = list.filter((t) => t.category === category);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (t) =>
          t.nameCn.toLowerCase().includes(q) ||
          t.nameEn.toLowerCase().includes(q) ||
          t.styleTag.toLowerCase().includes(q) ||
          t.fileName.toLowerCase().includes(q)
      );
    }
    return list;
  }, [category, query]);

  const loadHtml = useCallback(async (fileName: string) => {
    setLoadingHtml(true);
    try {
      const res = await fetch(`/templates/${fileName}`);
      const text = await res.text();
      setHtmlContent(text);
    } catch (e) {
      setHtmlContent("<!-- 加载失败 -->");
    } finally {
      setLoadingHtml(false);
    }
  }, []);

  const openPreview = (t: TemplateMeta) => {
    setPreviewTemplate(t);
    setViewMode("preview");
    loadHtml(t.fileName);
  };

  const copyCurrentHtml = async () => {
    if (!htmlContent) return;
    await navigator.clipboard.writeText(htmlContent);
    setCopiedId("current");
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="relative flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-bg-overlay px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10">
            <LayoutTemplate className="h-4 w-4 text-brand-400" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-text-primary">UIUX84 模板库</h2>
            <p className="text-[11px] text-text-tertiary">85+ 设计模板 · 一键预览与复制</p>
          </div>
          <span className="ml-auto rounded-full bg-bg-card px-2.5 py-0.5 text-[11px] text-text-tertiary ring-1 ring-bg-overlay">
            {filtered.length} 个模板
          </span>
        </div>

        {/* Search */}
        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索模板名称、风格标签..."
            className="w-full rounded-lg bg-bg-card py-2 pl-10 pr-10 text-sm text-text-primary outline-none ring-1 ring-bg-overlay transition-all placeholder:text-text-tertiary focus:ring-brand-500/50"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category filters */}
        <div className="mt-3 flex flex-wrap gap-2">
          {TEMPLATE_CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs transition-colors ${
                category === c.key
                  ? "bg-brand-500/20 text-brand-400 ring-1 ring-brand-500/30"
                  : "bg-bg-card text-text-tertiary hover:bg-bg-hover hover:text-text-secondary"
              }`}
            >
              {CATEGORY_ICONS[c.key]}
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Floating glass menu (bottom-right) */}
      <div ref={menuRef} className="absolute bottom-0 right-6 z-50" style={{ width: 150, height: 35 }}>
        <div className="relative">
          {/* Close / Back button */}
          {onBack && (
            <button
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                ignoreDocClick.current = true;
                onBack();
              }}
              className={`absolute z-50 flex h-11 w-11 origin-bottom items-center justify-center rounded-full border border-white/35 text-white shadow-lg transition-all delay-0 duration-200 active:ring-2 active:ring-white/30 ${menuOpen ? "scale-100 opacity-100 visible" : "scale-0 opacity-0 invisible"}`}
              style={{ bottom: "68px", right: 0, backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", background: "rgba(30,41,59,0.5)" }}
              title="关闭"
            >
              <X className="h-4 w-4 drop-shadow" />
            </button>
          )}

          {/* Detail button */}
          <button
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              ignoreDocClick.current = true;
              setShowDetail(true);
              setMenuOpen(false);
            }}
            className={`absolute z-50 flex h-11 w-11 origin-bottom-right items-center justify-center rounded-full border border-white/35 text-white shadow-lg transition-all delay-75 duration-200 active:ring-2 active:ring-white/30 ${menuOpen ? "scale-100 opacity-100 visible" : "scale-0 opacity-0 invisible"}`}
            style={{ bottom: "56px", right: "56px", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", background: "rgba(30,41,59,0.5)" }}
            title="详情"
          >
            <Info className="h-4 w-4 drop-shadow" />
          </button>

          {/* Main trigger button — toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(!menuOpen);
            }}
            className="absolute bottom-0 right-0 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/35 text-white shadow-xl transition-all duration-200 hover:scale-105 active:ring-2 active:ring-white/30"
            style={{ backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", background: "rgba(30,41,59,0.5)" }}
            title="菜单"
          >
            <Shapes className="h-6 w-6 drop-shadow" />
          </button>
        </div>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {showDetail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-[60] flex items-center justify-center bg-black/50"
            onClick={() => setShowDetail(false)}
          >
            <div
              className="mx-4 w-full max-w-sm rounded-2xl bg-bg-card p-5 ring-1 ring-bg-overlay shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                  <LayoutTemplate className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-text-primary">UIUX84 模板库</h3>
                  <p className="text-[11px] text-text-tertiary">HTML 模板</p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-text-secondary">
                收录 85+ 种前端 UI 设计风格的 HTML 模板，涵盖极简主义、新拟态、玻璃拟态、野兽派、赛博朋克等热门风格。支持分类筛选、关键词搜索、实时预览和一键复制源码。
              </p>
              <div className="mt-3 flex flex-wrap gap-1">
                {["HTML", "模板", "85+", "预览", "复制源码"].map((t) => (
                  <span key={t} className="rounded bg-bg-deepest px-1.5 py-0.5 text-[10px] text-text-tertiary">{t}</span>
                ))}
              </div>
              <div className="mt-4 flex justify-end">
                <button onClick={() => setShowDetail(false)} className="rounded-lg bg-brand-500 px-4 py-1.5 text-xs font-medium text-white shadow-sm transition-all hover:bg-brand-600">
                  知道了
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        {filtered.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center text-text-tertiary">
            <LayoutTemplate className="mb-2 h-8 w-8 opacity-40" />
            <p className="text-sm">未找到匹配的模板</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((t) => (
              <TemplateCard
                key={t.id}
                template={t}
                onPreview={() => openPreview(t)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Full-screen Preview Overlay */}
      {previewTemplate && (
        <div className="absolute inset-0 z-30 flex flex-col bg-bg-primary animate-in fade-in duration-200">
          {/* Overlay Header */}
          <div className="flex items-center justify-between border-b border-bg-overlay px-5 py-3">
            <div className="min-w-0 flex items-center gap-2">
              <div
                className="h-4 w-4 rounded-sm"
                style={{ background: previewTemplate.brandColor }}
              />
              <div>
                <h3 className="truncate text-sm font-semibold text-text-primary">{previewTemplate.nameCn}</h3>
                <p className="text-[11px] text-text-tertiary">{previewTemplate.nameEn}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {/* View toggle */}
              <div className="flex rounded-md bg-bg-card p-0.5 ring-1 ring-bg-overlay">
                <button
                  onClick={() => setViewMode("preview")}
                  className={`rounded px-2 py-1 text-[11px] transition-colors ${
                    viewMode === "preview" ? "bg-brand-500/15 text-brand-400" : "text-text-tertiary hover:text-text-secondary"
                  }`}
                >
                  <Eye className="h-3 w-3" />
                </button>
                <button
                  onClick={() => setViewMode("code")}
                  className={`rounded px-2 py-1 text-[11px] transition-colors ${
                    viewMode === "code" ? "bg-brand-500/15 text-brand-400" : "text-text-tertiary hover:text-text-secondary"
                  }`}
                >
                  <Code className="h-3 w-3" />
                </button>
              </div>
              <button
                onClick={copyCurrentHtml}
                title="复制源码"
                className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-500/10 text-brand-400 ring-1 ring-brand-500/30 transition-colors hover:bg-brand-500/20"
              >
                {copiedId === "current" ? <Check className="h-3.5 w-3.5 text-success-500" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
              <button
                onClick={() => setPreviewTemplate(null)}
                className="flex h-7 w-7 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-bg-card hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Overlay Content */}
          <div className="flex-1 overflow-hidden">
            {viewMode === "preview" ? (
              <div className="h-full w-full bg-bg-deepest">
                <iframe
                  ref={iframeRef}
                  src={`/templates/${previewTemplate.fileName}`}
                  className="h-full w-full border-0"
                  title={previewTemplate.nameCn}
                  sandbox="allow-scripts"
                />
              </div>
            ) : (
              <div className="h-full overflow-auto p-4">
                {loadingHtml ? (
                  <div className="flex h-32 items-center justify-center">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
                  </div>
                ) : (
                  <pre className="whitespace-pre-wrap break-all rounded-lg bg-bg-deepest p-4 text-[11px] leading-relaxed text-text-secondary">
                    <code>{htmlContent}</code>
                  </pre>
                )}
              </div>
            )}
          </div>

          {/* Overlay Footer - Meta */}
          <div className="border-t border-bg-overlay px-5 py-3">
            <div className="flex flex-wrap items-center gap-3 text-[11px]">
              <span className="inline-flex items-center gap-1 text-text-tertiary">
                <Palette className="h-3 w-3" />
                {previewTemplate.brandColor}
              </span>
              <span className="inline-flex items-center gap-1 text-text-tertiary">
                <Radius className="h-3 w-3" />
                圆角 {previewTemplate.borderRadius}px
              </span>
              <span className="inline-flex items-center gap-1 text-text-tertiary">
                <Tag className="h-3 w-3" />
                {STYLE_TAG_MAP[previewTemplate.styleTag]?.label || previewTemplate.styleTag}
              </span>
              <span className="ml-auto text-text-tertiary">{previewTemplate.fileName}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TemplateCard({
  template,
  onPreview,
}: {
  template: TemplateMeta;
  onPreview: () => void;
}) {
  const styleInfo = STYLE_TAG_MAP[template.styleTag];

  return (
    <button
      onClick={onPreview}
      className="group flex flex-col rounded-xl bg-bg-card text-left ring-1 ring-bg-overlay transition-all hover:ring-brand-500/30 hover:shadow-md"
    >
      {/* CSS Mockup Preview */}
      <div
        className="relative h-32 overflow-hidden rounded-t-xl"
        style={{ background: template.bgColor }}
      >
        {/* Top nav bar mockup */}
        <div
          className="flex items-center gap-1.5 px-2.5 py-1.5"
          style={{ background: `${template.brandColor}18` }}
        >
          <div className="h-2 w-2 rounded-full" style={{ background: template.primaryColor }} />
          <div className="h-1.5 w-8 rounded-sm opacity-60" style={{ background: template.textColor }} />
          <div className="ml-auto flex gap-1">
            <div className="h-1.5 w-4 rounded-sm opacity-40" style={{ background: template.textColor }} />
            <div className="h-1.5 w-4 rounded-sm opacity-40" style={{ background: template.textColor }} />
          </div>
        </div>

        {/* Hero / title area */}
        <div className="px-2.5 pt-2 pb-1">
          <div className="h-2 w-16 rounded-sm opacity-80" style={{ background: template.textColor }} />
          <div className="mt-1 h-1 w-10 rounded-sm opacity-50" style={{ background: template.textColor }} />
        </div>

        {/* Content blocks grid */}
        <div className="grid grid-cols-3 gap-1 px-2.5 pt-1">
          <div
            className="col-span-2 h-10 rounded p-1.5"
            style={{
              background: template.cardColor,
              borderRadius: template.borderRadius,
              border: `1px solid ${template.primaryColor}20`,
            }}
          >
            <div className="h-1 w-8 rounded-sm opacity-60" style={{ background: template.textColor }} />
            <div className="mt-1 h-0.5 w-full rounded-sm opacity-30" style={{ background: template.textColor }} />
            <div className="mt-0.5 h-0.5 w-2/3 rounded-sm opacity-30" style={{ background: template.textColor }} />
          </div>
          <div
            className="h-10 rounded p-1"
            style={{
              background: template.secondaryColor + "25",
              borderRadius: template.borderRadius,
            }}
          >
            <div className="h-0.5 w-4 rounded-sm opacity-50" style={{ background: template.textColor }} />
            <div className="mt-0.5 h-0.5 w-5 rounded-sm opacity-30" style={{ background: template.textColor }} />
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex gap-1 px-2.5 pt-1">
          <div
            className="h-5 flex-1 rounded"
            style={{
              background: template.cardColor,
              borderRadius: template.borderRadius,
              border: `1px solid ${template.primaryColor}15`,
            }}
          />
          <div
            className="h-5 w-8 rounded"
            style={{
              background: template.primaryColor + "30",
              borderRadius: template.borderRadius,
            }}
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3 text-left">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-sm font-medium text-text-primary">{template.nameCn}</div>
            <div className="mt-0.5 truncate text-[11px] text-text-tertiary">{template.nameEn}</div>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {styleInfo && (
            <span
              className="rounded px-1.5 py-0.5 text-[10px] font-medium"
              style={{
                background: `${styleInfo.color}15`,
                color: styleInfo.color,
              }}
            >
              {styleInfo.label}
            </span>
          )}
          <span className="inline-flex items-center gap-0.5 rounded bg-bg-deepest px-1.5 py-0.5 text-[10px] text-text-tertiary">
            <Radius className="h-2.5 w-2.5" />
            {template.borderRadius}px
          </span>
          <span className="ml-auto text-[10px] text-text-tertiary">
            #{String(template.id).padStart(2, "0")}
          </span>
        </div>
      </div>
    </button>
  );
}
