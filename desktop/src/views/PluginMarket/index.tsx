import { useMemo, useState, useEffect, lazy, Suspense } from "react";
import {
  Plug, Search, Download, Star, Shield, ArrowLeft,
  Code2, Braces, FileJson, Database, Palette, Wand2, Globe, Terminal
} from "lucide-react";

const RUNTIME_MAP: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  "cli-runner": lazy(() => import("./plugins/CliRunner")),
  "json-beautify": lazy(() => import("./plugins/JsonBeautify")),
  "db-explorer": lazy(() => import("./plugins/DbExplorer")),
  "lingma-bind": lazy(() => import("./plugins/LingmaBind")),
  "code-snippets": lazy(() => import("./plugins/CodeSnippets")),
  "tailwind-ext": lazy(() => import("./plugins/TailwindExt")),
  "i18n-kit": lazy(() => import("./plugins/I18nKit")),
  "type-helper": lazy(() => import("./plugins/TypeHelper")),
};

interface PluginMeta {
  id: string;
  name: string;
  desc: string;
  version: string;
  author: string;
  category: string;
  icon: React.ReactNode;
  rating: number;
  downloads: number;
  verified: boolean;
}

const PLUGINS: PluginMeta[] = [
  {
    id: "lingma-bind",
    name: "Qoder CN 助手",
    desc: "绑定阿里云通义灵码/Qoder CN 账号，实现 AI 辅助编码与智能补全",
    version: "2.1.0",
    author: "Alibaba Cloud",
    category: "ai",
    icon: <Wand2 className="h-5 w-5" />,
    rating: 4.8,
    downloads: 125000,
    verified: true,
  },
  {
    id: "tailwind-ext",
    name: "Tailwind 扩展",
    desc: "增强 Tailwind CSS 智能提示，支持自定义主题变量与 OKLCH 色彩",
    version: "1.4.2",
    author: "SemVis Team",
    category: "dev",
    icon: <Palette className="h-5 w-5" />,
    rating: 4.6,
    downloads: 34200,
    verified: true,
  },
  {
    id: "db-explorer",
    name: "数据库浏览器",
    desc: "可视化浏览 SQLite 本地数据库，支持表结构查看与 SQL 执行",
    version: "1.0.5",
    author: "SemVis Team",
    category: "dev",
    icon: <Database className="h-5 w-5" />,
    rating: 4.5,
    downloads: 18600,
    verified: true,
  },
  {
    id: "i18n-kit",
    name: "国际化工具箱",
    desc: "一键提取中文文案、自动翻译、生成多语言 JSON 文件",
    version: "0.9.3",
    author: "OpenSource",
    category: "productivity",
    icon: <Globe className="h-5 w-5" />,
    rating: 4.3,
    downloads: 8900,
    verified: false,
  },
  {
    id: "json-beautify",
    name: "JSON 美化器",
    desc: "格式化、校验、压缩 JSON 数据，支持 Schema 验证",
    version: "1.2.0",
    author: "DevTools",
    category: "dev",
    icon: <FileJson className="h-5 w-5" />,
    rating: 4.7,
    downloads: 52100,
    verified: true,
  },
  {
    id: "code-snippets",
    name: "代码片段库",
    desc: "常用 React / TypeScript / Rust 代码片段快速插入",
    version: "1.1.1",
    author: "SemVis Team",
    category: "dev",
    icon: <Code2 className="h-5 w-5" />,
    rating: 4.4,
    downloads: 21300,
    verified: true,
  },
  {
    id: "type-helper",
    name: "TypeScript 助手",
    desc: "自动生成类型定义、接口推导、类型守卫代码",
    version: "0.8.2",
    author: "OpenSource",
    category: "dev",
    icon: <Braces className="h-5 w-5" />,
    rating: 4.2,
    downloads: 15400,
    verified: false,
  },
  {
    id: "cli-runner",
    name: "终端命令行",
    desc: "在应用内集成终端，支持常用命令快捷执行与脚本管理",
    version: "1.0.0",
    author: "SemVis Team",
    category: "productivity",
    icon: <Terminal className="h-5 w-5" />,
    rating: 4.0,
    downloads: 6700,
    verified: true,
  },
];

const CATEGORIES = [
  { key: "all", label: "全部" },
  { key: "ai", label: "AI 助手" },
  { key: "dev", label: "开发工具" },
  { key: "productivity", label: "效率提升" },
];

const STORAGE_KEY = "semvis_installed_plugins";

function readInstalled(): string[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveInstalled(ids: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

export default function PluginMarket() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [installed, setInstalled] = useState<string[]>(readInstalled);
  const [activePlugin, setActivePlugin] = useState<string | null>(null);

  useEffect(() => {
    saveInstalled(installed);
  }, [installed]);

  const filtered = useMemo(() => {
    let list = PLUGINS;
    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q)
      );
    }
    return list;
  }, [category, query]);

  const isInstalled = (id: string) => installed.includes(id);

  const install = (id: string) => {
    setInstalled((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const uninstall = (id: string) => {
    setInstalled((prev) => prev.filter((x) => x !== id));
    if (activePlugin === id) setActivePlugin(null);
  };

  const open = (id: string) => {
    if (RUNTIME_MAP[id]) {
      setActivePlugin(id);
    }
  };

  const installedCount = installed.length;

  // Plugin runtime view
  if (activePlugin) {
    const meta = PLUGINS.find((p) => p.id === activePlugin);
    const Runtime = RUNTIME_MAP[activePlugin];
    return (
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3 border-b border-bg-overlay px-6 py-3">
          <button
            onClick={() => setActivePlugin(null)}
            className="flex h-7 w-7 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-bg-card hover:text-text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
            {meta?.icon}
          </div>
          <div>
            <div className="text-sm font-semibold text-text-primary">{meta?.name}</div>
            <div className="text-[11px] text-text-tertiary">{meta?.desc}</div>
          </div>
        </div>
        <div className="flex-1 overflow-hidden p-4">
          {Runtime ? (
            <Suspense fallback={
              <div className="flex h-full items-center justify-center">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
              </div>
            }>
              <Runtime />
            </Suspense>
          ) : (
            <div className="flex h-full items-center justify-center text-text-tertiary">暂无运行环境</div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-bg-overlay px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10">
            <Plug className="h-4 w-4 text-brand-400" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-text-primary">插件市场</h2>
            <p className="text-[11px] text-text-tertiary">扩展能力，提升效率</p>
          </div>
          <span className="ml-auto rounded-full bg-bg-card px-2.5 py-0.5 text-[11px] text-text-tertiary ring-1 ring-bg-overlay">
            已安装 {installedCount} / {PLUGINS.length}
          </span>
        </div>

        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索插件..."
            className="w-full rounded-lg bg-bg-card py-2 pl-10 pr-4 text-sm text-text-primary outline-none ring-1 ring-bg-overlay transition-all placeholder:text-text-tertiary focus:ring-brand-500/50"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs transition-colors ${
                category === c.key
                  ? "bg-brand-500/20 text-brand-400 ring-1 ring-brand-500/30"
                  : "bg-bg-card text-text-tertiary hover:bg-bg-hover hover:text-text-secondary"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Plugin Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        {filtered.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center text-text-tertiary">
            <Plug className="mb-2 h-8 w-8 opacity-40" />
            <p className="text-sm">未找到匹配的插件</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((plugin) => (
              <PluginCard
                key={plugin.id}
                plugin={plugin}
                installed={isInstalled(plugin.id)}
                onInstall={() => install(plugin.id)}
                onUninstall={() => uninstall(plugin.id)}
                onOpen={() => open(plugin.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function PluginCard({
  plugin,
  installed,
  onInstall,
  onUninstall,
  onOpen,
}: {
  plugin: PluginMeta;
  installed: boolean;
  onInstall: () => void;
  onUninstall: () => void;
  onOpen: () => void;
}) {
  return (
    <div className="group flex flex-col rounded-xl bg-bg-card p-4 ring-1 ring-bg-overlay transition-all hover:ring-brand-500/30 hover:shadow-md">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
          {plugin.icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-sm font-semibold text-text-primary">{plugin.name}</span>
            {plugin.verified && <Shield className="h-3 w-3 shrink-0 text-success-400" />}
          </div>
          <div className="mt-0.5 text-[11px] text-text-tertiary">{plugin.author} · v{plugin.version}</div>
        </div>
      </div>

      <p className="mt-2.5 line-clamp-2 text-[11px] leading-relaxed text-text-secondary">
        {plugin.desc}
      </p>

      <div className="mt-3 flex items-center gap-3 text-[10px] text-text-tertiary">
        <div className="flex items-center gap-1">
          <Star className="h-3 w-3 fill-warning-400 text-warning-400" />
          <span>{plugin.rating}</span>
        </div>
        <div className="flex items-center gap-1">
          <Download className="h-3 w-3" />
          <span>{formatNum(plugin.downloads)}</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-2 border-t border-bg-overlay pt-3">
        {installed ? (
          <>
            <button
              onClick={onOpen}
              className="flex items-center gap-1.5 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition-all hover:bg-brand-600 active:scale-95"
            >
              打开
            </button>
            <button
              onClick={onUninstall}
              className="flex items-center gap-1.5 rounded-lg bg-bg-overlay px-3 py-1.5 text-xs font-medium text-text-tertiary transition-all hover:bg-danger-500/10 hover:text-danger-400"
            >
              卸载
            </button>
          </>
        ) : (
          <button
            onClick={onInstall}
            className="flex items-center gap-1.5 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition-all hover:bg-brand-600 active:scale-95"
          >
            <Download className="h-3.5 w-3.5" />
            安装
          </button>
        )}
      </div>
    </div>
  );
}

function formatNum(n: number): string {
  if (n >= 10000) return (n / 10000).toFixed(1) + "w";
  if (n >= 1000) return (n / 1000).toFixed(1) + "k";
  return String(n);
}
