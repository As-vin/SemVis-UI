import { useMemo, useState } from "react";
import {
  Puzzle, Search, X, Copy, Check,
  Monitor, ListTree, CreditCard, MousePointer, BellRing, Upload, Tags, Clock, Users
} from "lucide-react";
import { WIDGETS, WIDGET_CATEGORIES, Widget } from "./widgets";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  all: <Puzzle className="h-3.5 w-3.5" />,
  card: <CreditCard className="h-3.5 w-3.5" />,
  form: <MousePointer className="h-3.5 w-3.5" />,
  navigation: <ListTree className="h-3.5 w-3.5" />,
  feedback: <BellRing className="h-3.5 w-3.5" />,
  data: <Users className="h-3.5 w-3.5" />,
};

const WIDGET_ICONS: Record<string, React.ReactNode> = {
  "stat-card": <Monitor className="h-5 w-5" />,
  accordion: <ListTree className="h-5 w-5" />,
  "user-profile-card": <Users className="h-5 w-5" />,
  "step-indicator": <Clock className="h-5 w-5" />,
  "notification-item": <BellRing className="h-5 w-5" />,
  "pricing-card": <CreditCard className="h-5 w-5" />,
  "upload-zone": <Upload className="h-5 w-5" />,
  "tag-input": <Tags className="h-5 w-5" />,
  "timeline-item": <Clock className="h-5 w-5" />,
  "org-tree-node": <Users className="h-5 w-5" />,
};

type CodeTab = "html" | "css" | "react";

export default function CreativeWorkshop() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Widget | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [codeTab, setCodeTab] = useState<CodeTab>("html");

  const filtered = useMemo(() => {
    let list = WIDGETS;
    if (category !== "all") {
      list = list.filter((w) => w.category === category);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (w) =>
          w.name.toLowerCase().includes(q) ||
          w.description.toLowerCase().includes(q) ||
          w.tags.some((t) => t.includes(q))
      );
    }
    return list;
  }, [category, query]);

  const copyCode = async (widget: Widget, tab: CodeTab) => {
    const code = widget.code[tab];
    await navigator.clipboard.writeText(code);
    setCopiedId(`${widget.id}-${tab}`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="relative flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-bg-overlay px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10">
            <Puzzle className="h-4 w-4 text-brand-400" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-text-primary">组件库</h2>
            <p className="text-[11px] text-text-tertiary">一键复用的精美小组件与工具</p>
          </div>
          <span className="ml-auto rounded-full bg-bg-card px-2.5 py-0.5 text-[11px] text-text-tertiary ring-1 ring-bg-overlay">
            {filtered.length} 个组件
          </span>
        </div>

        {/* Search */}
        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索组件..."
            className="w-full rounded-lg bg-bg-card py-2 pl-10 pr-10 text-sm text-text-primary outline-none ring-1 ring-bg-overlay transition-all placeholder:text-text-tertiary focus:ring-brand-500/50"
          />
          {query && (
            <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary hover:text-text-primary">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Categories */}
        <div className="mt-3 flex flex-wrap gap-2">
          {WIDGET_CATEGORIES.map((c) => (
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
            <Puzzle className="mb-2 h-8 w-8 opacity-40" />
            <p className="text-sm">未找到匹配的组件</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((w) => (
              <WidgetCard
                key={w.id}
                widget={w}
                onPreview={() => { setSelected(w); setCodeTab("html"); }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Full-screen Detail Overlay */}
      {selected && (
        <div className="absolute inset-0 z-30 flex flex-col bg-bg-primary animate-in fade-in duration-200">
          {/* Overlay Header */}
          <div className="flex items-center justify-between border-b border-bg-overlay px-5 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-500/10">
                {WIDGET_ICONS[selected.id] || <Puzzle className="h-4 w-4 text-brand-400" />}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-text-primary">{selected.name}</h3>
                <p className="text-[11px] text-text-tertiary">{selected.description}</p>
              </div>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="flex h-7 w-7 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-bg-card hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Left: Interactive Preview */}
            <div className="flex flex-1 flex-col border-r border-bg-overlay">
              <div className="border-b border-bg-overlay px-5 py-2 text-xs font-medium text-text-secondary">
                实时交互预览
              </div>
              <div className="flex flex-1 items-center justify-center overflow-auto bg-bg-deepest/40 p-8">
                <div className="scale-100 transition-transform">
                  <InteractivePreview widget={selected} large />
                </div>
              </div>
            </div>

            {/* Right: Code Panel */}
            <div className="flex w-[32rem] flex-col">
              {/* Code Tabs */}
              <div className="flex border-b border-bg-overlay px-5">
                {(["html", "css", "react"] as CodeTab[]).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setCodeTab(tab)}
                    className={`relative px-3 py-2.5 text-xs font-medium transition-colors ${
                      codeTab === tab ? "text-brand-400" : "text-text-tertiary hover:text-text-secondary"
                    }`}
                  >
                    {tab.toUpperCase()}
                    {codeTab === tab && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500" />}
                  </button>
                ))}
                <div className="flex-1" />
                <button
                  onClick={() => copyCode(selected, codeTab)}
                  className={`my-1 flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                    copiedId === `${selected.id}-${codeTab}`
                      ? "bg-success-500/15 text-success-400 ring-1 ring-success-500/30"
                      : "bg-brand-500 text-white shadow-sm hover:bg-brand-600"
                  }`}
                >
                  {copiedId === `${selected.id}-${codeTab}` ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedId === `${selected.id}-${codeTab}` ? "已复制" : "复制当前代码"}
                </button>
              </div>

              {/* Code Content */}
              <div className="flex-1 overflow-auto p-4">
                <pre className="whitespace-pre-wrap break-all rounded-lg bg-bg-deepest p-4 text-[11px] leading-relaxed text-text-secondary">
                  <code>{selected.code[codeTab]}</code>
                </pre>
              </div>

              {/* Tags */}
              <div className="border-t border-bg-overlay px-5 py-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {selected.tags.map((t) => (
                    <span key={t} className="rounded bg-bg-deepest px-1.5 py-0.5 text-[10px] text-text-tertiary">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WidgetCard({
  widget,
  onPreview,
}: {
  widget: Widget;
  onPreview: () => void;
}) {
  return (
    <button
      onClick={onPreview}
      className="group flex flex-col rounded-xl bg-bg-card text-left ring-1 ring-bg-overlay transition-all hover:ring-brand-500/30 hover:shadow-md"
    >
      {/* Preview area - interactive */}
      <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-t-xl bg-bg-deepest/80 p-4">
        <InteractivePreview widget={widget} />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-center gap-2">
          <div className="text-sm font-medium text-text-primary">{widget.name}</div>
          <span className="ml-auto rounded bg-bg-deepest px-1.5 py-0.5 text-[10px] text-text-tertiary">
            {WIDGET_CATEGORIES.find((c) => c.key === widget.category)?.label || widget.category}
          </span>
        </div>
        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-text-secondary">
          {widget.description}
        </p>
        <div className="mt-2 flex flex-wrap gap-1">
          {widget.tags.slice(0, 3).map((t) => (
            <span key={t} className="rounded bg-bg-deepest px-1.5 py-0.5 text-[10px] text-text-tertiary">
              {t}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

function InteractivePreview({ widget, large = false }: { widget: Widget; large?: boolean }) {
  const base = large ? "scale-110" : "";

  switch (widget.id) {
    case "stat-card": {
      const [showDetail, setShowDetail] = useState(false);
      return (
        <div
          className={`${base} w-full max-w-[180px] rounded-lg bg-white p-3 shadow-sm cursor-pointer transition-all hover:shadow-md`}
          onMouseEnter={() => setShowDetail(true)}
          onMouseLeave={() => setShowDetail(false)}
        >
          <div className="text-[10px] text-gray-400">总销售额</div>
          <div className="text-lg font-bold text-gray-900">¥128,450</div>
          <div className="text-[10px] text-green-500">↑ 12.5%</div>
          {showDetail && (
            <div className="mt-2 border-t border-gray-100 pt-2 text-[9px] text-gray-500 animate-in fade-in slide-in-from-top-1">
              较上月增长 ¥14,230<br />去年同期 ¥114,220
            </div>
          )}
        </div>
      );
    }
    case "accordion": {
      const [open, setOpen] = useState(false);
      return (
        <div className={`${base} w-full max-w-[180px] rounded-lg border border-gray-200 bg-white overflow-hidden`}>
          <button
            onClick={() => setOpen(!open)}
            className="flex w-full items-center justify-between px-3 py-2 text-[11px] font-medium text-gray-700 hover:bg-gray-50"
          >
            <span>常见问题</span>
            <span className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>▼</span>
          </button>
          {open && (
            <div className="px-3 pb-2 text-[10px] text-gray-500 animate-in fade-in slide-in-from-top-1">
              进入「设置」{'>'}「个人资料」，点击编辑即可修改。
            </div>
          )}
        </div>
      );
    }
    case "user-profile-card": {
      const [followed, setFollowed] = useState(false);
      return (
        <div className={`${base} w-full max-w-[140px] rounded-xl bg-white p-3 text-center shadow-sm`}>
          <div className="mx-auto h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500" />
          <div className="mt-1 text-[11px] font-medium">张三</div>
          <div className="text-[9px] text-gray-400">产品经理</div>
          <div className="mt-2 flex justify-center gap-1.5">
            <button
              onClick={() => setFollowed(!followed)}
              className={`rounded-md px-2.5 py-1 text-[9px] font-medium transition-colors ${
                followed
                  ? "bg-gray-100 text-gray-600"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
            >
              {followed ? "已关注" : "关注"}
            </button>
            <button className="rounded-md bg-gray-100 px-2.5 py-1 text-[9px] text-gray-600 hover:bg-gray-200">
              私信
            </button>
          </div>
        </div>
      );
    }
    case "step-indicator": {
      const [current, setCurrent] = useState(1);
      const steps = ["填写信息", "验证手机", "完成注册"];
      return (
        <div className={`${base} flex items-center gap-1`}>
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-1">
              <button
                onClick={() => setCurrent(i)}
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-semibold transition-colors ${
                  i < current
                    ? "bg-green-500 text-white"
                    : i === current
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {i < current ? "✓" : i + 1}
              </button>
              {i < steps.length - 1 && (
                <div className={`h-0.5 w-4 transition-colors ${i < current ? "bg-green-500" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>
      );
    }
    case "notification-item": {
      const [read, setRead] = useState(false);
      return (
        <button
          onClick={() => setRead(true)}
          className={`${base} flex w-full max-w-[180px] gap-2 rounded-lg p-2.5 text-left transition-colors ${
            read ? "bg-white" : "bg-blue-50"
          }`}
        >
          {!read && <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />}
          <div>
            <div className="text-[10px] font-medium text-gray-800">系统更新</div>
            <div className="text-[9px] text-gray-500">新版本已安装</div>
          </div>
        </button>
      );
    }
    case "pricing-card": {
      const [hovered, setHovered] = useState(false);
      return (
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className={`${base} w-full max-w-[140px] rounded-xl border-2 bg-white p-3 text-center transition-all ${
            hovered ? "border-blue-500 shadow-lg shadow-blue-500/15" : "border-blue-500"
          }`}
        >
          <div className="text-[9px] font-medium text-blue-500">专业版</div>
          <div className="text-base font-bold">
            ¥99<span className="text-[9px] font-normal text-gray-400">/月</span>
          </div>
          <button className="mt-2 w-full rounded-md bg-blue-500 py-1 text-[9px] text-white transition-colors hover:bg-blue-600">
            立即升级
          </button>
        </div>
      );
    }
    case "upload-zone": {
      const [dragOver, setDragOver] = useState(false);
      return (
        <div
          onMouseEnter={() => setDragOver(true)}
          onMouseLeave={() => setDragOver(false)}
          className={`${base} flex w-full max-w-[160px] flex-col items-center rounded-lg border-2 border-dashed py-4 transition-colors cursor-pointer ${
            dragOver ? "border-blue-400 bg-blue-50/50" : "border-gray-300"
          }`}
        >
          <Upload className={`h-5 w-5 transition-colors ${dragOver ? "text-blue-500" : "text-gray-400"}`} />
          <div className={`text-[9px] mt-1 transition-colors ${dragOver ? "text-blue-500" : "text-gray-500"}`}>
            点击或拖拽上传
          </div>
        </div>
      );
    }
    case "tag-input": {
      const [tags, setTags] = useState(["React", "TS"]);
      const [input, setInput] = useState("");
      const addTag = () => {
        if (input.trim() && !tags.includes(input.trim())) {
          setTags([...tags, input.trim()]);
          setInput("");
        }
      };
      return (
        <div className={`${base} flex w-full max-w-[180px] flex-wrap items-center gap-1 rounded-lg border border-gray-300 bg-white p-2`}>
          {tags.map((t) => (
            <span key={t} className="inline-flex items-center gap-0.5 rounded-md bg-blue-50 px-1.5 py-0.5 text-[9px] text-blue-500">
              {t}
              <button
                onClick={() => setTags(tags.filter((x) => x !== t))}
                className="text-blue-400 hover:text-blue-600"
              >
                ×
              </button>
            </span>
          ))}
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTag()}
            placeholder="输入标签..."
            className="min-w-[60px] flex-1 border-0 bg-transparent text-[9px] outline-none"
          />
        </div>
      );
    }
    case "timeline-item": {
      return (
        <div className={`${base} relative flex w-full max-w-[160px] gap-2`}>
          <div className="relative z-10 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-500 shadow-[0_0_0_2px_#bfdbfe]" />
          <div className="absolute bottom-0 left-[4px] top-3 w-0.5 bg-gray-200" />
          <div>
            <div className="text-[9px] text-gray-400">10 分钟前</div>
            <div className="text-[10px] font-medium">订单已发货</div>
          </div>
        </div>
      );
    }
    case "org-tree-node": {
      const [expanded, setExpanded] = useState(false);
      return (
        <div className={`${base} w-full max-w-[160px] pl-2`}>
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-left hover:bg-gray-100"
          >
            <span className={`text-[8px] text-gray-400 transition-transform ${expanded ? "" : "-rotate-90"}`}>▼</span>
            <div className="h-5 w-5 rounded-full bg-gradient-to-br from-green-400 to-blue-500" />
            <span className="text-[10px] font-medium">技术部</span>
            <span className="ml-auto rounded-full bg-gray-100 px-1.5 py-0 text-[8px] text-gray-400">12人</span>
          </button>
          {expanded && (
            <div className="ml-4 mt-1 space-y-1 animate-in fade-in slide-in-from-top-1">
              <div className="flex items-center gap-1.5 rounded px-2 py-1">
                <div className="h-4 w-4 rounded-full bg-gray-200" />
                <span className="text-[9px]">前端组</span>
                <span className="ml-auto text-[8px] text-gray-400">5人</span>
              </div>
              <div className="flex items-center gap-1.5 rounded px-2 py-1">
                <div className="h-4 w-4 rounded-full bg-gray-200" />
                <span className="text-[9px]">后端组</span>
                <span className="ml-auto text-[8px] text-gray-400">7人</span>
              </div>
            </div>
          )}
        </div>
      );
    }
    default:
      return <Puzzle className="h-8 w-8 text-text-tertiary opacity-30" />;
  }
}
