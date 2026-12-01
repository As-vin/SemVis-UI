import { useState, useEffect, useRef } from "react";
import { X, Type, Bot, Palette, Check, KeyRound, Server, Cpu, Globe, Lock, RotateCcw, Laptop, Plus, Trash2, Pencil, Zap, Cloud, Database, Sparkles, Moon, Settings, Brain, Network, Flame, Keyboard, Search, PanelRight, SlidersHorizontal } from "lucide-react";
import { useThemeStyle, CATEGORY_LABELS } from "../hooks/useThemeStyle";
import { clearAllTasks, loadTasks, saveTasks } from "../services/ai-task";
import { getRunningTaskIds } from "../services/ai-task-executor";
import { useDialog } from "../components/DialogProvider";
import {
  AIConfig,
  AIConfigStatus,
  loadAIConfigs,
  saveAIConfigs,
  loadAIStatuses,
  saveAIStatuses,
  generateConfigId,
  testConnection,
  PROVIDER_TEMPLATES,
  getProviderTemplate,
} from "../services/ai-config";

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
}

type TabKey = "appearance" | "ai" | "font" | "app" | "shortcuts" | "preferences";

const PROVIDER_ICON_MAP: Record<string, React.ReactNode> = {
  openai: <Globe className="h-4 w-4" />,
  azure: <Cloud className="h-4 w-4" />,
  claude: <Cpu className="h-4 w-4" />,
  gemini: <Sparkles className="h-4 w-4" />,
  deepseek: <Flame className="h-4 w-4" />,
  moonshot: <Moon className="h-4 w-4" />,
  zhipu: <Brain className="h-4 w-4" />,
  dashscope: <Cloud className="h-4 w-4" />,
  qianfan: <Database className="h-4 w-4" />,
  siliconflow: <Server className="h-4 w-4" />,
  openrouter: <Network className="h-4 w-4" />,
  xai: <Flame className="h-4 w-4" />,
  doubao: <Sparkles className="h-4 w-4" />,
  minimax: <Bot className="h-4 w-4" />,
  spark: <Zap className="h-4 w-4" />,
  stepfun: <Zap className="h-4 w-4" />,
  baichuan: <Database className="h-4 w-4" />,
  groq: <Zap className="h-4 w-4" />,
  ollama: <Laptop className="h-4 w-4" />,
  custom: <Settings className="h-4 w-4" />,
};

const FONT_FAMILIES = [
  { key: "alipuhui", label: "阿里巴巴普惠体", value: "'Alibaba PuHuiTi', sans-serif" },
  { key: "cascadia", label: "Cascadia Code", value: "'Cascadia Code', monospace" },
  { key: "dysj", label: "得意黑", value: "'得意黑', 'Smiley Sans', 'PingFang SC', sans-serif" },
  { key: "inter", label: "Inter", value: "'Inter', system-ui, sans-serif" },
  { key: "jbdx", label: "经典等线", value: "'经典等线', 'PingFang SC', sans-serif" },
  { key: "jf-open", label: "JFOpen粉圆", value: "'JFOpen粉圆', 'Nunito', 'PingFang SC', sans-serif" },
  { key: "jetbrains", label: "JetBrains Mono", value: "'JetBrains Mono', monospace" },
  { key: "jysy", label: "惊艳手写体", value: "'惊艳手写体', 'Ma Shan Zheng', cursive" },
  { key: "lxgwwenkai", label: "霞鹜文楷", value: "'LXGW WenKai', serif" },
  { key: "noto-sans", label: "思源黑体", value: "'Noto Sans SC', sans-serif" },
  { key: "noto-serif", label: "思源宋体", value: "'Noto Serif SC', 'Songti SC', serif" },
  { key: "qxs", label: "秋石楷书", value: "'秋石楷书', 'LXGW WenKai', serif" },
  { key: "rx-bb", label: "锐字真言体", value: "'锐字真言体', 'Noto Sans SC', sans-serif" },
  { key: "sxst", label: "尚贤书体", value: "'尚贤书体', 'ZCOOL XiaoWei', serif" },
  { key: "system", label: "系统默认", value: "system-ui, -apple-system, sans-serif" },
  { key: "xzzyt", label: "小篆字体", value: "'小篆字体', 'Noto Serif SC', serif" },
  { key: "ysbth", label: "优设标题黑", value: "'优设标题黑', sans-serif" },
  { key: "ys-han", label: "演示汉仪楷体", value: "'演示汉仪楷体', 'KaiTi', serif" },
  { key: "zkgdh", label: "站酷高端黑", value: "'站酷高端黑', sans-serif" },
  { key: "zkwy", label: "站酷文艺体", value: "'站酷文艺体', 'ZCOOL QingKe HuangYou', sans-serif" },
] as const;

const TEXT_EFFECTS = [
  { key: "normal", label: "常规", weight: 400, style: "normal", stroke: "none" },
  { key: "bold", label: "加粗", weight: 700, style: "normal", stroke: "none" },
  { key: "light", label: "细体", weight: 300, style: "normal", stroke: "none" },
  { key: "italic", label: "斜体", weight: 400, style: "italic", stroke: "none" },
  { key: "bold-italic", label: "加粗斜体", weight: 700, style: "italic", stroke: "none" },
] as const;

export default function SettingsPanel({ open, onClose }: SettingsPanelProps) {
  const { confirm, alert } = useDialog();
  const [tab, setTab] = useState<TabKey>("appearance");
  const { personality, applyPersonality, personalityOptions } = useThemeStyle();

  // Font settings
  const [fontSize, setFontSize] = useState(15);
  const [fontFamily, setFontFamily] = useState("system");
  const [textEffect, setTextEffect] = useState("normal");
  const [fontDropdownOpen, setFontDropdownOpen] = useState(false);
  const fontDropdownRef = useRef<HTMLDivElement>(null);

  // Auto resize font with window
  const [autoResizeFont, setAutoResizeFont] = useState(false);
  const [normalFontSize, setNormalFontSize] = useState(16);
  const [maximizedFontSize, setMaximizedFontSize] = useState(20);

  // App settings
  const [closeBehavior, setCloseBehavior] = useState<"minimize" | "close">("minimize");

  // Preferences
  const [showClearCompleted, setShowClearCompleted] = useState(false);

  // Cache info
  const [taskCount, setTaskCount] = useState(0);
  const [zombieCount, setZombieCount] = useState(0);

  // Dropdowns
  const [sizeDropdownOpen, setSizeDropdownOpen] = useState(false);
  const sizeDropdownRef = useRef<HTMLDivElement>(null);
  const [normalDropdownOpen, setNormalDropdownOpen] = useState(false);
  const normalDropdownRef = useRef<HTMLDivElement>(null);
  const [maxDropdownOpen, setMaxDropdownOpen] = useState(false);
  const maxDropdownRef = useRef<HTMLDivElement>(null);
  const [effectDropdownOpen, setEffectDropdownOpen] = useState(false);
  const effectDropdownRef = useRef<HTMLDivElement>(null);
  const [providerDropdownOpen, setProviderDropdownOpen] = useState(false);
  const providerDropdownRef = useRef<HTMLDivElement>(null);
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);
  const modelDropdownRef = useRef<HTMLDivElement>(null);

  // AI settings
  const [aiConfigs, setAiConfigs] = useState<AIConfig[]>([]);
  const [aiStatuses, setAiStatuses] = useState<Record<string, AIConfigStatus>>({});
  const [editingConfig, setEditingConfig] = useState<AIConfig | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [testingId, setTestingId] = useState<string | null>(null);

  // Close dropdowns on click outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (fontDropdownRef.current && !fontDropdownRef.current.contains(e.target as Node)) {
        setFontDropdownOpen(false);
      }
      if (sizeDropdownRef.current && !sizeDropdownRef.current.contains(e.target as Node)) {
        setSizeDropdownOpen(false);
      }
      if (normalDropdownRef.current && !normalDropdownRef.current.contains(e.target as Node)) {
        setNormalDropdownOpen(false);
      }
      if (maxDropdownRef.current && !maxDropdownRef.current.contains(e.target as Node)) {
        setMaxDropdownOpen(false);
      }
      if (effectDropdownRef.current && !effectDropdownRef.current.contains(e.target as Node)) {
        setEffectDropdownOpen(false);
      }
      if (providerDropdownRef.current && !providerDropdownRef.current.contains(e.target as Node)) {
        setProviderDropdownOpen(false);
      }
      if (modelDropdownRef.current && !modelDropdownRef.current.contains(e.target as Node)) {
        setModelDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("semvis_font_settings");
      if (saved) {
        const parsed = JSON.parse(saved);
        setFontSize(parsed.fontSize || 16);
        setFontFamily(parsed.fontFamily || "system");
        setTextEffect(parsed.textEffect || "normal");
        setAutoResizeFont(parsed.autoResizeFont || false);
        setNormalFontSize(parsed.normalFontSize || 16);
        setMaximizedFontSize(parsed.maximizedFontSize || 20);
      }
    } catch { /* ignore */ }
    try {
      const savedApp = localStorage.getItem("semvis_app_settings");
      if (savedApp) {
        const parsed = JSON.parse(savedApp);
        setCloseBehavior(parsed.closeBehavior || "minimize");
      }
    } catch { /* ignore */ }
    try {
      const savedPref = localStorage.getItem("semvis_preferences");
      if (savedPref) {
        const parsed = JSON.parse(savedPref);
        setShowClearCompleted(parsed.showClearCompleted ?? false);
      }
    } catch { /* ignore */ }
    setAiConfigs(loadAIConfigs());
    setAiStatuses(loadAIStatuses());
    // Load task count & zombie count
    try {
      const raw = localStorage.getItem("semvis_ai_tasks");
      if (raw) {
        const parsed = JSON.parse(raw);
        setTaskCount(Array.isArray(parsed) ? parsed.length : 0);
        const runningIds = getRunningTaskIds();
        const zombies = Array.isArray(parsed)
          ? parsed.filter((t: any) => t.status === "designing" && !runningIds.includes(t.id)).length
          : 0;
        setZombieCount(zombies);
      }
    } catch { /* ignore */ }
  }, []);

  const saveFontSettings = (size: number, family: string, effect: string, autoResize?: boolean, normalSize?: number, maxSize?: number) => {
    const payload: any = { fontSize: size, fontFamily: family, textEffect: effect, autoResizeFont: autoResize ?? autoResizeFont, normalFontSize: normalSize ?? normalFontSize, maximizedFontSize: maxSize ?? maximizedFontSize };
    localStorage.setItem("semvis_font_settings", JSON.stringify(payload));
    // Apply to document
    const familyValue = FONT_FAMILIES.find((f) => f.key === family)?.value || "";
    const effectCfg = TEXT_EFFECTS.find((e) => e.key === effect) || TEXT_EFFECTS[0];
    document.documentElement.style.setProperty("--app-font-size", `${size}px`);
    document.documentElement.style.setProperty("--app-font-family", familyValue);
    document.documentElement.style.setProperty("--app-font-weight", String(effectCfg.weight));
    document.documentElement.style.setProperty("--app-font-style", effectCfg.style);
    if (effectCfg.stroke !== "none") {
      document.documentElement.style.setProperty("--app-text-stroke", `${effectCfg.stroke} var(--color-text-primary)`);
      document.documentElement.style.setProperty("color", "transparent");
    } else {
      document.documentElement.style.removeProperty("--app-text-stroke");
      document.documentElement.style.removeProperty("color");
    }
  };

  const resetFontSize = () => {
    setFontSize(16);
    setAutoResizeFont(false);
    setNormalFontSize(16);
    setMaximizedFontSize(20);
    saveFontSettings(16, fontFamily, textEffect, false, 16, 20);
  };

  const resetFontFamily = () => {
    setFontFamily("system");
    saveFontSettings(fontSize, "system", textEffect);
  };

  const resetTextEffect = () => {
    setTextEffect("normal");
    saveFontSettings(fontSize, fontFamily, "normal");
  };

  const handleClearCache = async () => {
    const hasTasks = taskCount > 0;
    const msg = hasTasks
      ? `确定要清理 AI 设计任务缓存吗？当前共有 ${taskCount} 个任务，清理后将无法恢复。`
      : "确定要清理本地缓存数据吗？";
    if (!(await confirm({ title: "确认", message: msg, danger: true }))) return;

    clearAllTasks();
    localStorage.removeItem("semvis_task_input_history");
    localStorage.removeItem("semvis_last_design_specs");
    localStorage.removeItem("semvis_ai_draft");
    localStorage.removeItem("semvis_wizard_to_ai");
    setTaskCount(0);
    await alert("缓存已清理", "success");
  };

  const handleFixZombieTasks = async () => {
    if (zombieCount === 0) {
      await alert("没有检测到异常任务", "info");
      return;
    }
    const ok = await confirm({ title: "确认", message: `检测到 ${zombieCount} 个状态异常的任务（显示为"设计中"但实际已停止），是否将其重置为"待执行"状态？` });
    if (!ok) return;
    const tasks = loadTasks();
    const runningIds = getRunningTaskIds();
    const fixed = tasks.map((t) => {
      if (t.status === "designing" && !runningIds.includes(t.id)) {
        return { ...t, status: "pending" as const, error: "上次设计被中断，请重新执行", updatedAt: Date.now() };
      }
      return t;
    });
    saveTasks(fixed);
    setZombieCount(0);
    await alert(`已修复 ${zombieCount} 个异常任务`, "success");
  };

  const resetAllSettings = () => {
    // Reset theme
    applyPersonality("minimalism");
    // Reset font
    setFontSize(16);
    setFontFamily("system");
    setTextEffect("normal");
    setAutoResizeFont(false);
    setNormalFontSize(16);
    setMaximizedFontSize(20);
    saveFontSettings(16, "system", "normal", false, 16, 20);
    // Reset app
    syncCloseBehavior("minimize");
    // Reset AI
    saveAIConfigs([]);
    setAiConfigs([]);
    saveAIStatuses({});
    setAiStatuses({});
    setEditingConfig(null);
  };

  const saveAllConfigs = (configs: AIConfig[]) => {
    saveAIConfigs(configs);
    setAiConfigs(configs);
  };

  const setDefaultConfig = (id: string) => {
    const next = aiConfigs.map((c) => ({ ...c, isDefault: c.id === id }));
    saveAllConfigs(next);
  };

  const deleteConfig = (id: string) => {
    const next = aiConfigs.filter((c) => c.id !== id);
    saveAllConfigs(next);
    const statuses = { ...aiStatuses };
    delete statuses[id];
    saveAIStatuses(statuses);
    setAiStatuses(statuses);
  };

  const handleTestConnection = async (config: AIConfig) => {
    setTestingId(config.id);
    const status = await testConnection(config);
    const nextStatuses = { ...aiStatuses, [config.id]: status };
    saveAIStatuses(nextStatuses);
    setAiStatuses(nextStatuses);
    setTestingId(null);
  };

  const saveEditingConfig = () => {
    if (!editingConfig) return;
    const exists = aiConfigs.find((c) => c.id === editingConfig.id);
    const next = exists
      ? aiConfigs.map((c) => (c.id === editingConfig.id ? editingConfig : c))
      : [...aiConfigs, { ...editingConfig, id: generateConfigId() }];
    if (next.length === 1) next[0].isDefault = true;
    saveAllConfigs(next);
    setEditingConfig(null);
  };

  const syncCloseBehavior = async (behavior: "minimize" | "close") => {
    setCloseBehavior(behavior);
    localStorage.setItem("semvis_app_settings", JSON.stringify({ closeBehavior: behavior }));
    try {
      const { invoke } = await import("@tauri-apps/api/core");
      await invoke("set_close_behavior", { behavior });
    } catch { /* ignore */ }
  };

  // Listen for font size changes from window resize
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.fontSize) {
        setFontSize(detail.fontSize);
      }
    };
    window.addEventListener("semvis-font-changed", handler);
    return () => window.removeEventListener("semvis-font-changed", handler);
  }, []);

  // Sync close behavior on mount
  useEffect(() => {
    const sync = async () => {
      try {
        const { invoke } = await import("@tauri-apps/api/core");
        await invoke("set_close_behavior", { behavior: closeBehavior });
      } catch { /* ignore */ }
    };
    sync();
  }, []);

  const FONT_SIZE_OPTIONS = [12, 14, 16, 18, 20, 22, 24, 26, 28, 30];

  if (!open) return null;

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: "appearance", label: "外观", icon: <Palette className="h-4 w-4" /> },
    { key: "font", label: "字体", icon: <Type className="h-4 w-4" /> },
    { key: "app", label: "应用", icon: <Laptop className="h-4 w-4" /> },
    { key: "ai", label: "AI配置", icon: <Bot className="h-4 w-4" /> },
    { key: "shortcuts", label: "快捷键", icon: <Keyboard className="h-4 w-4" /> },
    { key: "preferences", label: "配置项", icon: <SlidersHorizontal className="h-4 w-4" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative flex h-[520px] w-[640px] overflow-hidden rounded-2xl bg-bg-card shadow-2xl ring-1 ring-bg-overlay">
        {/* Sidebar */}
        <div className="flex w-44 flex-col border-r border-bg-overlay bg-bg-primary">
          <div className="flex h-12 items-center px-4">
            <span className="text-sm font-semibold text-text-primary">设置</span>
          </div>
          <nav className="flex flex-1 flex-col gap-1 p-2">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                  tab === t.key
                    ? "bg-brand-500/10 text-brand-400"
                    : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col">
          {/* Header */}
          <div className="flex h-12 items-center justify-between border-b border-bg-overlay px-4">
            <span className="text-sm font-medium text-text-primary">
              {tabs.find((t) => t.key === tab)?.label}
            </span>
            <button
              onClick={onClose}
              className="flex h-7 w-7 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-bg-hover hover:text-text-secondary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5">
            {tab === "appearance" && (
              <div className="space-y-6">
                {/* Personality Theme */}
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                      个性主题
                    </h3>
                    <button
                      onClick={() => applyPersonality("minimalism")}
                      className="flex items-center gap-1 text-[11px] text-text-tertiary transition-colors hover:text-brand-400"
                    >
                      <RotateCcw className="h-3 w-3" />
                      重置
                    </button>
                  </div>
                  <div className="space-y-4">
                    {(["light", "dark"] as const).map((cat) => {
                      const items = personalityOptions.filter((p) => p.category === cat);
                      if (items.length === 0) return null;
                      return (
                        <div key={cat}>
                          <div className="mb-2 text-[11px] font-medium text-text-tertiary">
                            {CATEGORY_LABELS[cat]}
                          </div>
                          <div className="grid grid-cols-2 gap-2.5">
                            {items.map((p) => (
                              <button
                                key={p.id}
                                onClick={() => applyPersonality(p.id)}
                                className={`flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all ${
                                  personality === p.id
                                    ? "border-brand-500/50 bg-brand-500/10"
                                    : "border-bg-overlay bg-bg-primary hover:border-bg-hover"
                                }`}
                              >
                                <div
                                  className="mt-0.5 h-8 w-8 shrink-0 rounded-lg border"
                                  style={{
                                    background: p.preview.bg,
                                    borderColor: p.preview.accent,
                                  }}
                                >
                                  <div
                                    className="mx-auto mt-1.5 h-4 w-5 rounded"
                                    style={{ background: p.preview.card }}
                                  />
                                </div>
                                <div className="flex flex-col items-start gap-0.5">
                                  <span
                                    className={`text-sm font-medium ${
                                      personality === p.id ? "text-brand-400" : "text-text-primary"
                                    }`}
                                  >
                                    {p.name}
                                  </span>
                                  <span className="text-[11px] leading-snug text-text-tertiary">
                                    {p.description}
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            )}

            {tab === "font" && (
              <div className="space-y-6">
                {/* Font Size */}
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                      字体大小
                    </h3>
                    <button
                      onClick={resetFontSize}
                      className="flex items-center gap-1 text-[11px] text-text-tertiary transition-colors hover:text-brand-400"
                    >
                      <RotateCcw className="h-3 w-3" />
                      重置
                    </button>
                  </div>
                  <div className="relative" ref={sizeDropdownRef}>
                    <button
                      onClick={() => setSizeDropdownOpen((v) => !v)}
                      className="flex w-full items-center justify-between rounded-xl border border-bg-overlay bg-bg-primary px-3 py-2.5 text-sm text-text-primary outline-none transition-colors hover:border-bg-hover focus:border-brand-500/50"
                    >
                      <span>{fontSize}px</span>
                      <svg className={`h-4 w-4 text-text-tertiary transition-transform ${sizeDropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    {sizeDropdownOpen && (
                      <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl bg-bg-primary/95 shadow-lg ring-1 ring-bg-overlay backdrop-blur-sm">
                        <div className="max-h-60 overflow-y-auto py-1">
                          {FONT_SIZE_OPTIONS.map((s) => (
                            <button
                              key={s}
                              onClick={() => {
                                setFontSize(s);
                                saveFontSettings(s, fontFamily, textEffect);
                                setSizeDropdownOpen(false);
                              }}
                              className={`flex w-full items-center px-3 py-2 text-left text-sm transition-colors ${
                                s === fontSize
                                  ? "bg-brand-500/10 text-brand-400"
                                  : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                              }`}
                            >
                              <span className="mr-2 inline-flex w-4 justify-center">
                                {s === fontSize && <Check className="h-3.5 w-3.5 text-brand-400" />}
                              </span>
                              <span>{s}px</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </section>

                {/* Auto Resize Font */}
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                      自适应窗口
                    </h3>
                  </div>
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={autoResizeFont}
                        onChange={async (e) => {
                          const checked = e.target.checked;
                          setAutoResizeFont(checked);
                          if (checked) {
                            let isMax = false;
                            try {
                              const { getCurrentWindow } = await import("@tauri-apps/api/window");
                              isMax = await getCurrentWindow().isMaximized();
                            } catch {
                              isMax = window.innerWidth >= screen.availWidth - 10 && window.innerHeight >= screen.availHeight - 10;
                            }
                            const target = isMax ? maximizedFontSize : normalFontSize;
                            setFontSize(target);
                            saveFontSettings(target, fontFamily, textEffect, true, normalFontSize, maximizedFontSize);
                          } else {
                            saveFontSettings(fontSize, fontFamily, textEffect, false, normalFontSize, maximizedFontSize);
                          }
                        }}
                        className="peer sr-only"
                      />
                      <div className="h-5 w-9 rounded-full bg-bg-overlay transition-colors peer-checked:bg-brand-500" />
                      <div className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-4" />
                    </div>
                    <span className="text-sm text-text-primary">字体大小跟随窗口变化</span>
                  </label>

                  {autoResizeFont && (
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {/* Normal */}
                      <div className="relative" ref={normalDropdownRef}>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                          原始
                        </label>
                        <button
                          onClick={() => setNormalDropdownOpen((v) => !v)}
                          className="flex w-full items-center justify-between rounded-xl border border-bg-overlay bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none transition-colors hover:border-bg-hover focus:border-brand-500/50"
                        >
                          <span>{normalFontSize}px</span>
                          <svg className={`h-4 w-4 text-text-tertiary transition-transform ${normalDropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                        </button>
                        {normalDropdownOpen && (
                          <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl bg-bg-primary/95 shadow-lg ring-1 ring-bg-overlay backdrop-blur-sm">
                            <div className="max-h-60 overflow-y-auto py-1">
                              {FONT_SIZE_OPTIONS.map((s) => (
                                <button
                                  key={s}
                                  onClick={() => {
                                    setNormalFontSize(s);
                                    let isMax = false;
                                    const check = async () => {
                                      try {
                                        const { getCurrentWindow } = await import("@tauri-apps/api/window");
                                        isMax = await getCurrentWindow().isMaximized();
                                      } catch {
                                        isMax = window.innerWidth >= screen.availWidth - 10 && window.innerHeight >= screen.availHeight - 10;
                                      }
                                      const target = isMax ? maximizedFontSize : s;
                                      setFontSize(target);
                                      saveFontSettings(target, fontFamily, textEffect, true, s, maximizedFontSize);
                                    };
                                    check();
                                    setNormalDropdownOpen(false);
                                  }}
                                  className={`flex w-full items-center px-3 py-2 text-left text-sm transition-colors ${
                                    s === normalFontSize
                                      ? "bg-brand-500/10 text-brand-400"
                                      : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                                  }`}
                                >
                                  <span className="mr-2 inline-flex w-4 justify-center">
                                    {s === normalFontSize && <Check className="h-3.5 w-3.5 text-brand-400" />}
                                  </span>
                                  <span>{s}px</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      {/* Maximized */}
                      <div className="relative" ref={maxDropdownRef}>
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                          最大化
                        </label>
                        <button
                          onClick={() => setMaxDropdownOpen((v) => !v)}
                          className="flex w-full items-center justify-between rounded-xl border border-bg-overlay bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none transition-colors hover:border-bg-hover focus:border-brand-500/50"
                        >
                          <span>{maximizedFontSize}px</span>
                          <svg className={`h-4 w-4 text-text-tertiary transition-transform ${maxDropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                        </button>
                        {maxDropdownOpen && (
                          <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl bg-bg-primary/95 shadow-lg ring-1 ring-bg-overlay backdrop-blur-sm">
                            <div className="max-h-60 overflow-y-auto py-1">
                              {FONT_SIZE_OPTIONS.map((s) => (
                                <button
                                  key={s}
                                  onClick={() => {
                                    setMaximizedFontSize(s);
                                    let isMax = false;
                                    const check = async () => {
                                      try {
                                        const { getCurrentWindow } = await import("@tauri-apps/api/window");
                                        isMax = await getCurrentWindow().isMaximized();
                                      } catch {
                                        isMax = window.innerWidth >= screen.availWidth - 10 && window.innerHeight >= screen.availHeight - 10;
                                      }
                                      const target = isMax ? s : normalFontSize;
                                      setFontSize(target);
                                      saveFontSettings(target, fontFamily, textEffect, true, normalFontSize, s);
                                    };
                                    check();
                                    setMaxDropdownOpen(false);
                                  }}
                                  className={`flex w-full items-center px-3 py-2 text-left text-sm transition-colors ${
                                    s === maximizedFontSize
                                      ? "bg-brand-500/10 text-brand-400"
                                      : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                                  }`}
                                >
                                  <span className="mr-2 inline-flex w-4 justify-center">
                                    {s === maximizedFontSize && <Check className="h-3.5 w-3.5 text-brand-400" />}
                                  </span>
                                  <span>{s}px</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </section>

                {/* Font Family */}
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                      字体族
                    </h3>
                    <button
                      onClick={resetFontFamily}
                      className="flex items-center gap-1 text-[11px] text-text-tertiary transition-colors hover:text-brand-400"
                    >
                      <RotateCcw className="h-3 w-3" />
                      重置
                    </button>
                  </div>
                  <div className="relative" ref={fontDropdownRef}>
                    <button
                      onClick={() => setFontDropdownOpen((v) => !v)}
                      className="flex w-full items-center justify-between rounded-xl border border-bg-overlay bg-bg-primary px-3 py-2.5 text-sm text-text-primary outline-none transition-colors hover:border-bg-hover focus:border-brand-500/50"
                      style={{ fontFamily: FONT_FAMILIES.find((f) => f.key === fontFamily)?.value }}
                    >
                      <span>{FONT_FAMILIES.find((f) => f.key === fontFamily)?.label}</span>
                      <svg className={`h-4 w-4 text-text-tertiary transition-transform ${fontDropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    {fontDropdownOpen && (
                      <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl bg-bg-primary/95 shadow-lg ring-1 ring-bg-overlay backdrop-blur-sm">
                        <div className="max-h-60 overflow-y-auto py-1">
                          {FONT_FAMILIES.map((f) => (
                            <button
                              key={f.key}
                              onClick={() => {
                                setFontFamily(f.key);
                                saveFontSettings(fontSize, f.key, textEffect);
                                setFontDropdownOpen(false);
                              }}
                              className={`flex w-full items-center px-3 py-2 text-left text-sm transition-colors ${
                                f.key === fontFamily
                                  ? "bg-brand-500/10 text-brand-400"
                                  : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                              }`}
                              style={{ fontFamily: f.value }}
                            >
                              <span className="mr-2 inline-flex w-4 justify-center">
                                {f.key === fontFamily && <Check className="h-3.5 w-3.5 text-brand-400" />}
                              </span>
                              <span>{f.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </section>

                {/* Text Effect */}
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                      文字效果
                    </h3>
                    <button
                      onClick={resetTextEffect}
                      className="flex items-center gap-1 text-[11px] text-text-tertiary transition-colors hover:text-brand-400"
                    >
                      <RotateCcw className="h-3 w-3" />
                      重置
                    </button>
                  </div>
                  <div className="relative" ref={effectDropdownRef}>
                    <button
                      onClick={() => setEffectDropdownOpen((v) => !v)}
                      className="flex w-full items-center justify-between rounded-xl border border-bg-overlay bg-bg-primary px-3 py-2.5 text-sm text-text-primary outline-none transition-colors hover:border-bg-hover focus:border-brand-500/50"
                    >
                      <span>{TEXT_EFFECTS.find((e) => e.key === textEffect)?.label}</span>
                      <svg className={`h-4 w-4 text-text-tertiary transition-transform ${effectDropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    {effectDropdownOpen && (
                      <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl bg-bg-primary/95 shadow-lg ring-1 ring-bg-overlay backdrop-blur-sm">
                        <div className="max-h-60 overflow-y-auto py-1">
                          {TEXT_EFFECTS.map((e) => (
                            <button
                              key={e.key}
                              onClick={() => {
                                setTextEffect(e.key);
                                saveFontSettings(fontSize, fontFamily, e.key);
                                setEffectDropdownOpen(false);
                              }}
                              className={`flex w-full items-center px-3 py-2 text-left text-sm transition-colors ${
                                e.key === textEffect
                                  ? "bg-brand-500/10 text-brand-400"
                                  : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                              }`}
                            >
                              <span className="mr-2 inline-flex w-4 justify-center">
                                {e.key === textEffect && <Check className="h-3.5 w-3.5 text-brand-400" />}
                              </span>
                              <span>{e.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </section>

                {/* Preview */}
                <section>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                    实时预览
                  </h3>
                  <div
                    className="rounded-xl border border-bg-overlay bg-bg-primary p-4 text-text-primary"
                    style={{
                      fontSize: `${fontSize}px`,
                      fontFamily: FONT_FAMILIES.find((f) => f.key === fontFamily)?.value,
                      fontWeight: TEXT_EFFECTS.find((e) => e.key === textEffect)?.weight,
                      fontStyle: TEXT_EFFECTS.find((e) => e.key === textEffect)?.style,
                    }}
                  >
                    <p className="font-medium">天地玄黄，宇宙洪荒</p>
                    <p className="mt-1 opacity-70">
                      The quick brown fox jumps over the lazy dog.
                    </p>
                    <p className="mt-1 opacity-60">
                      {'1234567890 +-*/= <> [] {{}} ()'}
                    </p>
                  </div>
                </section>
              </div>
            )}

            {tab === "app" && (
              <div className="space-y-6">
                {/* Close Behavior */}
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                      窗口行为
                    </h3>
                    <button
                      onClick={() => syncCloseBehavior("minimize")}
                      className="flex items-center gap-1 text-[11px] text-text-tertiary transition-colors hover:text-brand-400"
                    >
                      <RotateCcw className="h-3 w-3" />
                      重置
                    </button>
                  </div>
                  <div className="space-y-2">
                    <button
                      onClick={() => syncCloseBehavior("minimize")}
                      className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all ${
                        closeBehavior === "minimize"
                          ? "border-brand-500/50 bg-brand-500/10"
                          : "border-bg-overlay bg-bg-primary hover:border-bg-hover"
                      }`}
                    >
                      <div className={`flex h-5 w-5 items-center justify-center rounded-full border ${closeBehavior === "minimize" ? "border-brand-500" : "border-text-tertiary"}`}>
                        {closeBehavior === "minimize" && <div className="h-2.5 w-2.5 rounded-full bg-brand-500" />}
                      </div>
                      <div className="flex flex-col">
                        <span className={`text-sm font-medium ${closeBehavior === "minimize" ? "text-brand-400" : "text-text-primary"}`}>
                          最小化到系统托盘
                        </span>
                        <span className="text-[11px] text-text-tertiary">点击窗口关闭按钮时隐藏到托盘</span>
                      </div>
                    </button>
                    <button
                      onClick={() => syncCloseBehavior("close")}
                      className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all ${
                        closeBehavior === "close"
                          ? "border-brand-500/50 bg-brand-500/10"
                          : "border-bg-overlay bg-bg-primary hover:border-bg-hover"
                      }`}
                    >
                      <div className={`flex h-5 w-5 items-center justify-center rounded-full border ${closeBehavior === "close" ? "border-brand-500" : "border-text-tertiary"}`}>
                        {closeBehavior === "close" && <div className="h-2.5 w-2.5 rounded-full bg-brand-500" />}
                      </div>
                      <div className="flex flex-col">
                        <span className={`text-sm font-medium ${closeBehavior === "close" ? "text-brand-400" : "text-text-primary"}`}>
                          关闭应用
                        </span>
                        <span className="text-[11px] text-text-tertiary">点击窗口关闭按钮时直接退出程序</span>
                      </div>
                    </button>
                  </div>
                </section>

                {/* Data Cache */}
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                      数据缓存
                    </h3>
                  </div>
                  <div className="rounded-xl border border-bg-overlay bg-bg-primary p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-text-primary">AI 设计任务缓存</span>
                        <span className="text-[11px] text-text-tertiary">
                          {taskCount > 0 ? `当前共 ${taskCount} 个任务` : "暂无缓存任务"}
                        </span>
                      </div>
                      <button
                        onClick={handleClearCache}
                        className="flex items-center gap-1 rounded-lg border border-bg-overlay px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-danger-500/10 hover:text-danger-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        清理缓存
                      </button>
                    </div>
                  </div>
                </section>

                {/* Zombie Tasks */}
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                      异常任务修复
                    </h3>
                  </div>
                  <div className="rounded-xl border border-bg-overlay bg-bg-primary p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-text-primary">状态异常任务</span>
                        <span className="text-[11px] text-text-tertiary">
                          {zombieCount > 0
                            ? `检测到 ${zombieCount} 个卡在设计中的任务`
                            : "暂无异常任务"}
                        </span>
                      </div>
                      <button
                        onClick={handleFixZombieTasks}
                        disabled={zombieCount === 0}
                        className="flex items-center gap-1 rounded-lg border border-bg-overlay px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-brand-500/10 hover:text-brand-400 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-text-secondary"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        修复任务
                      </button>
                    </div>
                  </div>
                </section>

              </div>
            )}

            {tab === "shortcuts" && (
              <div className="space-y-5">
                {/* 专业术语搜索 */}
                <section>
                  <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                    <Search className="h-3.5 w-3.5" />
                    专业术语搜索
                  </h3>
                  <div className="overflow-hidden rounded-xl border border-bg-overlay">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-bg-overlay bg-bg-primary">
                          <th className="px-4 py-2 text-left text-[11px] font-medium text-text-tertiary">快捷键</th>
                          <th className="px-4 py-2 text-left text-[11px] font-medium text-text-tertiary">功能</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-bg-overlay">
                        <tr className="transition-colors hover:bg-bg-primary/60">
                          <td className="px-4 py-2.5">
                            <span className="inline-flex items-center rounded-md bg-bg-card px-1.5 py-0.5 text-xs font-mono text-text-secondary ring-1 ring-bg-overlay">↑ / ↓</span>
                          </td>
                          <td className="px-4 py-2.5 text-text-primary">搜索建议上下导航</td>
                        </tr>
                        <tr className="transition-colors hover:bg-bg-primary/60">
                          <td className="px-4 py-2.5">
                            <span className="inline-flex items-center rounded-md bg-bg-card px-1.5 py-0.5 text-xs font-mono text-text-secondary ring-1 ring-bg-overlay">Enter</span>
                          </td>
                          <td className="px-4 py-2.5 text-text-primary">选中建议项或执行搜索</td>
                        </tr>
                        <tr className="transition-colors hover:bg-bg-primary/60">
                          <td className="px-4 py-2.5">
                            <span className="inline-flex items-center rounded-md bg-bg-card px-1.5 py-0.5 text-xs font-mono text-text-secondary ring-1 ring-bg-overlay">Escape</span>
                          </td>
                          <td className="px-4 py-2.5 text-text-primary">关闭搜索建议下拉</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 术语详情抽屉 */}
                <section>
                  <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                    <PanelRight className="h-3.5 w-3.5" />
                    术语详情抽屉
                  </h3>
                  <div className="overflow-hidden rounded-xl border border-bg-overlay">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-bg-overlay bg-bg-primary">
                          <th className="px-4 py-2 text-left text-[11px] font-medium text-text-tertiary">快捷键</th>
                          <th className="px-4 py-2 text-left text-[11px] font-medium text-text-tertiary">功能</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-bg-overlay">
                        <tr className="transition-colors hover:bg-bg-primary/60">
                          <td className="px-4 py-2.5">
                            <span className="inline-flex items-center rounded-md bg-bg-card px-1.5 py-0.5 text-xs font-mono text-text-secondary ring-1 ring-bg-overlay">Escape</span>
                          </td>
                          <td className="px-4 py-2.5 text-text-primary">关闭详情抽屉</td>
                        </tr>
                        <tr className="transition-colors hover:bg-bg-primary/60">
                          <td className="px-4 py-2.5">
                            <span className="inline-flex items-center rounded-md bg-bg-card px-1.5 py-0.5 text-xs font-mono text-text-secondary ring-1 ring-bg-overlay">Enter</span>
                          </td>
                          <td className="px-4 py-2.5 text-text-primary">保存联想关键词编辑</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* 设计向导 */}
                <section>
                  <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                    <Palette className="h-3.5 w-3.5" />
                    设计向导
                  </h3>
                  <div className="overflow-hidden rounded-xl border border-bg-overlay">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-bg-overlay bg-bg-primary">
                          <th className="px-4 py-2 text-left text-[11px] font-medium text-text-tertiary">快捷键</th>
                          <th className="px-4 py-2 text-left text-[11px] font-medium text-text-tertiary">功能</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-bg-overlay">
                        <tr className="transition-colors hover:bg-bg-primary/60">
                          <td className="px-4 py-2.5">
                            <span className="inline-flex items-center rounded-md bg-bg-card px-1.5 py-0.5 text-xs font-mono text-text-secondary ring-1 ring-bg-overlay">Ctrl + Z / ⌘ + Z</span>
                          </td>
                          <td className="px-4 py-2.5 text-text-primary">返回上一步</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* AI 设计 */}
                <section>
                  <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                    <Sparkles className="h-3.5 w-3.5" />
                    AI 设计
                  </h3>
                  <div className="overflow-hidden rounded-xl border border-bg-overlay">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-bg-overlay bg-bg-primary">
                          <th className="px-4 py-2 text-left text-[11px] font-medium text-text-tertiary">快捷键</th>
                          <th className="px-4 py-2 text-left text-[11px] font-medium text-text-tertiary">功能</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-bg-overlay">
                        <tr className="transition-colors hover:bg-bg-primary/60">
                          <td className="px-4 py-2.5">
                            <span className="inline-flex items-center rounded-md bg-bg-card px-1.5 py-0.5 text-xs font-mono text-text-secondary ring-1 ring-bg-overlay">Escape</span>
                          </td>
                          <td className="px-4 py-2.5 text-text-primary">关闭版本历史抽屉 / 关闭迭代面板</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            )}

            {tab === "ai" && (
              <div className="space-y-5">
                {/* Config list */}
                {aiConfigs.length === 0 ? (
                  <div className="rounded-xl border border-bg-overlay bg-bg-primary p-6 text-center">
                    <Bot className="mx-auto mb-2 h-8 w-8 text-text-tertiary opacity-40" />
                    <p className="text-sm text-text-secondary">暂无 AI 配置</p>
                    <p className="mt-1 text-[11px] text-text-tertiary">点击下方按钮添加你的第一个 AI 配置</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {aiConfigs.map((cfg) => {
                      const status = aiStatuses[cfg.id];
                      const isTesting = testingId === cfg.id;
                      const tpl = getProviderTemplate(cfg.provider);
                      return (
                        <div
                          key={cfg.id}
                          className={`relative rounded-xl border px-4 py-3 transition-all ${
                            cfg.isDefault
                              ? "border-brand-500/30 bg-brand-500/5"
                              : "border-bg-overlay bg-bg-primary"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-text-primary">{cfg.name}</span>
                                {cfg.isDefault && (
                                  <span className="rounded-full bg-brand-500/10 px-1.5 py-0.5 text-[10px] text-brand-400">
                                    默认
                                  </span>
                                )}
                              </div>
                              <div className="mt-0.5 flex items-center gap-2 text-[11px] text-text-tertiary">
                                <span className="flex items-center gap-1">
                                  {PROVIDER_ICON_MAP[cfg.provider] || <Server className="h-3 w-3" />}
                                  {tpl?.label || cfg.provider}
                                </span>
                                <span>·</span>
                                <span className="truncate">{cfg.model}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              {status && (
                                <span
                                  title={status.result === "success" ? `已连接 (${status.latency}ms)` : status.error}
                                  className={`mr-1.5 inline-block h-2 w-2 rounded-full ${
                                    status.result === "success"
                                      ? "bg-success-500"
                                      : status.result === "fail"
                                      ? "bg-danger-500"
                                      : "bg-text-tertiary"
                                  }`}
                                />
                              )}
                              <button
                                onClick={() => handleTestConnection(cfg)}
                                disabled={isTesting}
                                title="测试连接"
                                className="flex h-7 w-7 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-bg-hover hover:text-text-secondary disabled:opacity-50"
                              >
                                <Zap className={`h-3.5 w-3.5 ${isTesting ? "animate-pulse" : ""}`} />
                              </button>
                              <button
                                onClick={() => setEditingConfig({ ...cfg })}
                                title="编辑"
                                className="flex h-7 w-7 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-bg-hover hover:text-text-secondary"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              {!cfg.isDefault && (
                                <button
                                  onClick={() => setDefaultConfig(cfg.id)}
                                  title="设为默认"
                                  className="flex h-7 w-7 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-bg-hover hover:text-brand-400"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                </button>
                              )}
                              <button
                                onClick={async () => {
                                  if (await confirm({ title: "确认", message: `确定删除配置「${cfg.name}」吗？`, danger: true })) deleteConfig(cfg.id);
                                }}
                                title="删除"
                                className="flex h-7 w-7 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-danger-500/10 hover:text-danger-400"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                          {status?.result === "fail" && (
                            <p className="mt-1.5 text-[11px] text-danger-400">{status.error}</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Add / Edit form */}
                {editingConfig ? (
                  <div className="rounded-xl border border-bg-overlay bg-bg-primary p-4">
                    <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                      {editingConfig.id ? "编辑配置" : "新增配置"}
                    </h3>
                    <div className="space-y-3">
                      {/* 配置名称 */}
                      <div>
                        <label className="mb-1 block text-[11px] font-medium text-text-tertiary">配置名称</label>
                        <input
                          type="text"
                          value={editingConfig.name}
                          onChange={(e) => setEditingConfig({ ...editingConfig, name: e.target.value })}
                          placeholder="如：公司 OpenAI"
                          className="w-full rounded-lg border border-bg-overlay bg-bg-deepest px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-brand-500/50"
                        />
                      </div>

                      {/* 厂商选择 */}
                      <div>
                        <label className="mb-1 block text-[11px] font-medium text-text-tertiary">AI 厂商</label>
                        <div className="relative" ref={providerDropdownRef}>
                          <button
                            onClick={() => setProviderDropdownOpen((v) => !v)}
                            className="flex w-full items-center justify-between rounded-lg border border-bg-overlay bg-bg-deepest px-3 py-2 text-sm text-text-primary outline-none transition-colors hover:border-bg-hover focus:border-brand-500/50"
                          >
                            <span>{PROVIDER_TEMPLATES.find((p) => p.key === editingConfig.provider)?.label}</span>
                            <svg className={`h-4 w-4 text-text-tertiary transition-transform ${providerDropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                          </button>
                          {providerDropdownOpen && (
                            <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl bg-bg-primary/95 shadow-lg ring-1 ring-bg-overlay backdrop-blur-sm">
                              <div className="max-h-60 overflow-y-auto py-1">
                                {PROVIDER_TEMPLATES.map((p) => (
                                  <button
                                    key={p.key}
                                    onClick={() => {
                                      const tpl = getProviderTemplate(p.key);
                                      setEditingConfig({
                                        ...editingConfig,
                                        provider: p.key,
                                        model: tpl?.models?.[0] || "",
                                        baseUrl: tpl?.defaultBaseUrl || "",
                                      });
                                      setProviderDropdownOpen(false);
                                    }}
                                    className={`flex w-full items-center px-3 py-2 text-left text-sm transition-colors ${
                                      p.key === editingConfig.provider
                                        ? "bg-brand-500/10 text-brand-400"
                                        : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                                    }`}
                                  >
                                    <span className="mr-2 inline-flex w-4 justify-center">
                                      {p.key === editingConfig.provider && <Check className="h-3.5 w-3.5 text-brand-400" />}
                                    </span>
                                    <span>{p.label}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* 模型：自由输入 + 推荐下拉 */}
                      <div>
                        <label className="mb-1 block text-[11px] font-medium text-text-tertiary">模型</label>
                        <div className="relative" ref={modelDropdownRef}>
                          <div className="flex items-center gap-1">
                            <input
                              type="text"
                              value={editingConfig.model}
                              onChange={(e) => setEditingConfig({ ...editingConfig, model: e.target.value })}
                              placeholder="如：gpt-4o、deepseek-chat"
                              className="flex-1 rounded-lg border border-bg-overlay bg-bg-deepest px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-brand-500/50"
                            />
                            <button
                              onClick={() => setModelDropdownOpen((v) => !v)}
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-bg-overlay text-text-tertiary transition-colors hover:bg-bg-hover hover:text-text-secondary"
                            >
                              <svg className={`h-4 w-4 transition-transform ${modelDropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                            </button>
                          </div>
                          {modelDropdownOpen && (
                            <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl bg-bg-primary/95 shadow-lg ring-1 ring-bg-overlay backdrop-blur-sm">
                              <div className="max-h-60 overflow-y-auto py-1">
                                {getProviderTemplate(editingConfig.provider)?.models?.map((m) => (
                                  <button
                                    key={m}
                                    onClick={() => {
                                      setEditingConfig({ ...editingConfig, model: m });
                                      setModelDropdownOpen(false);
                                    }}
                                    className={`flex w-full items-center px-3 py-2 text-left text-sm transition-colors ${
                                      m === editingConfig.model
                                        ? "bg-brand-500/10 text-brand-400"
                                        : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                                    }`}
                                  >
                                    <span className="mr-2 inline-flex w-4 justify-center">
                                      {m === editingConfig.model && <Check className="h-3.5 w-3.5 text-brand-400" />}
                                    </span>
                                    <span>{m}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                        <p className="mt-1 text-[11px] text-text-tertiary">
                          可从下拉中选择推荐模型，也可直接输入自定义模型名
                        </p>
                      </div>

                      {/* Base URL */}
                      <div>
                        <label className="mb-1 block text-[11px] font-medium text-text-tertiary">API 地址</label>
                        <input
                          type="text"
                          value={editingConfig.baseUrl}
                          onChange={(e) => setEditingConfig({ ...editingConfig, baseUrl: e.target.value })}
                          placeholder="https://api.example.com/v1"
                          className="w-full rounded-lg border border-bg-overlay bg-bg-deepest px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-brand-500/50"
                        />
                      </div>

                      {/* API Key */}
                      <div>
                        <label className="mb-1 block text-[11px] font-medium text-text-tertiary">
                          API Key
                          {getProviderTemplate(editingConfig.provider)?.needApiKey === false && (
                            <span className="ml-1 text-text-tertiary">（可选）</span>
                          )}
                        </label>
                        <div className="relative">
                          <input
                            type={showKey ? "text" : "password"}
                            value={editingConfig.apiKey}
                            onChange={(e) => setEditingConfig({ ...editingConfig, apiKey: e.target.value })}
                            placeholder={
                              getProviderTemplate(editingConfig.provider)?.needApiKey === false
                                ? "本地/私有部署可不填"
                                : "sk-..."
                            }
                            className="w-full rounded-lg border border-bg-overlay bg-bg-deepest px-3 py-2 pr-10 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-brand-500/50"
                          />
                          <button
                            onClick={() => setShowKey(!showKey)}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-tertiary transition-colors hover:text-text-secondary"
                          >
                            {showKey ? <Lock className="h-4 w-4" /> : <KeyRound className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>

                      {/* 温度 + 最大Token */}
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="mb-1 block text-[11px] font-medium text-text-tertiary">
                            温度 <span className="text-text-tertiary">({editingConfig.temperature ?? 0.7})</span>
                          </label>
                          <input
                            type="range"
                            min={0}
                            max={2}
                            step={0.1}
                            value={editingConfig.temperature ?? 0.7}
                            onChange={(e) =>
                              setEditingConfig({
                                ...editingConfig,
                                temperature: parseFloat(e.target.value),
                              })
                            }
                            className="w-full accent-brand-500"
                          />
                          <div className="mt-0.5 flex justify-between text-[10px] text-text-tertiary">
                            <span>精确</span>
                            <span>平衡</span>
                            <span>创意</span>
                          </div>
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] font-medium text-text-tertiary">最大 Token</label>
                          <input
                            type="number"
                            min={256}
                            max={8192}
                            step={256}
                            value={editingConfig.maxTokens ?? 8192}
                            onChange={(e) =>
                              setEditingConfig({
                                ...editingConfig,
                                maxTokens: parseInt(e.target.value) || 8192,
                              })
                            }
                            className="w-full rounded-lg border border-bg-overlay bg-bg-deepest px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-brand-500/50"
                          />
                        </div>
                      </div>

                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={saveEditingConfig}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-500 py-2 text-xs font-medium text-white transition-colors hover:bg-brand-400"
                        >
                          <Check className="h-3.5 w-3.5" />
                          保存
                        </button>
                        <button
                          onClick={() => setEditingConfig(null)}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-bg-card py-2 text-xs font-medium text-text-secondary ring-1 ring-bg-overlay transition-colors hover:bg-bg-hover"
                        >
                          取消
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      const tpl = PROVIDER_TEMPLATES[0];
                      setEditingConfig({
                        id: "",
                        name: "",
                        provider: tpl.key,
                        apiKey: "",
                        model: tpl.models[0] || "",
                        baseUrl: tpl.defaultBaseUrl || "",
                        isDefault: false,
                        temperature: 0.7,
                        maxTokens: 8192,
                      });
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-bg-overlay bg-bg-primary py-3 text-sm text-text-tertiary transition-colors hover:border-brand-500/30 hover:text-brand-400"
                  >
                    <Plus className="h-4 w-4" />
                    新增 AI 配置
                  </button>
                )}
              </div>
            )}

            {tab === "preferences" && (
              <div className="space-y-6">
                <section>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-tertiary">
                    AI 设计
                  </h3>
                  <div className="space-y-3">
                    <label className="flex cursor-pointer items-center justify-between rounded-xl border border-bg-overlay bg-bg-primary px-3 py-2.5">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-text-primary">显示「清空已完成」按钮</span>
                        <span className="text-[11px] text-text-tertiary">在 AI 设计页面顶部显示一键清空已完成任务的按钮</span>
                      </div>
                      <div className="relative">
                        <input
                          type="checkbox"
                          checked={showClearCompleted}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setShowClearCompleted(checked);
                            localStorage.setItem("semvis_preferences", JSON.stringify({ showClearCompleted: checked }));
                            window.dispatchEvent(new CustomEvent("semvis-preferences-changed"));
                          }}
                          className="peer sr-only"
                        />
                        <div className="h-5 w-9 rounded-full bg-bg-overlay transition-colors peer-checked:bg-brand-500" />
                        <div className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-4" />
                      </div>
                    </label>
                  </div>
                </section>
              </div>
            )}
          </div>

          {/* Footer: Reset All */}
          <div className="flex items-center justify-end border-t border-bg-overlay px-5 py-3">
            <button
              onClick={resetAllSettings}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-text-tertiary transition-colors hover:bg-danger-500/10 hover:text-danger-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              全部恢复默认
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
