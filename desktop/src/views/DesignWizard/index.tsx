import { useState, useMemo, useEffect, useCallback } from "react";
import {
  Palette, ChevronRight, ChevronLeft, Copy, Check, RotateCcw, FileText,
  Monitor, Smartphone, Layout, Globe, Radius, Type, Sparkles, Package,
  Grid3X3, List, LayoutTemplate, BarChart3, Menu, Briefcase,
  BookOpen, Table, MousePointerClick, Image, Lightbulb, Wand2,
  Search, User, Settings, MessageSquare, Bell, AlertTriangle,
  AlertCircle, CheckCircle, Upload, Layers, Navigation,
  Box,
  Star, Zap, Flag, Calendar, Clock,
  Lock, Unlock, Filter,
  MoreHorizontal, ArrowUpDown,
  PanelLeft, PanelRight, PanelTop, PanelBottom,
} from "lucide-react";
import { DesignConfig, DEFAULT_CONFIG } from "./types";
import {
  STEPS,
  PLATFORM_OPTIONS,
  CONTENT_TYPE_OPTIONS,
  LAYOUT_OPTIONS,
  COMPONENT_OPTIONS,
  EFFECT_OPTIONS,
  SPACING_OPTIONS,
} from "./config";
import {
  UI_STYLES,
  COLOR_PALETTES,
  FONT_PAIRINGS,
} from "../../services/design-specs";
import { generatePrompt, generateShortPrompt } from "./promptGen";
import RealPreview from "./RealPreview";

const PLATFORM_ICONS: Record<string, React.ReactNode> = {
  web: <Globe className="h-5 w-5" />,
  mobile: <Smartphone className="h-5 w-5" />,
  desktop: <Monitor className="h-5 w-5" />,
};

const CONTENT_ICON_MAP: Record<string, React.ReactNode> = {
  page: <LayoutTemplate className="h-5 w-5" />,
  form: <FileText className="h-5 w-5" />,
  modal: <MousePointerClick className="h-5 w-5" />,
  component: <Package className="h-5 w-5" />,
  list: <List className="h-5 w-5" />,
  layout: <Layout className="h-5 w-5" />,
  dashboard: <BarChart3 className="h-5 w-5" />,
  menu: <Menu className="h-5 w-5" />,
  workbench: <Briefcase className="h-5 w-5" />,
  landing: <Image className="h-5 w-5" />,
  blog: <BookOpen className="h-5 w-5" />,
  table: <Table className="h-5 w-5" />,
  login: <Lock className="h-5 w-5" />,
  register: <User className="h-5 w-5" />,
  "reset-password": <Unlock className="h-5 w-5" />,
  profile: <User className="h-5 w-5" />,
  settings: <Settings className="h-5 w-5" />,
  messages: <MessageSquare className="h-5 w-5" />,
  notifications: <Bell className="h-5 w-5" />,
  "search-page": <Search className="h-5 w-5" />,
  "404": <AlertTriangle className="h-5 w-5" />,
  "500": <AlertCircle className="h-5 w-5" />,
  empty: <Box className="h-5 w-5" />,
  "single-form": <FileText className="h-5 w-5" />,
  "multi-form": <Layers className="h-5 w-5" />,
  "step-form": <CheckCircle className="h-5 w-5" />,
  "chat-form": <MessageSquare className="h-5 w-5" />,
  "conditional-form": <Filter className="h-5 w-5" />,
  "upload-form": <Upload className="h-5 w-5" />,
  "card-list": <Grid3X3 className="h-5 w-5" />,
  "media-list": <Image className="h-5 w-5" />,
  "compact-list": <List className="h-5 w-5" />,
  "tree-list": <Layers className="h-5 w-5" />,
  "timeline-list": <Clock className="h-5 w-5" />,
  waterfall: <LayoutTemplate className="h-5 w-5" />,
  "tree-table": <Table className="h-5 w-5" />,
  "virtual-table": <Table className="h-5 w-5" />,
  "stat-card": <BarChart3 className="h-5 w-5" />,
  "trend-chart": <BarChart3 className="h-5 w-5" />,
  ranking: <Star className="h-5 w-5" />,
  "data-panel": <Layout className="h-5 w-5" />,
  calendar: <Calendar className="h-5 w-5" />,
  "top-nav": <PanelTop className="h-5 w-5" />,
  "side-nav": <PanelLeft className="h-5 w-5" />,
  breadcrumb: <MoreHorizontal className="h-5 w-5" />,
  tabs: <LayoutTemplate className="h-5 w-5" />,
  steps: <CheckCircle className="h-5 w-5" />,
  pagination: <ArrowUpDown className="h-5 w-5" />,
  "dropdown-menu": <Menu className="h-5 w-5" />,
  "alert-modal": <AlertTriangle className="h-5 w-5" />,
  drawer: <PanelRight className="h-5 w-5" />,
  "bottom-sheet": <PanelBottom className="h-5 w-5" />,
  toast: <Bell className="h-5 w-5" />,
  loading: <Clock className="h-5 w-5" />,
  skeleton: <Box className="h-5 w-5" />,
  "empty-state": <Box className="h-5 w-5" />,
  "result-page": <Flag className="h-5 w-5" />,
  "button-group": <MousePointerClick className="h-5 w-5" />,
  toolbar: <Wand2 className="h-5 w-5" />,
  "batch-action": <CheckCircle className="h-5 w-5" />,
  "quick-action": <Zap className="h-5 w-5" />,
  "context-menu": <MoreHorizontal className="h-5 w-5" />,
};

export default function DesignWizard() {
  const [step, setStep] = useState(0);
  const [config, setConfig] = useState<DesignConfig>({ ...DEFAULT_CONFIG });
  const [copied, setCopied] = useState(false);
  const [promptMode, setPromptMode] = useState<"full" | "short">("full");
  const [editablePrompt, setEditablePrompt] = useState("");
  const [promptEdited, setPromptEdited] = useState(false);

  const updateConfig = <K extends keyof DesignConfig>(key: K, value: DesignConfig[K]) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const toggleComponent = (key: string) => {
    setConfig((prev) => {
      const exists = prev.components.includes(key);
      return {
        ...prev,
        components: exists ? prev.components.filter((c) => c !== key) : [...prev.components, key],
      };
    });
  };

  const toggleEffect = (key: string) => {
    setConfig((prev) => {
      const exists = prev.effects.includes(key);
      return {
        ...prev,
        effects: exists ? prev.effects.filter((e) => e !== key) : [...prev.effects, key],
      };
    });
  };

  const prompt = useMemo(() => {
    return promptMode === "full" ? generatePrompt(config) : generateShortPrompt(config);
  }, [config, promptMode]);

  // Sync editable prompt when generated prompt changes (unless user edited)
  useEffect(() => {
    if (!promptEdited) {
      setEditablePrompt(prompt);
    }
  }, [prompt, promptEdited]);

  const copyPrompt = async () => {
    const textToCopy = promptEdited ? editablePrompt : prompt;
    await navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sendToAIDesign = () => {
    const platform = PLATFORM_OPTIONS.find((p) => p.key === config.platform)?.label || config.platform;
    const content = CONTENT_TYPE_OPTIONS.find((c) => c.key === config.contentType)?.label || config.contentType;
    const title = `${platform} ${content} 设计`;
    const description = promptEdited ? editablePrompt : prompt;

    localStorage.setItem("semvis_wizard_to_ai", JSON.stringify({
      title,
      description,
      styleId: config.style,
      paletteId: config.palette,
      fontId: config.font,
      autoCreate: true,
    }));
    window.dispatchEvent(new CustomEvent("semvis-wizard-to-ai"));
  };

  const reset = () => {
    setConfig({ ...DEFAULT_CONFIG });
    setStep(0);
    setPromptEdited(false);
  };

  const goToNextStep = useCallback(() => {
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  }, []);

  const goToPrevStep = useCallback(() => {
    setStep((s) => Math.max(0, s - 1));
  }, []);

  const canNext = () => {
    if (step === 0) return !!config.platform;
    if (step === 1) return !!config.contentType;
    if (step === 2) return !!config.style;
    return true;
  };

  // Ctrl+Z to go back
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        e.preventDefault();
        goToPrevStep();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goToPrevStep]);

  return (
    <div className="relative flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-bg-overlay px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10">
            <Palette className="h-4 w-4 text-brand-400" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-text-primary">设计向导</h2>
            <p className="text-[11px] text-text-tertiary">引导式配置 → 实时预览 → 专业提示词</p>
          </div>
          <button
            onClick={reset}
            className="ml-auto flex items-center gap-1 rounded-md bg-bg-card px-2.5 py-1 text-[11px] text-text-tertiary ring-1 ring-bg-overlay transition-colors hover:text-text-secondary"
          >
            <RotateCcw className="h-3 w-3" />
            重置
          </button>
        </div>

        {/* Step indicator */}
        <div className="mt-4 flex items-center gap-1">
          {STEPS.map((s, idx) => (
            <div key={s.key} className="flex items-center">
              <button
                onClick={() => setStep(idx)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs transition-all ${
                  idx === step
                    ? "bg-brand-500/15 text-brand-400 ring-1 ring-brand-500/30"
                    : idx < step
                    ? "bg-success-500/10 text-success-500"
                    : "bg-bg-card text-text-tertiary hover:text-text-secondary"
                }`}
              >
                <span className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                  idx === step ? "bg-brand-500 text-white" : idx < step ? "bg-success-500 text-white" : "bg-bg-overlay text-text-tertiary"
                }`}>
                  {idx < step ? "✓" : idx + 1}
                </span>
                {s.label}
              </button>
              {idx < STEPS.length - 1 && (
                <ChevronRight className="mx-0.5 h-3 w-3 text-text-tertiary" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {step === 0 && (
          <StepPlatform config={config} onChange={(v) => updateConfig("platform", v)} onNext={goToNextStep} />
        )}
        {step === 1 && (
          <StepContent config={config} onChange={(v) => updateConfig("contentType", v)} onNext={goToNextStep} />
        )}
        {step === 2 && (
          <StepStyle config={config} onChange={(v) => updateConfig("style", v)} onNext={goToNextStep} />
        )}
        {step === 3 && (
          <StepParams
            config={config}
            onChange={updateConfig}
            onToggleComponent={toggleComponent}
            onToggleEffect={toggleEffect}
          />
        )}
        {step === 4 && (
          <StepPreview
            config={config}
            prompt={prompt}
            editablePrompt={editablePrompt}
            promptEdited={promptEdited}
            onPromptChange={(v) => { setEditablePrompt(v); setPromptEdited(true); }}
            onResetPrompt={() => { setEditablePrompt(prompt); setPromptEdited(false); }}
            promptMode={promptMode}
            onModeChange={setPromptMode}
            copied={copied}
            onCopy={copyPrompt}
          />
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-bg-overlay px-6 py-3">
        <button
          onClick={goToPrevStep}
          disabled={step === 0}
          className="flex items-center gap-1 rounded-lg bg-bg-card px-4 py-2 text-sm text-text-secondary ring-1 ring-bg-overlay transition-colors hover:bg-bg-hover disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          上一步
        </button>

        {step < STEPS.length - 1 ? (
          <button
            onClick={goToNextStep}
            disabled={!canNext()}
            className="flex items-center gap-1 rounded-lg bg-brand-500 px-4 py-2 text-sm text-white shadow-sm transition-colors hover:bg-brand-600 disabled:opacity-40"
          >
            下一步
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={copyPrompt}
              className="flex items-center gap-1 rounded-lg bg-success-500 px-4 py-2 text-sm text-white shadow-sm transition-colors hover:bg-success-600"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "已复制" : "复制提示词"}
            </button>
            <button
              onClick={sendToAIDesign}
              className="flex items-center gap-1 rounded-lg bg-brand-500 px-4 py-2 text-sm text-white shadow-sm transition-colors hover:bg-brand-600"
            >
              <Sparkles className="h-4 w-4" />
              发送至AI设计
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ========== Step 1: Platform ========== */
function StepPlatform({ config, onChange, onNext }: { config: DesignConfig; onChange: (v: string) => void; onNext: () => void }) {
  const handleSelect = (key: string) => {
    const isSelected = config.platform === key;
    onChange(key);
    if (isSelected) {
      onNext();
    }
  };

  return (
    <div>
      <h3 className="mb-1 text-base font-semibold text-text-primary">选择目标平台</h3>
      <p className="mb-5 text-sm text-text-tertiary">你的设计将在什么设备上运行？</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {PLATFORM_OPTIONS.map((p) => (
          <button
            key={p.key}
            onClick={() => handleSelect(p.key)}
            className={`flex flex-col items-center gap-3 rounded-xl border-2 p-6 text-center transition-all ${
              config.platform === p.key
                ? "border-brand-500 bg-brand-500/5"
                : "border-bg-overlay bg-bg-card hover:border-brand-500/30 hover:bg-bg-hover"
            }`}
          >
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
              config.platform === p.key ? "bg-brand-500/15 text-brand-400" : "bg-bg-deepest text-text-tertiary"
            }`}>
              {PLATFORM_ICONS[p.key]}
            </div>
            <div>
              <div className="text-sm font-medium text-text-primary">{p.label}</div>
              <div className="mt-1 text-xs text-text-tertiary">{p.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ========== Step 2: Content Type ========== */
function StepContent({ config, onChange, onNext }: { config: DesignConfig; onChange: (v: string) => void; onNext: () => void }) {
  const handleSelect = (key: string) => {
    const isSelected = config.contentType === key;
    onChange(key);
    if (isSelected) {
      onNext();
    }
  };

  const categories = [
    { name: "页面类型", keys: ["page", "login", "register", "reset-password", "profile", "settings", "messages", "notifications", "search-page", "404", "500", "empty"] },
    { name: "表单", keys: ["form", "single-form", "multi-form", "step-form", "chat-form", "conditional-form", "upload-form"] },
    { name: "列表", keys: ["list", "card-list", "media-list", "compact-list", "tree-list", "timeline-list", "waterfall"] },
    { name: "数据展示", keys: ["table", "tree-table", "virtual-table", "stat-card", "trend-chart", "ranking", "data-panel", "calendar"] },
    { name: "导航", keys: ["top-nav", "side-nav", "breadcrumb", "tabs", "steps", "pagination", "dropdown-menu"] },
    { name: "反馈", keys: ["modal", "alert-modal", "drawer", "bottom-sheet", "toast", "loading", "skeleton", "empty-state", "result-page"] },
    { name: "操作", keys: ["button-group", "toolbar", "batch-action", "quick-action", "context-menu"] },
    { name: "其他", keys: ["component", "layout", "dashboard", "landing", "blog"] },
  ];

  return (
    <div>
      <h3 className="mb-1 text-base font-semibold text-text-primary">选择设计内容</h3>
      <p className="mb-5 text-sm text-text-tertiary">你要设计什么类型的界面？（点击已选项可直接进入下一步）</p>
      <div className="space-y-5">
        {categories.map((cat) => {
          const items = CONTENT_TYPE_OPTIONS.filter((c) => cat.keys.includes(c.key));
          if (items.length === 0) return null;
          return (
            <div key={cat.name}>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-text-tertiary">{cat.name}</h4>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {items.map((c) => (
                  <button
                    key={c.key}
                    onClick={() => handleSelect(c.key)}
                    className={`flex items-start gap-3 rounded-xl border-2 p-3 text-left transition-all ${
                      config.contentType === c.key
                        ? "border-brand-500 bg-brand-500/5"
                        : "border-bg-overlay bg-bg-card hover:border-brand-500/30 hover:bg-bg-hover"
                    }`}
                  >
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      config.contentType === c.key ? "bg-brand-500/15 text-brand-400" : "bg-bg-deepest text-text-tertiary"
                    }`}>
                      {CONTENT_ICON_MAP[c.key] || <Grid3X3 className="h-5 w-5" />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-text-primary">{c.label}</div>
                      <div className="mt-0.5 text-[11px] leading-relaxed text-text-tertiary">{c.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ========== Step 3: Style ========== */
function StepStyle({ config, onChange, onNext }: { config: DesignConfig; onChange: (v: string) => void; onNext: () => void }) {
  const [activeCategory, setActiveCategory] = useState("全部");

  const categories = useMemo(() => {
    const cats = new Set(UI_STYLES.map(s => s.category));
    return ["全部", ...Array.from(cats)];
  }, []);

  const filteredStyles = useMemo(() => {
    if (activeCategory === "全部") return UI_STYLES;
    return UI_STYLES.filter(s => s.category === activeCategory);
  }, [activeCategory]);

  const handleSelect = (id: string) => {
    const isSelected = config.style === id;
    onChange(id);
    if (isSelected) {
      onNext();
    }
  };

  return (
    <div>
      <h3 className="mb-1 text-base font-semibold text-text-primary">选择视觉风格</h3>
      <p className="mb-5 text-sm text-text-tertiary">选择一种设计语言作为整体基调（点击已选项可直接进入下一步）</p>

      {/* Category tabs */}
      <div className="mb-4 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
              activeCategory === cat
                ? "bg-brand-500/15 text-brand-400 ring-1 ring-brand-500/30"
                : "bg-bg-card text-text-tertiary hover:text-text-secondary ring-1 ring-bg-overlay"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filteredStyles.map((s) => (
          <button
            key={s.id}
            onClick={() => handleSelect(s.id)}
            className={`flex flex-col rounded-xl border-2 text-left transition-all ${
              config.style === s.id
                ? "border-brand-500 bg-brand-500/5"
                : "border-bg-overlay bg-bg-card hover:border-brand-500/30 hover:bg-bg-hover"
            }`}
          >
            {/* Color preview */}
            <div className="relative h-20 overflow-hidden rounded-t-xl">
              <div
                className="absolute inset-0"
                style={{ background: s.previewBg }}
              />
              <div
                className="absolute bottom-2 left-2 right-2 h-6 rounded"
                style={{ background: s.previewAccent || s.previewText, borderRadius: s.id === "brutalism" ? 0 : 6 }}
              />
              {config.style === s.id && (
                <div className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white">
                  ✓
                </div>
              )}
            </div>
            <div className="p-3">
              <div className="text-sm font-medium text-text-primary">{s.name}</div>
              <div className="text-[10px] text-text-tertiary">{s.category}</div>
              <div className="mt-1 text-[11px] leading-relaxed text-text-secondary">{s.keywords}</div>
              <div className="mt-2 flex flex-wrap gap-1">
                {s.bestFor.split("、").slice(0, 3).map((f) => (
                  <span key={f} className="rounded bg-bg-deepest px-1.5 py-0.5 text-[10px] text-text-tertiary">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ========== Step 4: Params ========== */
function StepParams({
  config,
  onChange,
  onToggleComponent,
  onToggleEffect,
}: {
  config: DesignConfig;
  onChange: <K extends keyof DesignConfig>(key: K, value: DesignConfig[K]) => void;
  onToggleComponent: (key: string) => void;
  onToggleEffect: (key: string) => void;
}) {
  const contentCategory = getContentCategory(config.contentType);

  return (
    <div className="space-y-6">
      {/* Layout */}
      <section>
        <h4 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          <Layout className="h-4 w-4 text-brand-400" />
          布局方式
        </h4>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {LAYOUT_OPTIONS.map((l) => (
            <button
              key={l.key}
              onClick={() => onChange("layout", l.key)}
              className={`rounded-lg border-2 px-3 py-2 text-left text-xs transition-all ${
                config.layout === l.key
                  ? "border-brand-500 bg-brand-500/5 text-brand-400"
                  : "border-bg-overlay bg-bg-card text-text-secondary hover:border-brand-500/30"
              }`}
            >
              <div className="font-medium">{l.label}</div>
              <div className="mt-0.5 text-[10px] text-text-tertiary">{l.desc}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Corner */}
      <section>
        <h4 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          <Radius className="h-4 w-4 text-brand-400" />
          圆角设置
        </h4>
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            {(["round", "square"] as const).map((t) => (
              <button
                key={t}
                onClick={() => onChange("cornerType", t)}
                className={`rounded-lg border-2 px-4 py-2 text-xs font-medium transition-all ${
                  config.cornerType === t
                    ? "border-brand-500 bg-brand-500/5 text-brand-400"
                    : "border-bg-overlay bg-bg-card text-text-secondary hover:border-brand-500/30"
                }`}
              >
                {t === "round" ? "圆角" : "直角"}
              </button>
            ))}
          </div>
          {config.cornerType === "round" && (
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={2}
                max={32}
                value={config.cornerRadius}
                onChange={(e) => onChange("cornerRadius", Number(e.target.value))}
                className="w-32 accent-brand-500"
              />
              <span className="w-10 rounded bg-bg-card px-2 py-0.5 text-center text-xs text-text-secondary ring-1 ring-bg-overlay">
                {config.cornerRadius}px
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Dynamic Params by Content Type */}
      {contentCategory === "form" && (
        <section>
          <h4 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-text-primary">
            <FileText className="h-4 w-4 text-brand-400" />
            表单参数
          </h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { key: "label-top", label: "顶对齐标签" },
              { key: "label-left", label: "左对齐标签" },
              { key: "label-right", label: "右对齐标签" },
              { key: "label-inline", label: "内嵌标签" },
            ].map((o) => (
              <button
                key={o.key}
                onClick={() => onChange("formLabelPosition" as any, o.key)}
                className={`rounded-lg border-2 px-3 py-2 text-xs transition-all ${
                  (config as any).formLabelPosition === o.key
                    ? "border-brand-500 bg-brand-500/5 text-brand-400"
                    : "border-bg-overlay bg-bg-card text-text-secondary hover:border-brand-500/30"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </section>
      )}

      {contentCategory === "list" && (
        <section>
          <h4 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-text-primary">
            <List className="h-4 w-4 text-brand-400" />
            列表参数
          </h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { key: "card-ratio-4-3", label: "4:3 卡片" },
              { key: "card-ratio-16-9", label: "16:9 卡片" },
              { key: "image-left", label: "图左文右" },
              { key: "image-top", label: "图上文下" },
            ].map((o) => (
              <button
                key={o.key}
                onClick={() => onChange("listCardRatio" as any, o.key)}
                className={`rounded-lg border-2 px-3 py-2 text-xs transition-all ${
                  (config as any).listCardRatio === o.key
                    ? "border-brand-500 bg-brand-500/5 text-brand-400"
                    : "border-bg-overlay bg-bg-card text-text-secondary hover:border-brand-500/30"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </section>
      )}

      {contentCategory === "table" && (
        <section>
          <h4 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-text-primary">
            <Table className="h-4 w-4 text-brand-400" />
            表格参数
          </h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { key: "fixed-header", label: "固定表头" },
              { key: "zebra", label: "斑马纹" },
              { key: "bordered", label: "边框表格" },
              { key: "action-right", label: "操作列居右" },
            ].map((o) => (
              <button
                key={o.key}
                onClick={() => {
                  const current = ((config as any).tableFeatures || []) as string[];
                  const exists = current.includes(o.key);
                  onChange("tableFeatures" as any, exists ? current.filter((k: string) => k !== o.key) : [...current, o.key]);
                }}
                className={`rounded-lg border-2 px-3 py-2 text-xs transition-all ${
                  ((config as any).tableFeatures || []).includes(o.key)
                    ? "border-brand-500 bg-brand-500/5 text-brand-400"
                    : "border-bg-overlay bg-bg-card text-text-secondary hover:border-brand-500/30"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </section>
      )}

      {contentCategory === "modal" && (
        <section>
          <h4 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-text-primary">
            <MousePointerClick className="h-4 w-4 text-brand-400" />
            弹窗参数
          </h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { key: "size-sm", label: "小尺寸" },
              { key: "size-md", label: "中等尺寸" },
              { key: "size-lg", label: "大尺寸" },
              { key: "size-full", label: "全屏" },
            ].map((o) => (
              <button
                key={o.key}
                onClick={() => onChange("modalSize" as any, o.key)}
                className={`rounded-lg border-2 px-3 py-2 text-xs transition-all ${
                  (config as any).modalSize === o.key
                    ? "border-brand-500 bg-brand-500/5 text-brand-400"
                    : "border-bg-overlay bg-bg-card text-text-secondary hover:border-brand-500/30"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </section>
      )}

      {contentCategory === "nav" && (
        <section>
          <h4 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-text-primary">
            <Navigation className="h-4 w-4 text-brand-400" />
            导航参数
          </h4>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { key: "nav-horizontal", label: "水平导航" },
              { key: "nav-vertical", label: "垂直导航" },
              { key: "nav-mixed", label: "混合导航" },
              { key: "nav-collapsible", label: "可折叠" },
            ].map((o) => (
              <button
                key={o.key}
                onClick={() => onChange("navMode" as any, o.key)}
                className={`rounded-lg border-2 px-3 py-2 text-xs transition-all ${
                  (config as any).navMode === o.key
                    ? "border-brand-500 bg-brand-500/5 text-brand-400"
                    : "border-bg-overlay bg-bg-card text-text-secondary hover:border-brand-500/30"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Components */}
      <section>
        <h4 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          <Package className="h-4 w-4 text-brand-400" />
          内容组成
          <span className="text-[11px] font-normal text-text-tertiary">（多选）</span>
        </h4>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {COMPONENT_OPTIONS.map((c) => (
            <button
              key={c.key}
              onClick={() => onToggleComponent(c.key)}
              className={`rounded-lg border-2 px-3 py-2 text-left text-xs transition-all ${
                config.components.includes(c.key)
                  ? "border-brand-500 bg-brand-500/5 text-brand-400"
                  : "border-bg-overlay bg-bg-card text-text-secondary hover:border-brand-500/30"
              }`}
            >
              <div className="font-medium">{c.label}</div>
              <div className="mt-0.5 text-[10px] text-text-tertiary">{c.desc}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Effects */}
      <section>
        <h4 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          <Sparkles className="h-4 w-4 text-brand-400" />
          动效与交互
          <span className="text-[11px] font-normal text-text-tertiary">（多选）</span>
        </h4>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {EFFECT_OPTIONS.map((e) => (
            <button
              key={e.key}
              onClick={() => onToggleEffect(e.key)}
              className={`rounded-lg border-2 px-3 py-2 text-left text-xs transition-all ${
                config.effects.includes(e.key)
                  ? "border-brand-500 bg-brand-500/5 text-brand-400"
                  : "border-bg-overlay bg-bg-card text-text-secondary hover:border-brand-500/30"
              }`}
            >
              <div className="font-medium">{e.label}</div>
              <div className="mt-0.5 text-[10px] text-text-tertiary">{e.desc}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Color Palette */}
      <section>
        <h4 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          <Lightbulb className="h-4 w-4 text-brand-400" />
          配色方案
        </h4>
        <div className="flex flex-wrap gap-2">
          {COLOR_PALETTES.map((c) => (
            <button
              key={c.id}
              onClick={() => onChange("palette", c.id)}
              className={`flex items-center gap-2 rounded-lg border-2 px-3 py-2 text-xs transition-all ${
                config.palette === c.id
                  ? "border-brand-500 bg-brand-500/5"
                  : "border-bg-overlay bg-bg-card hover:border-brand-500/30"
              }`}
            >
              <span className="h-4 w-4 rounded-full ring-1 ring-bg-overlay" style={{ background: c.primary }} />
              <span className={config.palette === c.id ? "text-brand-400" : "text-text-secondary"}>
                {c.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Font */}
      <section>
        <h4 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          <Type className="h-4 w-4 text-brand-400" />
          字体组合
        </h4>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {FONT_PAIRINGS.map((f) => (
            <button
              key={f.id}
              onClick={() => onChange("font", f.id)}
              className={`rounded-lg border-2 px-3 py-2 text-left text-xs transition-all ${
                config.font === f.id
                  ? "border-brand-500 bg-brand-500/5 text-brand-400"
                  : "border-bg-overlay bg-bg-card text-text-secondary hover:border-brand-500/30"
              }`}
            >
              <div className="font-medium">{f.name}</div>
              <div className="mt-0.5 text-[10px] text-text-tertiary">{f.mood}</div>
              <div className="mt-1 text-[10px] text-text-tertiary">{f.headingFont} + {f.bodyFont}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Spacing */}
      <section>
        <h4 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          <Grid3X3 className="h-4 w-4 text-brand-400" />
          间距风格
        </h4>
        <div className="flex gap-2">
          {SPACING_OPTIONS.map((s) => (
            <button
              key={s.key}
              onClick={() => onChange("spacing", s.key)}
              className={`rounded-lg border-2 px-4 py-2 text-xs transition-all ${
                config.spacing === s.key
                  ? "border-brand-500 bg-brand-500/5 text-brand-400"
                  : "border-bg-overlay bg-bg-card text-text-secondary hover:border-brand-500/30"
              }`}
            >
              <div className="font-medium">{s.label}</div>
              <div className="mt-0.5 text-[10px] text-text-tertiary">{s.desc}</div>
            </button>
          ))}
        </div>
      </section>

    </div>
  );
}

function getContentCategory(contentType: string): string {
  const formKeys = ["form", "single-form", "multi-form", "step-form", "chat-form", "conditional-form", "upload-form"];
  const listKeys = ["list", "card-list", "media-list", "compact-list", "tree-list", "timeline-list", "waterfall"];
  const tableKeys = ["table", "tree-table", "virtual-table"];
  const modalKeys = ["modal", "alert-modal", "drawer", "bottom-sheet"];
  const navKeys = ["top-nav", "side-nav", "breadcrumb", "tabs", "steps", "pagination", "dropdown-menu"];
  if (formKeys.includes(contentType)) return "form";
  if (listKeys.includes(contentType)) return "list";
  if (tableKeys.includes(contentType)) return "table";
  if (modalKeys.includes(contentType)) return "modal";
  if (navKeys.includes(contentType)) return "nav";
  return "other";
}

/* ========== Step 5: Preview & Prompt ========== */
function StepPreview({
  config,
  prompt: _prompt,
  editablePrompt,
  promptEdited,
  onPromptChange,
  onResetPrompt,
  promptMode,
  onModeChange,
  copied,
  onCopy,
}: {
  config: DesignConfig;
  prompt: string;
  editablePrompt: string;
  promptEdited: boolean;
  onPromptChange: (v: string) => void;
  onResetPrompt: () => void;
  promptMode: "full" | "short";
  onModeChange: (m: "full" | "short") => void;
  copied: boolean;
  onCopy: () => void;
}) {
  const style = UI_STYLES.find((s) => s.id === config.style);

  return (
    <div className="grid h-full grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Config Summary + Real Preview */}
      <div className="space-y-4">
        <h3 className="text-base font-semibold text-text-primary">配置摘要</h3>
        <div className="rounded-xl bg-bg-card p-4 ring-1 ring-bg-overlay">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <SummaryItem label="平台" value={PLATFORM_OPTIONS.find((p) => p.key === config.platform)?.label || ""} />
            <SummaryItem label="内容" value={CONTENT_TYPE_OPTIONS.find((c) => c.key === config.contentType)?.label || ""} />
            <SummaryItem label="风格" value={style?.name || ""} />
            <SummaryItem label="布局" value={LAYOUT_OPTIONS.find((l) => l.key === config.layout)?.label || ""} />
            <SummaryItem label="圆角" value={config.cornerType === "square" ? "直角" : `${config.cornerRadius}px`} />
            <SummaryItem label="配色" value={COLOR_PALETTES.find((c) => c.id === config.palette)?.name || ""} />
            <SummaryItem label="字体" value={FONT_PAIRINGS.find((f) => f.id === config.font)?.name || ""} />
            <SummaryItem label="间距" value={SPACING_OPTIONS.find((s) => s.key === config.spacing)?.label || ""} />
          </div>
          <div className="mt-3 border-t border-bg-overlay pt-3">
            <div className="text-[11px] text-text-tertiary">内容组成</div>
            <div className="mt-1 flex flex-wrap gap-1">
              {config.components.map((k) => (
                <span key={k} className="rounded bg-brand-500/10 px-1.5 py-0.5 text-[11px] text-brand-400">
                  {COMPONENT_OPTIONS.find((c) => c.key === k)?.label || k}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-2">
            <div className="text-[11px] text-text-tertiary">动效</div>
            <div className="mt-1 flex flex-wrap gap-1">
              {config.effects.map((k) => (
                <span key={k} className="rounded bg-bg-deepest px-1.5 py-0.5 text-[11px] text-text-tertiary">
                  {EFFECT_OPTIONS.find((e) => e.key === k)?.label || k}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Real Preview */}
        <div className="rounded-xl bg-bg-card p-4 ring-1 ring-bg-overlay">
          <h4 className="mb-3 text-sm font-medium text-text-primary">真实预览</h4>
          <RealPreview config={config} style={style} />
        </div>
      </div>

      {/* Prompt Output - Editable */}
      <div className="flex flex-col">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold text-text-primary">生成提示词</h3>
          <div className="flex items-center gap-2">
            <div className="flex rounded-lg bg-bg-card p-0.5 ring-1 ring-bg-overlay">
              <button
                onClick={() => onModeChange("full")}
                className={`rounded px-2.5 py-1 text-xs transition-colors ${
                  promptMode === "full" ? "bg-brand-500/15 text-brand-400" : "text-text-tertiary"
                }`}
              >
                详细版
              </button>
              <button
                onClick={() => onModeChange("short")}
                className={`rounded px-2.5 py-1 text-xs transition-colors ${
                  promptMode === "short" ? "bg-brand-500/15 text-brand-400" : "text-text-tertiary"
                }`}
              >
                精简版
              </button>
            </div>
            {promptEdited && (
              <button
                onClick={onResetPrompt}
                className="flex items-center gap-1 rounded-md bg-bg-card px-2 py-1 text-[11px] text-text-tertiary ring-1 ring-bg-overlay transition-colors hover:text-brand-400"
              >
                <RotateCcw className="h-3 w-3" />
                重置
              </button>
            )}
          </div>
        </div>
        <div className="relative flex-1">
          <textarea
            value={editablePrompt}
            onChange={(e) => onPromptChange(e.target.value)}
            className="h-full min-h-[300px] w-full resize-none overflow-auto rounded-xl bg-bg-deepest p-4 text-[12px] leading-relaxed text-text-secondary ring-1 ring-bg-overlay outline-none focus:ring-brand-500/30"
            spellCheck={false}
          />
          <button
            onClick={onCopy}
            className="absolute right-3 top-3 flex items-center gap-1 rounded-md bg-bg-card px-2.5 py-1 text-xs text-text-tertiary shadow-sm ring-1 ring-bg-overlay transition-colors hover:text-text-primary"
          >
            {copied ? <Check className="h-3 w-3 text-success-500" /> : <Copy className="h-3 w-3" />}
            {copied ? "已复制" : "复制"}
          </button>
        </div>
        <p className="mt-2 text-[11px] text-text-tertiary">
          将提示词粘贴至 Claude、ChatGPT、Cursor 等 AI 工具，即可生成对应的设计代码。
          {promptEdited && "（提示词已手动编辑）"}
        </p>
      </div>
    </div>
  );
}

/* ========== Utility Components ========== */

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] text-text-tertiary">{label}</div>
      <div className="text-sm font-medium text-text-primary">{value}</div>
    </div>
  );
}
 