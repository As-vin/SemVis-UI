import { useMemo, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { open } from "@tauri-apps/plugin-shell";
import {
  Globe, Search, X, ArrowRight,
  Shapes, Info, ExternalLink,
  BookOpen, BarChart3, PenTool, Code2, Box,
  Layers, Wrench, GitBranch, Sparkles,
} from "lucide-react";
import { RESOURCES, RESOURCE_CATEGORIES, ResourceItem } from "./resources";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  all: <Globe className="h-3.5 w-3.5" />,
  icon: <PenTool className="h-3.5 w-3.5" />,
  component: <Box className="h-3.5 w-3.5" />,
  chart: <BarChart3 className="h-3.5 w-3.5" />,
  template: <Layers className="h-3.5 w-3.5" />,
  design: <BookOpen className="h-3.5 w-3.5" />,
  tool: <Wrench className="h-3.5 w-3.5" />,
  repo: <GitBranch className="h-3.5 w-3.5" />,
};

interface ResourceNavProps {
  onOpenTemplateGallery?: () => void;
  onOpenAIDesignLibrary?: () => void;
}

export default function ResourceNav({ onOpenTemplateGallery, onOpenAIDesignLibrary }: ResourceNavProps) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [activeResource, setActiveResource] = useState<ResourceItem | null>(null);

  const filtered = useMemo(() => {
    let list = RESOURCES;
    if (category !== "all") {
      list = list.filter((r) => r.category === category);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.desc.toLowerCase().includes(q) ||
          r.tags.some((t) => t.includes(q))
      );
    }
    return list;
  }, [category, query]);

  const handleOpen = async (r: ResourceItem) => {
    if (r.id === "uiux84" && onOpenTemplateGallery) {
      onOpenTemplateGallery();
      return;
    }
    if (r.id === "ai-design-library" && onOpenAIDesignLibrary) {
      onOpenAIDesignLibrary();
      return;
    }
    if (r.embeddable === false) {
      try {
        await open(r.url);
      } catch {
        window.open(r.url, "_blank");
      }
      return;
    }
    setActiveResource(r);
  };

  if (activeResource && activeResource.id !== "uiux84" && activeResource.id !== "ai-design-library") {
    return (
      <ExternalViewer
        resource={activeResource}
        onClose={() => setActiveResource(null)}
      />
    );
  }

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-bg-overlay px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10">
            <Globe className="h-4 w-4 text-brand-400" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-text-primary">资源导航</h2>
            <p className="text-[11px] text-text-tertiary">前端 UI/UX 设计资源一站式导航</p>
          </div>
          <span className="ml-auto rounded-full bg-bg-card px-2.5 py-0.5 text-[11px] text-text-tertiary ring-1 ring-bg-overlay">
            {filtered.length} 个资源
          </span>
        </div>

        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索资源名称、标签..."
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

        <div className="mt-3 flex flex-wrap gap-2">
          {RESOURCE_CATEGORIES.map((c) => (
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

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        {filtered.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center text-text-tertiary">
            <Globe className="mb-2 h-8 w-8 opacity-40" />
            <p className="text-sm">未找到匹配的资源</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r) => (
              <ResourceCard key={r.id} resource={r} onOpen={() => handleOpen(r)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ResourceCard({
  resource,
  onOpen,
}: {
  resource: ResourceItem;
  onOpen: () => void;
}) {
  const isInternal = resource.url.startsWith("internal://");
  const isExternalOnly = resource.embeddable === false;

  const cardIcon = isInternal
    ? resource.id === "ai-design-library"
      ? <Sparkles className="h-5 w-5" />
      : <Layers className="h-5 w-5" />
    : <Code2 className="h-5 w-5" />;

  return (
    <div className={`group flex flex-col rounded-xl p-4 ring-1 transition-all hover:shadow-md ${
      isInternal
        ? "bg-brand-500/5 ring-brand-500/20 hover:ring-brand-500/40"
        : "bg-bg-card ring-bg-overlay hover:ring-brand-500/30"
    }`}>
      <div className="flex items-start gap-3">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
          isInternal ? "bg-brand-500/15 text-brand-400" : "bg-brand-500/10 text-brand-400"
        }`}>
          {cardIcon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-sm font-semibold text-text-primary">{resource.name}</span>
            {isInternal && (
              <span className="shrink-0 rounded-full bg-brand-500/15 px-1.5 py-0.5 text-[10px] font-medium text-brand-400">
                内置
              </span>
            )}
            {isExternalOnly && (
              <span className="shrink-0 rounded-full bg-bg-deepest px-1.5 py-0.5 text-[10px] text-text-tertiary" title="该网站禁止内嵌，将在外部浏览器打开">
                外部
              </span>
            )}
          </div>
          <div className="mt-0.5 text-[11px] text-text-tertiary">
            {RESOURCE_CATEGORIES.find((c) => c.key === resource.category)?.label}
          </div>
        </div>
      </div>

      <p className="mt-2.5 line-clamp-2 text-[11px] leading-relaxed text-text-secondary">
        {resource.desc}
      </p>

      <div className="mt-2 flex flex-wrap gap-1">
        {resource.tags.map((t) => (
          <span key={t} className="rounded bg-bg-deepest px-1.5 py-0.5 text-[10px] text-text-tertiary">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-end border-t border-bg-overlay pt-3">
        <button
          onClick={onOpen}
          className="flex items-center gap-1.5 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition-all hover:bg-brand-600 active:scale-95"
        >
          {isInternal ? "打开" : isExternalOnly ? "外部打开" : "进入"}
          {isExternalOnly ? <ExternalLink className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}

/* ── External Viewer with scaled iframe & floating menu ── */

function ExternalViewer({
  resource,
  onClose,
}: {
  resource: ResourceItem;
  onClose: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // Compute scale based on container size (responsive scaling)
  useEffect(() => {
    const compute = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const baseW = 1440;
      const baseH = 900;
      const s = Math.min(rect.width / baseW, rect.height / baseH, 1);
      setScale(s);
    };
    compute();
    const ro = new ResizeObserver(compute);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", compute);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", compute);
    };
  }, []);

  const ignoreDocClick = useRef(false);

  // Global click: close menu when clicking outside the button group.
  // Do NOT close menu when detail modal is open.
  // ignoreDocClick prevents the menu from closing when a sub-button is clicked.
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

  const handleOpenExternal = async () => {
    try {
      await open(resource.url);
    } catch {
      window.open(resource.url, "_blank");
    }
  };

  return (
    <div className="relative flex h-full flex-col bg-bg-deepest">
      {/* Scaled iframe */}
      <div ref={containerRef} className="flex-1 overflow-hidden">
        <div
          className="flex items-start justify-center"
          style={{
            width: `${100 / scale}%`,
            height: `${100 / scale}%`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <iframe
            src={resource.url}
            className="border-0"
            style={{ width: "100%", height: "100%", minHeight: "100vh" }}
            title={resource.name}
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          />
        </div>
      </div>

      {/* Floating glass menu button (bottom-right) */}
      <div ref={menuRef} className="absolute bottom-0 right-6 z-50" style={{ width: 150, height: 35 }}>
        <div className="relative">
          {/* Close button */}
          <button
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              ignoreDocClick.current = true;
              onClose();
            }}
            className={`absolute z-50 flex h-11 w-11 origin-bottom items-center justify-center rounded-full border border-white/35 text-white shadow-lg transition-all delay-0 duration-200 active:ring-2 active:ring-white/30 ${menuOpen ? "scale-100 opacity-100 visible" : "scale-0 opacity-0 invisible"}`}
            style={{ bottom: "68px", right: 0, backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", background: "rgba(30,41,59,0.5)" }}
            title="关闭"
          >
            <X className="h-4 w-4 drop-shadow" />
          </button>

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

          {/* External browser button */}
          <button
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              ignoreDocClick.current = true;
              handleOpenExternal();
            }}
            className={`absolute z-50 flex h-11 w-11 origin-right items-center justify-center rounded-full border border-white/35 text-white shadow-lg transition-all delay-150 duration-200 active:ring-2 active:ring-white/30 ${menuOpen ? "scale-100 opacity-100 visible" : "scale-0 opacity-0 invisible"}`}
            style={{ bottom: 0, right: "68px", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", background: "rgba(30,41,59,0.5)" }}
            title="外部浏览器打开"
          >
            <ExternalLink className="h-4 w-4 drop-shadow" />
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
                  <Globe className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-text-primary">{resource.name}</h3>
                  <p className="text-[11px] text-text-tertiary">
                    {RESOURCE_CATEGORIES.find((c) => c.key === resource.category)?.label}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-text-secondary">{resource.desc}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {resource.tags.map((t) => (
                  <span key={t} className="rounded bg-bg-deepest px-1.5 py-0.5 text-[10px] text-text-tertiary">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-[11px] text-text-tertiary">
                <span className="truncate">{resource.url}</span>
                <button
                  onClick={handleOpenExternal}
                  className="inline-flex shrink-0 items-center justify-center rounded p-1 text-text-tertiary transition-colors hover:bg-bg-deepest hover:text-brand-400"
                  title="外部浏览器打开"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => setShowDetail(false)}
                  className="rounded-lg bg-brand-500 px-4 py-1.5 text-xs font-medium text-white shadow-sm transition-all hover:bg-brand-600"
                >
                  知道了
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
