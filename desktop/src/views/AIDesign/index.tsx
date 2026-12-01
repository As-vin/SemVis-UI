import { useState, useEffect, useRef, useMemo } from "react";
import {
  Wand2,
  Plus,
  Trash2,
  Copy,
  Check,
  AlertCircle,
  Sparkles,
  Loader2,
  Play,
  RotateCcw,
  Eye,
  Code,
  Download,
  X,
  Palette,
  Type,
  Layout,
  MonitorPlay,
  CodeXml,
  Clock,
  CheckCircle2,
  XCircle,
  Undo2,
  Pause,
  Pencil,
  History,
  GitBranch,
  ChevronDown,
  Send,
} from "lucide-react";
import {
  AIConfig,
  loadAIConfigs,
  getDefaultConfig,
  getProviderTemplate,
} from "../../services/ai-config";
import {
  DesignTask,
  TaskStatus,
  ExportFormat,
  GenerationMode,
  loadTasks,
  createTask,
  deleteTask,
  updateTask,
  setTaskFailed,
  retryTask,
  getTaskStatusCount,
  clearCompletedTasks,
  rollbackToVersion,
} from "../../services/ai-task";
import {
  subscribeTaskExecutor,
  getTaskStreamText,
  isTaskRunning,
  getRunningTaskIds,
  runTask,
  stopAllTasks,
  extractHtmlFromResponse,
} from "../../services/ai-task-executor";
import {
  UI_STYLES,
  COLOR_PALETTES,
  FONT_PAIRINGS,
  DEFAULT_SPEC_MATCHING,
  UIStyle,
  ColorPalette,
  FontPairing,
  buildPromptSnapshot,
} from "../../services/design-specs";
import {
  convertHtmlToJsx,
  convertHtmlToVue,
  extractDesignTokens,
  convertToCssModules,
} from "../../services/export-utils";
import { addToDesignLibrary } from "../../services/ai-design-library";
import VersionHistoryPanel from "./components/VersionHistoryPanel";
import VersionCompareView from "./components/VersionCompareView";
import IterationInput from "./components/IterationInput";
import ExportFormatSelector from "./components/ExportFormatSelector";
import { useDialog } from "../../components/DialogProvider";

function getProviderLabel(key: string): string {
  const tpl = getProviderTemplate(key);
  return tpl?.label || key;
}

/* ---------- 历史记录 & 草稿辅助函数 ---------- */

function saveInputHistory(title: string, description: string) {
  try {
    const raw = localStorage.getItem("semvis_task_input_history");
    const hist = raw ? JSON.parse(raw) : { titles: [], descriptions: [] };
    const titles = [title, ...(hist.titles || [])].filter((v: string, i: number, a: string[]) => a.indexOf(v) === i).slice(0, 5);
    const descriptions = [description, ...(hist.descriptions || [])].filter((v: string, i: number, a: string[]) => a.indexOf(v) === i).slice(0, 5);
    localStorage.setItem("semvis_task_input_history", JSON.stringify({ titles, descriptions }));
    window.dispatchEvent(new CustomEvent("semvis-history-updated"));
  } catch { /* ignore */ }
}

function loadInputHistory(): { titles: string[]; descriptions: string[] } {
  try {
    const raw = localStorage.getItem("semvis_task_input_history");
    return raw ? JSON.parse(raw) : { titles: [], descriptions: [] };
  } catch { return { titles: [], descriptions: [] }; }
}

function saveLastSpecs(styleId: string, paletteId: string, fontId: string) {
  try {
    localStorage.setItem("semvis_last_design_specs", JSON.stringify({ styleId, paletteId, fontId }));
    window.dispatchEvent(new CustomEvent("semvis-history-updated"));
  } catch { /* ignore */ }
}

function loadLastSpecs(): { styleId: string; paletteId: string; fontId: string } {
  try {
    const raw = localStorage.getItem("semvis_last_design_specs");
    return raw ? JSON.parse(raw) : { styleId: "", paletteId: "", fontId: "" };
  } catch { return { styleId: "", paletteId: "", fontId: "" }; }
}

function saveDraft(draft: {
  title: string; description: string; configId: string;
  styleId: string; paletteId: string; fontId: string;
}) {
  try {
    localStorage.setItem("semvis_ai_draft", JSON.stringify(draft));
  } catch { /* ignore */ }
}

function recordStyleUsage(styleId: string) {
  try {
    const raw = localStorage.getItem("semvis_style_usage");
    const usage: Record<string, number> = raw ? JSON.parse(raw) : {};
    usage[styleId] = (usage[styleId] || 0) + 1;
    localStorage.setItem("semvis_style_usage", JSON.stringify(usage));
  } catch { /* ignore */ }
}

function getFrequentlyUsedStyles(): string[] {
  try {
    const raw = localStorage.getItem("semvis_style_usage");
    const usage: Record<string, number> = raw ? JSON.parse(raw) : {};
    return Object.entries(usage)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([id]) => id);
  } catch { return []; }
}

const STATUS_META: Record<TaskStatus, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  pending: { label: "待执行", icon: Clock, color: "text-warn-400", bg: "bg-warn-500/10" },
  designing: { label: "设计中", icon: Loader2, color: "text-brand-400", bg: "bg-brand-500/10" },
  completed: { label: "已完成", icon: CheckCircle2, color: "text-success-400", bg: "bg-success-500/10" },
  failed: { label: "失败", icon: XCircle, color: "text-error-400", bg: "bg-error-500/10" },
};

export default function AIDesign() {
  const { confirm, alert } = useDialog();
  const [configs, setConfigs] = useState<AIConfig[]>([]);
  const [, setActiveConfigId] = useState<string | null>(null);
  const [tasks, setTasks] = useState<DesignTask[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "all">("all");
  const [showNewTask, setShowNewTask] = useState(false);
  const [showClearCompleted, setShowClearCompleted] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  // New / Edit task form
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [selectedStyleId, setSelectedStyleId] = useState("");
  const [selectedPaletteId, setSelectedPaletteId] = useState("");
  const [selectedFontId, setSelectedFontId] = useState("");
  const [newTaskConfigId, setNewTaskConfigId] = useState<string>("");
  const [wizardAutoCreate, setWizardAutoCreate] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [pendingClearCompleted, setPendingClearCompleted] = useState(false);

  // Execution state
  const [isExecuting, setIsExecuting] = useState(false);
  const [streamText, setStreamText] = useState("");
  const autoRunRef = useRef(false);

  // Preview state
  const [previewMode, setPreviewMode] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);

  // Version & iteration state
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [compareVersion, setCompareVersion] = useState<number | null>(null);
  const [iterationInput, setIterationInput] = useState("");
  const [showIterationPanel, setShowIterationPanel] = useState(false);
  const [selectedGenerationMode, setSelectedGenerationMode] = useState<GenerationMode>("complete-html");
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [previewVersionCode, setPreviewVersionCode] = useState<string | null>(null);
  const [previewVersionNum, setPreviewVersionNum] = useState<number | null>(null);

  const selectedTask = tasks.find((t) => t.id === selectedTaskId) || null;
  const statusCount = getTaskStatusCount();

  useEffect(() => {
    const loaded = loadAIConfigs();
    setConfigs(loaded);
    const def = getDefaultConfig(loaded);
    if (def) {
      setActiveConfigId(def.id);
      setNewTaskConfigId(def.id);
    }
    const loadedTasks = loadTasks();
    setTasks(loadedTasks);
    // 如果切回页面时有任务仍在全局执行器中运行，恢复流式显示
    const runningIds = getRunningTaskIds();
    if (runningIds.length > 0) {
      setIsExecuting(true);
      const currentTaskId = runningIds[0];
      setStreamText(getTaskStreamText(currentTaskId));
    }
    try {
      const savedPref = localStorage.getItem("semvis_preferences");
      if (savedPref) {
        const parsed = JSON.parse(savedPref);
        setShowClearCompleted(parsed.showClearCompleted ?? false);
      }
    } catch { /* ignore */ }
  }, []);

  // 订阅全局任务执行器，同步流式文本和执行状态
  useEffect(() => {
    return subscribeTaskExecutor(() => {
      const runningIds = getRunningTaskIds();
      setIsExecuting(runningIds.length > 0);
      if (selectedTaskId && isTaskRunning(selectedTaskId)) {
        setStreamText(getTaskStreamText(selectedTaskId));
      } else if (runningIds.length > 0) {
        setStreamText(getTaskStreamText(runningIds[0]));
      } else {
        setStreamText("");
      }
      // 执行器内部已更新 localStorage，这里同步 React state
      setTasks(loadTasks());
    });
  }, [selectedTaskId]);

  useEffect(() => {
    if (selectedTaskId && !tasks.find((t) => t.id === selectedTaskId)) {
      setSelectedTaskId(null);
    }
  }, [tasks, selectedTaskId]);

  // 监听设计向导传来的配置
  useEffect(() => {
    const handler = () => {
      try {
        const raw = localStorage.getItem("semvis_wizard_to_ai");
        if (!raw) return;
        const data = JSON.parse(raw);

        // 自动打开新建任务面板并填充
        setShowNewTask(true);
        setEditingTaskId(null);
        setNewTitle(data.title || "");
        setNewDescription(data.description || "");
        setSelectedStyleId(data.styleId || "");
        setSelectedPaletteId(data.paletteId || "");
        setSelectedFontId(data.fontId || "");

        // 标记需要自动创建（等待configs加载完成）
        if (data.autoCreate) {
          setWizardAutoCreate(true);
        }

        // 清除localStorage避免重复触发
        localStorage.removeItem("semvis_wizard_to_ai");
      } catch { /* ignore */ }
    };
    window.addEventListener("semvis-wizard-to-ai", handler);
    handler(); // mount 时主动检查一次（事件可能已提前触发）
    return () => window.removeEventListener("semvis-wizard-to-ai", handler);
  }, []);

  // 监听设置变化（配置项开关等）
  useEffect(() => {
    const handler = () => {
      try {
        const savedPref = localStorage.getItem("semvis_preferences");
        if (savedPref) {
          const parsed = JSON.parse(savedPref);
          setShowClearCompleted(parsed.showClearCompleted ?? false);
        }
      } catch { /* ignore */ }
    };
    window.addEventListener("semvis-preferences-changed", handler);
    return () => window.removeEventListener("semvis-preferences-changed", handler);
  }, []);

  // 来自设计向导的自动创建（configs加载完成后执行）
  useEffect(() => {
    if (!wizardAutoCreate) return;
    if (configs.length === 0) return;
    if (!newTitle.trim() || !newTaskConfigId) return;

    const cfg = configs.find((c) => c.id === newTaskConfigId);
    if (!cfg) {
      setWizardAutoCreate(false);
      return;
    }

    const task = createTask(newTitle.trim(), newDescription.trim(), newTaskConfigId, {
      styleId: selectedStyleId || undefined,
      paletteId: selectedPaletteId || undefined,
      fontId: selectedFontId || undefined,
    });
    saveInputHistory(newTitle.trim(), newDescription.trim());
    saveLastSpecs(selectedStyleId, selectedPaletteId, selectedFontId);
    setTasks(loadTasks());
    setSelectedTaskId(task.id);
    setShowNewTask(false);
    setNewTitle("");
    setNewDescription("");
    setSelectedStyleId("");
    setSelectedPaletteId("");
    setSelectedFontId("");
    setWizardAutoCreate(false);
  }, [wizardAutoCreate, configs, newTitle, newDescription, newTaskConfigId, selectedStyleId, selectedPaletteId, selectedFontId]);

  const filteredTasks = tasks.filter((t) => {
    if (statusFilter === "all") return true;
    return t.status === statusFilter;
  });

  const handleCreateTask = (andNext = false) => {
    if (!newTitle.trim() || !newTaskConfigId) return;

    if (editingTaskId) {
      // 编辑模式
      updateTask(editingTaskId, {
        title: newTitle.trim(),
        description: newDescription.trim(),
        configId: newTaskConfigId,
        styleId: selectedStyleId || undefined,
        paletteId: selectedPaletteId || undefined,
        fontId: selectedFontId || undefined,
      });
      setTasks(loadTasks());
      if (andNext) {
        // 保存并重新设计
        handleRunTask(editingTaskId);
        setEditingTaskId(null);
        setShowNewTask(false);
        setNewTitle("");
        setNewDescription("");
        setSelectedStyleId("");
        setSelectedPaletteId("");
        setSelectedFontId("");
      } else {
        setEditingTaskId(null);
        setShowNewTask(false);
        setNewTitle("");
        setNewDescription("");
        setSelectedStyleId("");
        setSelectedPaletteId("");
        setSelectedFontId("");
      }
      return;
    }

    // 创建模式
    const cfg = configs.find((c) => c.id === newTaskConfigId);
    if (!cfg) return;
    const task = createTask(newTitle.trim(), newDescription.trim(), newTaskConfigId, {
      styleId: selectedStyleId || undefined,
      paletteId: selectedPaletteId || undefined,
      fontId: selectedFontId || undefined,
    });
    // 保存输入历史和设计规范
    saveInputHistory(newTitle.trim(), newDescription.trim());
    saveLastSpecs(selectedStyleId, selectedPaletteId, selectedFontId);
    setTasks(loadTasks());
    setSelectedTaskId(task.id);
    if (andNext) {
      // 保存并创建下一条：保留配置和规范，清空标题和描述
      setNewTitle("");
      setNewDescription("");
    } else {
      setShowNewTask(false);
      setNewTitle("");
      setNewDescription("");
      setSelectedStyleId("");
      setSelectedPaletteId("");
      setSelectedFontId("");
    }
  };

  const handleDeleteTask = (taskId: string) => {
    if (pendingDeleteId === taskId) {
      deleteTask(taskId);
      setTasks(loadTasks());
      if (selectedTaskId === taskId) setSelectedTaskId(null);
      setPendingDeleteId(null);
    } else {
      setPendingDeleteId(taskId);
    }
  };

  const handleSendToLibrary = async (task: DesignTask) => {
    const isSelected = selectedTaskId === task.id;
    const htmlCode = isSelected && previewVersionCode
      ? previewVersionCode
      : (task.htmlCode || task.versions[task.versions.length - 1]?.htmlCode);
    if (!htmlCode) {
      await alert("没有可发送的内容", "error");
      return;
    }

    let promptSnapshot = "";
    if (isSelected && previewVersionNum !== null) {
      const version = task.versions.find((v) => v.version === previewVersionNum);
      promptSnapshot = version?.promptSnapshot || "";
    } else {
      promptSnapshot = task.versions[task.versions.length - 1]?.promptSnapshot || "";
    }

    // 如果是旧版本的简单 promptSnapshot，重新构建完整的提示词工程
    if (!promptSnapshot.includes("# 设计需求")) {
      promptSnapshot = buildPromptSnapshot(task, promptSnapshot, htmlCode);
    }

    addToDesignLibrary({
      title: task.title,
      description: task.description,
      htmlCode,
      promptSnapshot,
      changeNote: isSelected && previewVersionNum !== null ? `V${previewVersionNum}` : undefined,
    });

    await alert("已发送到 AI 设计库", "success");
  };

  const handleClearCompleted = () => {
    if (pendingClearCompleted) {
      clearCompletedTasks();
      setTasks(loadTasks());
      setPendingClearCompleted(false);
    } else {
      setPendingClearCompleted(true);
    }
  };

  const handleRunTask = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task || task.status === "designing") return;
    const cfg = configs.find((c) => c.id === task.configId);
    if (!cfg) {
      setTaskFailed(task.id, "未找到对应的 AI 配置");
      setTasks(loadTasks());
      return;
    }
    if (!cfg.apiKey && cfg.provider !== "ollama") {
      setTaskFailed(task.id, "当前 AI 配置缺少 API Key");
      setTasks(loadTasks());
      return;
    }
    setSelectedTaskId(taskId);
    runTask(task, cfg, undefined, {
      onDone: () => setTasks(loadTasks()),
      onError: () => setTasks(loadTasks()),
    });
  };

  const handleRunAllPending = async () => {
    const pending = tasks.filter((t) => t.status === "pending");
    if (pending.length === 0) return;
    autoRunRef.current = true;
    for (const task of pending) {
      if (!autoRunRef.current) break;
      const cfg = configs.find((c) => c.id === task.configId);
      if (!cfg) continue;
      if (!cfg.apiKey && cfg.provider !== "ollama") continue;
      setSelectedTaskId(task.id);
      const { promise } = runTask(task, cfg);
      await promise;
    }
    autoRunRef.current = false;
  };

  const handleStop = () => {
    autoRunRef.current = false;
    stopAllTasks();
  };

  const handleRetry = (taskId: string) => {
    retryTask(taskId);
    setTasks(loadTasks());
  };

  const copyCode = async (code: string) => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getExportContent = (task: DesignTask, format: ExportFormat): string => {
    switch (format) {
      case "jsx":
        return convertHtmlToJsx(task.htmlCode);
      case "vue":
        return convertHtmlToVue(task.htmlCode);
      case "tokens":
        return extractDesignTokens(task.htmlCode);
      case "css-modules":
        return convertToCssModules(task.htmlCode);
      case "html":
      default:
        return task.htmlCode;
    }
  };

  const getExportExtension = (format: ExportFormat): string => {
    switch (format) {
      case "jsx": return ".tsx";
      case "vue": return ".vue";
      case "tokens": return ".css";
      case "css-modules": return ".module.css";
      case "html":
      default: return ".html";
    }
  };

  const getExportMimeType = (format: ExportFormat): string => {
    switch (format) {
      case "jsx":
      case "vue":
      case "tokens":
      case "css-modules":
        return "text/plain";
      case "html":
      default:
        return "text/html";
    }
  };

  const exportHtml = async (task: DesignTask, format?: ExportFormat) => {
    const exportFormat = format ?? task.exportFormat ?? "html";
    const content = getExportContent(task, exportFormat);
    const ext = getExportExtension(exportFormat);
    const filename = `${task.title.replace(/[^a-z0-9\u4e00-\u9fa5]/gi, "_")}${ext}`;
    const mimeType = getExportMimeType(exportFormat);

    // 方法1: File System Access API（最可靠）
    try {
      if ("showSaveFilePicker" in window) {
        const handle = await (window as any).showSaveFilePicker({
          suggestedName: filename,
          types: [{ description: `${ext.toUpperCase()} 文件`, accept: { [mimeType]: [ext] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(content);
        await writable.close();
        return;
      }
    } catch (e) {
      // 用户取消或 API 不可用，继续降级
    }

    // 方法2: Blob URL + a.download
    try {
      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      return;
    } catch (e) {
      // 降级到剪贴板
    }

    // 方法3: 复制到剪贴板
    try {
      await navigator.clipboard.writeText(content);
      await alert(`下载被阻止，${exportFormat.toUpperCase()} 代码已复制到剪贴板，请手动粘贴保存`, "info");
    } catch {
      await alert("导出失败，请尝试复制代码手动保存", "error");
    }
  };

  const handleRedesign = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;
    // 重置为 pending 但保留 versions 和 iterationMessages
    updateTask(taskId, { status: "pending", error: undefined });
    setTasks(loadTasks());
    handleRunTask(taskId);
  };

  const handleIterate = async (taskId: string, iterationRequest: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task || task.status === "designing") return;
    const baseHtml = previewVersionCode ?? task.htmlCode ?? task.versions[task.versions.length - 1]?.htmlCode;
    if (!baseHtml) {
      await alert("当前任务没有生成结果，无法迭代。请先执行或重新设计。", "error");
      return;
    }
    const cfg = configs.find((c) => c.id === task.configId);
    if (!cfg) {
      setTaskFailed(task.id, "未找到对应的 AI 配置");
      setTasks(loadTasks());
      return;
    }
    setSelectedTaskId(taskId);
    runTask(task, cfg, iterationRequest, {
      onDone: () => setTasks(loadTasks()),
      onError: () => setTasks(loadTasks()),
    }, baseHtml);
  };

  const handleDoIterate = async () => {
    if (!selectedTask || !iterationInput.trim()) return;
    await handleIterate(selectedTask.id, iterationInput.trim());
    setIterationInput("");
    setShowIterationPanel(false);
  };

  const handleRollback = (taskId: string, versionNum: number) => {
    rollbackToVersion(taskId, versionNum);
    setTasks(loadTasks());
  };

  const handleEditTask = (task: DesignTask) => {
    setNewTitle(task.title);
    setNewDescription(task.description);
    setNewTaskConfigId(task.configId);
    setSelectedStyleId(task.styleId || "");
    setSelectedPaletteId(task.paletteId || "");
    setSelectedFontId(task.fontId || "");
    setEditingTaskId(task.id);
    setShowNewTask(true);
  };

  const selectedStyle = UI_STYLES.find((s) => s.id === selectedStyleId);
  const selectedPalette = COLOR_PALETTES.find((p) => p.id === selectedPaletteId);
  const selectedFont = FONT_PAIRINGS.find((f) => f.id === selectedFontId);

  const hasDraftContent = () => {
    return !!newTitle.trim() || !!newDescription.trim();
  };

  const handleSelectTask = async (taskId: string) => {
    if (showNewTask) {
      if (hasDraftContent()) {
        const ok = await confirm({ title: "确认", message: "当前新建任务有未保存的内容，是否临时保存为草稿？" });
        if (ok) {
          saveDraft({
            title: newTitle,
            description: newDescription,
            configId: newTaskConfigId,
            styleId: selectedStyleId,
            paletteId: selectedPaletteId,
            fontId: selectedFontId,
          });
        }
      }
      // 无论是否有内容，都清空当前表单并关闭
      setNewTitle("");
      setNewDescription("");
      setSelectedStyleId("");
      setSelectedPaletteId("");
      setSelectedFontId("");
      setEditingTaskId(null);
      setShowNewTask(false);
    }
    // 切换任务前，检查是否在预览旧版本（且预览版本不是当前最新版本）
    if (selectedTaskId && previewVersionNum !== null && selectedTaskId !== taskId) {
      const currentTask = tasks.find((t) => t.id === selectedTaskId);
      const latestVersion = currentTask?.versions[currentTask.versions.length - 1]?.version;
      if (previewVersionNum !== latestVersion) {
        rollbackToVersion(selectedTaskId, previewVersionNum);
      }
      setPreviewVersionNum(null);
      setPreviewVersionCode(null);
    }
    // 点击已选中的任务则关闭预览，否则选中该任务
    if (selectedTaskId === taskId) {
      setSelectedTaskId(null);
      setShowVersionHistory(false);
      setShowIterationPanel(false);
      setPreviewVersionCode(null);
      setPreviewVersionNum(null);
      setCompareVersion(null);
    } else {
      setSelectedTaskId(taskId);
    }
  };

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-bg-overlay px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10">
            <Wand2 className="h-4 w-4 text-brand-400" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-text-primary">AI 智能设计</h2>
            <p className="text-[11px] text-text-tertiary">任务队列模式 · 自动调度 · 实时预览</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {showClearCompleted && statusCount.completed > 0 && (
            <button
              onClick={handleClearCompleted}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs transition-colors ${
                pendingClearCompleted
                  ? "bg-danger-500/10 text-danger-400 ring-1 ring-danger-500/20"
                  : "text-text-tertiary hover:bg-bg-card hover:text-text-secondary"
              }`}
            >
              <Trash2 className="h-3.5 w-3.5" />
              {pendingClearCompleted ? "确认清空" : "清空已完成"}
            </button>
          )}
          {isExecuting ? (
            <button
              onClick={handleStop}
              className="flex items-center gap-1.5 rounded-lg bg-error-500/10 px-3 py-1.5 text-xs font-medium text-error-400 ring-1 ring-error-500/20 transition-colors hover:bg-error-500/20"
            >
              <Pause className="h-3.5 w-3.5" />
              停止
            </button>
          ) : (
            <button
              onClick={handleRunAllPending}
              disabled={statusCount.pending === 0}
              className="flex items-center gap-1.5 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-400 disabled:opacity-40"
            >
              <Play className="h-3.5 w-3.5" />
              执行全部 ({statusCount.pending})
            </button>
          )}
          <button
            onClick={async () => {
              // 新建任务前，检查是否在预览旧版本（且预览版本不是当前最新版本）
              if (selectedTaskId && previewVersionNum !== null) {
                const currentTask = tasks.find((t) => t.id === selectedTaskId);
                const latestVersion = currentTask?.versions[currentTask.versions.length - 1]?.version;
                if (previewVersionNum !== latestVersion) {
                  rollbackToVersion(selectedTaskId, previewVersionNum);
                }
                setPreviewVersionNum(null);
                setPreviewVersionCode(null);
              }
              if (showNewTask) {
                setShowNewTask(false);
                setEditingTaskId(null);
                setNewTitle("");
                setNewDescription("");
                setSelectedStyleId("");
                setSelectedPaletteId("");
                setSelectedFontId("");
              } else {
                setEditingTaskId(null);
                setNewTitle("");
                setNewDescription("");
                setSelectedStyleId("");
                setSelectedPaletteId("");
                setSelectedFontId("");
                setShowNewTask(true);
              }
            }}
            className="flex min-w-[92px] items-center justify-center gap-1.5 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-400"
          >
            {showNewTask ? (
              <>
                <Undo2 className="h-3.5 w-3.5" />
                返回
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                新建任务
              </>
            )}
          </button>
        </div>
      </div>

      {/* Status filters */}
      <div className="flex items-center gap-1 border-b border-bg-overlay px-5 py-2">
        {(["all", "pending", "designing", "completed", "failed"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              statusFilter === s
                ? "bg-bg-card text-text-primary ring-1 ring-bg-overlay"
                : "text-text-tertiary hover:text-text-secondary"
            }`}
          >
            {s === "all" ? "全部" : STATUS_META[s].label}
            <span className="ml-1 text-[10px] text-text-tertiary">
              {s === "all" ? tasks.length : statusCount[s]}
            </span>
          </button>
        ))}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Task list sidebar */}
        <div className="flex w-72 flex-col border-r border-bg-overlay">
          <div className="flex-1 overflow-y-auto p-3">
            {filteredTasks.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-text-tertiary">
                <MonitorPlay className="mb-2 h-8 w-8 opacity-20" />
                <p className="text-xs">暂无任务</p>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredTasks.map((task) => {
                  const isInterrupted = task.status === "pending" && !!task.error;
                  const meta = isInterrupted
                    ? { label: "已中断", icon: AlertCircle, color: "text-error-400", bg: "bg-error-500/10" }
                    : STATUS_META[task.status];
                  const StatusIcon = meta.icon;
                  const isActive = selectedTaskId === task.id;
                  return (
                    <div
                      key={task.id}
                      onClick={() => handleSelectTask(task.id)}
                      className={`cursor-pointer rounded-lg border p-2.5 transition-all ${
                        isActive
                          ? "border-brand-500/30 bg-brand-500/5"
                          : "border-bg-overlay bg-bg-card hover:border-bg-hover"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <StatusIcon
                            className={`h-3 w-3 ${meta.color} ${task.status === "designing" ? "animate-spin" : ""}`}
                          />
                          <span className={`text-[10px] font-medium ${meta.color}`}>{meta.label}</span>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {task.status === "pending" && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRunTask(task.id);
                              }}
                              className="rounded p-0.5 text-text-tertiary hover:bg-bg-hover hover:text-text-primary"
                              title="执行"
                            >
                              <Play className="h-3 w-3" />
                            </button>
                          )}
                          {task.status === "failed" && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRetry(task.id);
                              }}
                              className="rounded p-0.5 text-text-tertiary hover:bg-bg-hover hover:text-text-primary"
                              title="重试"
                            >
                              <RotateCcw className="h-3 w-3" />
                            </button>
                          )}
                          {pendingDeleteId === task.id ? (
                            <>
                              <span className="text-[10px] text-error-400">确认删除?</span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteTask(task.id);
                                }}
                                className="rounded bg-error-500/10 p-0.5 text-error-400 hover:bg-error-500/20"
                                title="确认删除"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setPendingDeleteId(null);
                                }}
                                className="rounded p-0.5 text-text-tertiary hover:bg-bg-hover hover:text-text-primary"
                                title="取消"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteTask(task.id);
                              }}
                              className="rounded p-0.5 text-text-tertiary hover:bg-error-500/10 hover:text-error-400"
                              title="删除"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          )}
                          {(task.status === "completed" || task.versions.length > 0) && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSendToLibrary(task);
                              }}
                              className="rounded p-0.5 text-text-tertiary hover:bg-brand-500/10 hover:text-brand-400"
                              title="发送到 AI 设计库"
                            >
                              <Send className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="mt-1 truncate text-xs font-medium text-text-primary">{task.title}</p>
                      <p className="mt-0.5 truncate text-[10px] text-text-tertiary">{task.description}</p>
                      {task.error && (
                        <div className="mt-1 flex items-center gap-1.5 text-[10px]">
                          <AlertCircle className="h-3 w-3 shrink-0 text-error-400" />
                          <span className="truncate text-error-400">{task.error}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              updateTask(task.id, { error: undefined });
                              setTasks(loadTasks());
                            }}
                            className="shrink-0 rounded px-1 py-0.5 text-[10px] text-text-tertiary ring-1 ring-bg-overlay transition-colors hover:text-text-secondary hover:ring-bg-hover"
                          >
                            忽略
                          </button>
                        </div>
                      )}
                      {(task.styleId || task.paletteId || task.fontId) && (
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {[
                            task.styleId ? UI_STYLES.find((s) => s.id === task.styleId)?.name : null,
                            task.paletteId ? COLOR_PALETTES.find((p) => p.id === task.paletteId)?.name : null,
                            task.fontId ? FONT_PAIRINGS.find((f) => f.id === task.fontId)?.name : null,
                          ].filter(Boolean).map((label, i, arr) => (
                            <span key={i} className="text-[10px] text-text-tertiary">
                              {label}{i < arr.length - 1 ? " | " : ""}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Main content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {showNewTask ? (
            <NewTaskPanel
              configs={configs}
              newTitle={newTitle}
              setNewTitle={setNewTitle}
              newDescription={newDescription}
              setNewDescription={setNewDescription}
              newTaskConfigId={newTaskConfigId}
              setNewTaskConfigId={setNewTaskConfigId}
              selectedStyleId={selectedStyleId}
              setSelectedStyleId={setSelectedStyleId}
              selectedPaletteId={selectedPaletteId}
              setSelectedPaletteId={setSelectedPaletteId}
              selectedFontId={selectedFontId}
              setSelectedFontId={setSelectedFontId}
              selectedStyle={selectedStyle}
              selectedPalette={selectedPalette}
              selectedFont={selectedFont}
              mode={editingTaskId ? "edit" : "create"}
              onCreate={() => handleCreateTask(false)}
              onCreateAndNext={() => handleCreateTask(true)}
              onCancel={() => {
                setShowNewTask(false);
                setEditingTaskId(null);
                setNewTitle("");
                setNewDescription("");
                setSelectedStyleId("");
                setSelectedPaletteId("");
                setSelectedFontId("");
              }}
            />
          ) : selectedTask ? (
            <div className="flex flex-1 overflow-hidden">
              <div className="relative flex flex-1 flex-col overflow-hidden">
                {showVersionHistory && (
                  <div
                    className="absolute inset-0 z-10"
                    onClick={() => {
                      setShowVersionHistory(false);
                      setPreviewVersionCode(null);
                    }}
                  />
                )}
                <TaskDetailPanel
                  task={selectedTask}
                  configs={configs}
                  previewMode={previewMode}
                  setPreviewMode={setPreviewMode}
                  streamText={streamText}
                  isExecuting={isExecuting}
                  copied={copied}
                  onCopyCode={copyCode}
                  onExport={exportHtml}
                  onRun={() => handleRunTask(selectedTask.id)}
                  onRetry={() => handleRetry(selectedTask.id)}
                  onRedesign={() => handleRedesign(selectedTask.id)}
                  onEdit={() => handleEditTask(selectedTask)}
                  onToggleVersionHistory={() => setShowVersionHistory((v) => !v)}
                  showVersionHistory={showVersionHistory}
                  onToggleIteration={() => setShowIterationPanel((v) => !v)}
                  showIterationPanel={showIterationPanel}
                  showExportMenu={showExportMenu}
                  setShowExportMenu={setShowExportMenu}
                  onExportWithFormat={(format) => exportHtml(selectedTask, format)}
                  exportFormat={selectedTask.exportFormat}
                  previewVersionCode={previewVersionCode}
                />
                {compareVersion && (
                  <VersionCompareView
                    task={selectedTask}
                    compareVersionNum={compareVersion}
                    onClose={() => setCompareVersion(null)}
                  />
                )}
                {showVersionHistory && (
                  <VersionHistoryPanel
                    task={selectedTask}
                    previewVersionNum={previewVersionNum}
                    onSwitchVersion={(versionNum) => {
                      handleRollback(selectedTask.id, versionNum);
                      setPreviewVersionCode(null);
                      setPreviewVersionNum(null);
                    }}
                    onCompare={(versionNum) => setCompareVersion(versionNum)}
                    onPreviewVersion={(versionNum) => {
                      if (versionNum === null) {
                        setPreviewVersionCode(null);
                        setPreviewVersionNum(null);
                      } else {
                        const v = selectedTask.versions.find((ver) => ver.version === versionNum);
                        setPreviewVersionCode(v?.htmlCode ?? null);
                        setPreviewVersionNum(versionNum);
                      }
                    }}
                    onClose={() => {
                      setShowVersionHistory(false);
                    }}
                  />
                )}
                {selectedTask.status === "completed" && showIterationPanel && (
                  <div className="absolute bottom-0 left-0 right-0 z-20">
                    <IterationInput
                      value={iterationInput}
                      onChange={setIterationInput}
                      onSubmit={handleDoIterate}
                      generationMode={selectedGenerationMode}
                      onGenerationModeChange={setSelectedGenerationMode}
                      isLoading={isExecuting}
                      onClose={() => setShowIterationPanel(false)}
                    />
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-text-tertiary">
              <MonitorPlay className="mb-3 h-16 w-16 opacity-20" />
              <p className="text-sm font-medium text-text-secondary">选择一个任务查看详情</p>
              <p className="mt-1 text-xs">或点击「新建任务」开始设计</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  NewTaskPanel                                                       */
/* ------------------------------------------------------------------ */

interface NewTaskPanelProps {
  configs: AIConfig[];
  newTitle: string;
  setNewTitle: (v: string) => void;
  newDescription: string;
  setNewDescription: (v: string) => void;
  newTaskConfigId: string;
  setNewTaskConfigId: (v: string) => void;
  selectedStyleId: string;
  setSelectedStyleId: (v: string) => void;
  selectedPaletteId: string;
  setSelectedPaletteId: (v: string) => void;
  selectedFontId: string;
  setSelectedFontId: (v: string) => void;
  selectedStyle?: UIStyle;
  selectedPalette?: ColorPalette;
  selectedFont?: FontPairing;
  mode?: "create" | "edit";
  onCreate: () => void;
  onCreateAndNext: () => void;
  onCancel: () => void;
}

function NewTaskPanel(props: NewTaskPanelProps) {
  const {
    configs,
    newTitle, setNewTitle, newDescription, setNewDescription,
    newTaskConfigId, setNewTaskConfigId,
    selectedStyleId, setSelectedStyleId,
    selectedPaletteId, setSelectedPaletteId,
    selectedFontId, setSelectedFontId,
    selectedStyle, selectedPalette, selectedFont,
    mode = "create",
    onCreate, onCreateAndNext, onCancel,
  } = props;

  const [specTab, setSpecTab] = useState<"style" | "color" | "font">("style");
  const [styleCategory, setStyleCategory] = useState("常用推荐");
  const canCreate = newTitle.trim() && newTaskConfigId;
  const [configOpen, setConfigOpen] = useState(false);

  const styleCategories = useMemo(() => {
    const cats = new Set(UI_STYLES.map(s => s.category));
    return ["常用推荐", "全部", ...Array.from(cats)];
  }, []);

  const frequentlyUsedIds = useMemo(() => getFrequentlyUsedStyles(), []);

  const filteredStyles = useMemo(() => {
    if (styleCategory === "常用推荐") {
      if (frequentlyUsedIds.length === 0) return UI_STYLES.slice(0, 8);
      return UI_STYLES.filter(s => frequentlyUsedIds.includes(s.id));
    }
    if (styleCategory === "全部") return UI_STYLES;
    return UI_STYLES.filter(s => s.category === styleCategory);
  }, [styleCategory, frequentlyUsedIds]);

  // 默认选配：追踪用户是否手动选择过配色/字体
  const hasManuallySelectedPaletteRef = useRef(false);
  const hasManuallySelectedFontRef = useRef(false);

  // 风格变化时自动匹配默认配色和字体（首次自动、手动后不再覆盖）
  useEffect(() => {
    if (!selectedStyleId) return;
    const match = DEFAULT_SPEC_MATCHING[selectedStyleId];
    if (!match) return;

    if (!hasManuallySelectedPaletteRef.current) {
      setSelectedPaletteId(match.paletteId);
    }
    if (!hasManuallySelectedFontRef.current) {
      setSelectedFontId(match.fontId);
    }
  }, [selectedStyleId, setSelectedPaletteId, setSelectedFontId]);
  const configDropdownRef = useRef<HTMLDivElement>(null);

  // 输入历史 & 上次规范
  const [inputHistory, setInputHistory] = useState<{ titles: string[]; descriptions: string[] }>({ titles: [], descriptions: [] });
  const [lastSpecs, setLastSpecs] = useState<{ styleId: string; paletteId: string; fontId: string }>({ styleId: "", paletteId: "", fontId: "" });

  useEffect(() => {
    setInputHistory(loadInputHistory());
    setLastSpecs(loadLastSpecs());
  }, []);

  // 监听历史更新（保存并创建下一条后即时刷新）
  useEffect(() => {
    const handler = () => {
      setInputHistory(loadInputHistory());
      setLastSpecs(loadLastSpecs());
    };
    window.addEventListener("semvis-history-updated", handler);
    return () => window.removeEventListener("semvis-history-updated", handler);
  }, []);

  const [titleOpen, setTitleOpen] = useState(false);
  const [descOpen, setDescOpen] = useState(false);

  const appendTitle = (text: string) => {
    setNewTitle(newTitle ? newTitle + " " + text : text);
    setTitleOpen(false);
  };
  const appendDescription = (text: string) => {
    setNewDescription(newDescription ? newDescription + "\n" + text : text);
    setDescOpen(false);
  };

  const applyLastSpecs = () => {
    if (lastSpecs.paletteId) hasManuallySelectedPaletteRef.current = true;
    if (lastSpecs.fontId) hasManuallySelectedFontRef.current = true;
    setSelectedStyleId(lastSpecs.styleId);
    setSelectedPaletteId(lastSpecs.paletteId);
    setSelectedFontId(lastSpecs.fontId);
  };

  const lastStyleName = UI_STYLES.find((s) => s.id === lastSpecs.styleId)?.name;
  const lastPaletteName = COLOR_PALETTES.find((p) => p.id === lastSpecs.paletteId)?.name;
  const lastFontName = FONT_PAIRINGS.find((f) => f.id === lastSpecs.fontId)?.name;
  const hasLastSpecs = lastStyleName || lastPaletteName || lastFontName;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (configDropdownRef.current && !configDropdownRef.current.contains(e.target as Node)) {
        setConfigOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const loadedFontsRef = useRef(new Set<string>());
  useEffect(() => {
    if (specTab === "font") {
      FONT_PAIRINGS.forEach((f) => {
        if (!loadedFontsRef.current.has(f.googleFontsUrl)) {
          loadedFontsRef.current.add(f.googleFontsUrl);
          const link = document.createElement("link");
          link.href = f.googleFontsUrl;
          link.rel = "stylesheet";
          document.head.appendChild(link);
        }
      });
    }
  }, [specTab]);

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-bg-overlay px-5 py-3">
        <h3 className="text-sm font-semibold text-text-primary">{mode === "edit" ? "修改任务" : "新建设计任务"}</h3>
        <button onClick={onCancel} className="rounded p-1 text-text-tertiary hover:bg-bg-hover hover:text-text-primary">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-5">
        <div className="mx-auto w-full max-w-5xl space-y-5">
          {/* Title */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-secondary">任务名称</label>
            <div className="relative">
              <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                onFocus={() => setTitleOpen(true)}
                onBlur={() => setTimeout(() => setTitleOpen(false), 180)}
                placeholder="例如：登录页面设计"
                className="w-full rounded-lg border border-bg-overlay bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-brand-500/50"
              />
              {titleOpen && (() => {
                const filtered = inputHistory.titles.filter((t) => !newTitle.trim() || t.toLowerCase().includes(newTitle.trim().toLowerCase()));
                if (filtered.length === 0) return null;
                return (
                  <div className="absolute z-10 mt-1 w-full overflow-hidden rounded-xl bg-bg-primary/95 shadow-lg ring-1 ring-bg-overlay backdrop-blur-sm">
                    <div className="max-h-40 overflow-y-auto py-1">
                      {filtered.map((t, i) => (
                        <button
                          key={i}
                          onMouseDown={(e) => { e.preventDefault(); appendTitle(t); }}
                          className="flex w-full items-center px-3 py-2 text-left text-sm text-text-secondary transition-colors hover:bg-bg-primary hover:text-text-primary"
                          title={t}
                        >
                          <span className="truncate">{t}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-secondary">设计需求描述</label>
            <div className="relative">
              <textarea
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                onFocus={() => setDescOpen(true)}
                onBlur={() => setTimeout(() => setDescOpen(false), 180)}
                placeholder="详细描述你的设计需求，AI 将根据此生成页面代码..."
                rows={4}
                className="w-full resize-none rounded-lg border border-bg-overlay bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-brand-500/50"
              />
              {descOpen && (() => {
                const filtered = inputHistory.descriptions.filter((d) => !newDescription.trim() || d.toLowerCase().includes(newDescription.trim().toLowerCase()));
                if (filtered.length === 0) return null;
                return (
                  <div className="absolute z-10 mt-1 w-full overflow-hidden rounded-xl bg-bg-primary/95 shadow-lg ring-1 ring-bg-overlay backdrop-blur-sm">
                    <div className="max-h-40 overflow-y-auto py-1">
                      {filtered.map((d, i) => (
                        <button
                          key={i}
                          onMouseDown={(e) => { e.preventDefault(); appendDescription(d); }}
                          className="flex w-full items-center px-3 py-2 text-left text-sm text-text-secondary transition-colors hover:bg-bg-primary hover:text-text-primary"
                          title={d}
                        >
                          <span className="line-clamp-2">{d}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* AI Config */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-secondary">AI 配置</label>
            <div className="relative" ref={configDropdownRef}>
              <button
                onClick={() => setConfigOpen((v) => !v)}
                className="flex w-full items-center justify-between rounded-lg border border-bg-overlay bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none transition-colors hover:border-bg-hover focus:border-brand-500/50"
              >
                <span className="truncate">
                  {(() => {
                    const c = configs.find((x) => x.id === newTaskConfigId);
                    return c ? `${c.name} (${getProviderLabel(c.provider)} · ${c.model})` : "请选择 AI 配置";
                  })()}
                </span>
                <svg className={`h-4 w-4 text-text-tertiary transition-transform ${configOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              {configOpen && (
                <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl bg-bg-primary/95 shadow-lg ring-1 ring-bg-overlay backdrop-blur-sm">
                  <div className="max-h-60 overflow-y-auto py-1">
                    {configs.map((cfg) => (
                      <button
                        key={cfg.id}
                        onClick={() => {
                          setNewTaskConfigId(cfg.id);
                          setConfigOpen(false);
                        }}
                        className={`flex w-full items-center px-3 py-2 text-left text-sm transition-colors ${
                          cfg.id === newTaskConfigId
                            ? "bg-brand-500/10 text-brand-400"
                            : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                        }`}
                      >
                        <span className="mr-2 inline-flex w-4 justify-center">
                          {cfg.id === newTaskConfigId && <Check className="h-3.5 w-3.5 text-brand-400" />}
                        </span>
                        <span className="truncate">{cfg.name} ({getProviderLabel(cfg.provider)} · {cfg.model})</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Design Specs */}
          <div>
            <label className="mb-2 block text-xs font-medium text-text-secondary">设计规范（可选）</label>
            {hasLastSpecs && (
              <div className="mb-2 flex items-center gap-2">
                <span className="text-[10px] text-text-tertiary">上次选择：</span>
                <span className="text-[10px] text-text-secondary">
                  {[lastStyleName, lastPaletteName, lastFontName].filter(Boolean).join(" · ")}
                </span>
                <button
                  onClick={applyLastSpecs}
                  className="rounded bg-brand-500/10 px-1.5 py-0.5 text-[10px] font-medium text-brand-400 transition-colors hover:bg-brand-500/20"
                >
                  选择
                </button>
              </div>
            )}
            <div className="flex gap-1 rounded-lg border border-bg-overlay bg-bg-card p-1">
              {[
                { key: "style" as const, label: "风格", icon: Layout },
                { key: "color" as const, label: "配色", icon: Palette },
                { key: "font" as const, label: "字体", icon: Type },
              ].map((t) => (
                <button
                  key={t.key}
                  onClick={() => setSpecTab(t.key)}
                  className={`flex flex-1 items-center justify-center gap-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                    specTab === t.key
                      ? "bg-bg-primary text-text-primary shadow-sm"
                      : "text-text-tertiary hover:text-text-secondary"
                  }`}
                >
                  <t.icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              ))}
            </div>

            <div className="mt-3 h-[300px] overflow-y-auto rounded-lg border border-bg-overlay bg-bg-card p-2 lg:h-[360px]">
              {specTab === "style" && (
                <div key="style" className="space-y-2">
                  {/* Category filter — sticky 固定在滚动区顶部 */}
                  <div className="sticky top-0 z-10 flex flex-wrap gap-1.5 bg-bg-card pb-2 pt-0.5">
                    {styleCategories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setStyleCategory(cat)}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-all ${
                          styleCategory === cat
                            ? "bg-brand-500/15 text-brand-400 ring-1 ring-brand-500/30"
                            : "bg-bg-primary text-text-tertiary hover:text-text-secondary ring-1 ring-bg-overlay"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2 content-start">
                    {filteredStyles.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => {
                          const next = s.id === selectedStyleId ? "" : s.id;
                          setSelectedStyleId(next);
                          if (next) recordStyleUsage(next);
                        }}
                        className={`rounded-lg border p-2.5 text-left transition-all duration-150 ${
                          selectedStyleId === s.id
                            ? "border-brand-500/30 bg-brand-500/5 ring-1 ring-brand-500/20"
                            : "border-bg-overlay bg-bg-primary hover:border-bg-hover"
                        }`}
                      >
                        <div
                          className="mb-2 h-7 w-full overflow-hidden"
                          style={{
                            background: s.previewBg,
                            borderRadius: s.previewRadius || "6px",
                            border: s.previewBorder || "none",
                            boxShadow: s.previewShadow || "none",
                          }}
                        >
                          <div className="flex h-full items-center justify-center gap-1.5 px-2">
                            {s.previewAccent ? (
                              <>
                                <div className="h-3 w-6 rounded-sm" style={{ background: s.previewAccent }} />
                                <div className="h-2 w-8 rounded-sm opacity-60" style={{ background: s.previewText }} />
                              </>
                            ) : (
                              <div className="h-2 w-6 rounded-sm opacity-50" style={{ background: s.previewText }} />
                            )}
                          </div>
                        </div>
                        <p className="text-xs font-medium text-text-primary">{s.name}</p>
                        <p className="mt-0.5 text-[10px] text-text-tertiary line-clamp-2">{s.keywords}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {specTab === "color" && (
                <div key="color" className="grid grid-cols-2 gap-2">
                  {COLOR_PALETTES.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        hasManuallySelectedPaletteRef.current = true;
                        setSelectedPaletteId(p.id === selectedPaletteId ? "" : p.id);
                      }}
                      className={`rounded-lg border p-2.5 text-left transition-all duration-150 ${
                        selectedPaletteId === p.id
                          ? "border-brand-500/30 bg-brand-500/5 ring-1 ring-brand-500/20"
                          : "border-bg-overlay bg-bg-primary hover:border-bg-hover"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex gap-0.5">
                          <div className="h-4 w-4 rounded-full" style={{ background: p.primary }} />
                          <div className="h-4 w-4 rounded-full" style={{ background: p.accent }} />
                          <div className="h-4 w-4 rounded-full" style={{ background: p.background }} />
                        </div>
                        <span className="text-xs font-medium text-text-primary">{p.name}</span>
                      </div>
                      <p className="mt-1 text-[10px] text-text-tertiary">{p.notes}</p>
                    </button>
                  ))}
                </div>
              )}
              {specTab === "font" && (
                <div key="font" className="grid grid-cols-2 gap-2">
                  {FONT_PAIRINGS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => {
                        hasManuallySelectedFontRef.current = true;
                        setSelectedFontId(f.id === selectedFontId ? "" : f.id);
                      }}
                      className={`rounded-lg border p-2.5 text-left transition-all duration-150 ${
                        selectedFontId === f.id
                          ? "border-brand-500/30 bg-brand-500/5 ring-1 ring-brand-500/20"
                          : "border-bg-overlay bg-bg-primary hover:border-bg-hover"
                      }`}
                    >
                      <p
                        className="text-sm font-medium text-text-primary"
                        style={{ fontFamily: `"${f.headingFont}", sans-serif` }}
                      >
                        {f.name}
                      </p>
                      <p
                        className="mt-0.5 text-[11px] text-text-secondary"
                        style={{ fontFamily: `"${f.bodyFont}", sans-serif` }}
                      >
                        Aa Bb 字体预览
                      </p>
                      <p className="mt-1 text-[10px] text-text-tertiary">{f.headingFont} + {f.bodyFont}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Fixed bottom actions */}
      <div className="flex items-center justify-between gap-2 border-t border-bg-overlay bg-bg-card px-5 py-3">
        {/* 已选规范 - 最左侧 */}
        <div className="flex flex-wrap items-center gap-1.5">
          {selectedStyle && (
            <span className="animate-tag-pop inline-flex items-center gap-1 rounded-full bg-brand-500/10 px-2 py-0.5 text-[10px] text-brand-400">
              <Layout className="h-3 w-3" />
              {selectedStyle.name}
            </span>
          )}
          {selectedPalette && (
            <span className="animate-tag-pop inline-flex items-center gap-1 rounded-full bg-brand-500/10 px-2 py-0.5 text-[10px] text-brand-400">
              <Palette className="h-3 w-3" />
              {selectedPalette.name}
            </span>
          )}
          {selectedFont && (
            <span className="animate-tag-pop inline-flex items-center gap-1 rounded-full bg-brand-500/10 px-2 py-0.5 text-[10px] text-brand-400">
              <Type className="h-3 w-3" />
              {selectedFont.name}
            </span>
          )}
        </div>

        {/* 操作按钮 */}
        <div className="flex items-center gap-2">
          <button
            onClick={onCancel}
            className="rounded-lg border border-bg-overlay px-4 py-2 text-xs font-medium text-text-secondary transition-colors hover:bg-bg-primary"
          >
            取消
          </button>
          <button
            onClick={onCreateAndNext}
            disabled={!canCreate}
            className="rounded-lg border border-brand-500/30 px-4 py-2 text-xs font-medium text-brand-400 transition-colors hover:bg-brand-500/10 disabled:opacity-40"
          >
            {mode === "edit" ? "保存并重新设计" : "保存并创建下一条"}
          </button>
          <button
            onClick={onCreate}
            disabled={!canCreate}
            className="flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-brand-400 disabled:opacity-40"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {mode === "edit" ? "保存" : "创建任务"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  TaskDetailPanel                                                    */
/* ------------------------------------------------------------------ */

interface TaskDetailPanelProps {
  task: DesignTask;
  configs: AIConfig[];
  previewMode: "preview" | "code";
  setPreviewMode: (v: "preview" | "code") => void;
  streamText: string;
  isExecuting: boolean;
  copied: boolean;
  onCopyCode: (code: string) => void;
  onExport: (task: DesignTask, format?: ExportFormat) => void;
  onRun: () => void;
  onRetry: () => void;
  onRedesign: () => void;
  onEdit: () => void;
  onToggleVersionHistory: () => void;
  showVersionHistory: boolean;
  onToggleIteration: () => void;
  showIterationPanel: boolean;
  showExportMenu: boolean;
  setShowExportMenu: (v: boolean | ((prev: boolean) => boolean)) => void;
  onExportWithFormat: (format: ExportFormat) => void;
  exportFormat: ExportFormat;
  previewVersionCode: string | null;
}

function TaskDetailPanel(props: TaskDetailPanelProps) {
  const {
    task, configs, previewMode, setPreviewMode,
    streamText, isExecuting, copied,
    onCopyCode, onRun, onRetry, onRedesign, onEdit,
    onToggleVersionHistory, showVersionHistory, onToggleIteration,
    showIterationPanel,
    showExportMenu, setShowExportMenu, onExportWithFormat,
    exportFormat,
    previewVersionCode,
  } = props;

  const meta = STATUS_META[task.status];
  const StatusIcon = meta.icon;
  const config = configs.find((c) => c.id === task.configId);
  const displayCodeRaw = task.status === "designing" && streamText
    ? extractHtmlFromResponse(streamText)
    : (previewVersionCode ?? task.htmlCode ?? task.versions[task.versions.length - 1]?.htmlCode);
  // 兼容旧版本数据：清除可能残留的 Markdown 代码块标记
  const displayCode = displayCodeRaw
    ? displayCodeRaw.replace(/```html\s*\n?/gi, "").replace(/```(?:\w+)?\s*\n?/g, "").replace(/```\s*$/g, "").trim()
    : displayCodeRaw;
  const hasCode = !!displayCode;

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [deviceWidth, setDeviceWidth] = useState<"100%" | "1440px" | "768px" | "375px">("100%");
  const [pendingRedesign, setPendingRedesign] = useState(false);

  return (
    <div className="flex h-full flex-col">
      {/* Task header */}
      <div className="flex items-start justify-between border-b border-bg-overlay px-5 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <StatusIcon className={`h-3.5 w-3.5 ${meta.color} ${task.status === "designing" ? "animate-spin" : ""}`} />
            <h3 className="truncate text-sm font-semibold text-text-primary">{task.title}</h3>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${meta.bg} ${meta.color}`}>
              {meta.label}
            </span>
          </div>
          <p className="mt-0.5 truncate text-xs text-text-tertiary">{task.description}</p>
        </div>
        <div className="flex items-center gap-1.5">
          {task.versions.length > 0 && (
            <>
              <button
                onClick={onToggleVersionHistory}
                className={`flex items-center gap-1 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  showVersionHistory
                    ? "border-brand-500/30 bg-brand-500/10 text-brand-400"
                    : "border-bg-overlay text-text-secondary hover:bg-bg-card"
                }`}
              >
                <History className="h-3.5 w-3.5" />
                版本历史
              </button>
              <button
                onClick={() => {
                  if (pendingRedesign) {
                    setPendingRedesign(false);
                    onRedesign();
                  } else {
                    setPendingRedesign(true);
                  }
                }}
                className={`flex items-center gap-1 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  pendingRedesign
                    ? "border-danger-500/30 bg-danger-500/10 text-danger-400"
                    : "border-bg-overlay text-text-secondary hover:bg-bg-card"
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {pendingRedesign ? "确认重新设计" : "重新设计"}
              </button>
            </>
          )}
          {task.status !== "designing" && (
            <button
              onClick={onEdit}
              className="flex items-center gap-1 whitespace-nowrap rounded-lg border border-bg-overlay px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-bg-card"
            >
              <Pencil className="h-3.5 w-3.5" />
              编辑
            </button>
          )}
          {task.status !== "designing" && hasCode && (
            <>
              <button
                onClick={onToggleIteration}
                className={`flex items-center gap-1 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  showIterationPanel
                    ? "border-brand-500/30 bg-brand-500/10 text-brand-400"
                    : "border-bg-overlay text-text-secondary hover:bg-bg-card"
                }`}
              >
                <GitBranch className="h-3.5 w-3.5" />
                迭代
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowExportMenu((v) => !v)}
                  className="flex items-center gap-1 whitespace-nowrap rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-400"
                >
                  <Download className="h-3.5 w-3.5" />
                  导出
                  <ChevronDown className={`h-3 w-3 transition-transform ${showExportMenu ? "rotate-180" : ""}`} />
                </button>
                {showExportMenu && (
                  <ExportFormatSelector
                    selectedFormat={exportFormat}
                    onSelect={(format) => {
                      onExportWithFormat(format);
                      setShowExportMenu(false);
                    }}
                    onClose={() => setShowExportMenu(false)}
                  />
                )}
              </div>
            </>
          )}
          {task.status === "pending" && (
            <button
              onClick={onRun}
              disabled={isExecuting}
              className="flex items-center gap-1 whitespace-nowrap rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-400 disabled:opacity-40"
            >
              <Play className="h-3.5 w-3.5" />
              执行
            </button>
          )}
          {task.status === "failed" && (
            <button
              onClick={onRetry}
              className="flex items-center gap-1 whitespace-nowrap rounded-lg border border-bg-overlay px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-bg-card"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              重试
            </button>
          )}
        </div>
      </div>

      {/* Meta info */}
      <div className="flex flex-wrap items-center gap-3 border-b border-bg-overlay px-5 py-2">
        {config && (
          <span className="text-[10px] text-text-tertiary">
            AI: {getProviderLabel(config.provider)} · {config.model}
          </span>
        )}
        {task.styleId && (
          <span className="inline-flex items-center gap-1 text-[10px] text-text-tertiary">
            <Layout className="h-3 w-3" />
            {UI_STYLES.find((s) => s.id === task.styleId)?.name}
          </span>
        )}
        {task.paletteId && (
          <span className="inline-flex items-center gap-1 text-[10px] text-text-tertiary">
            <Palette className="h-3 w-3" />
            {COLOR_PALETTES.find((p) => p.id === task.paletteId)?.name}
          </span>
        )}
        {task.fontId && (
          <span className="inline-flex items-center gap-1 text-[10px] text-text-tertiary">
            <Type className="h-3 w-3" />
            {FONT_PAIRINGS.find((f) => f.id === task.fontId)?.name}
          </span>
        )}
        <span className="text-[10px] text-text-tertiary">
          {new Date(task.createdAt).toLocaleString()}
        </span>
        {task.status === "completed" && hasCode && (
          <button
            onClick={() => setPreviewMode(previewMode === "preview" ? "code" : "preview")}
            className="ml-auto flex items-center overflow-hidden rounded-md bg-bg-card ring-1 ring-bg-overlay"
          >
            <span className={`flex items-center gap-1 px-2.5 py-1 text-xs font-medium transition-colors ${
              previewMode === "preview" ? "text-brand-400" : "text-text-tertiary"
            }`}>
              <Eye className="h-3.5 w-3.5" />
              预览
            </span>
            <span className={`flex items-center gap-1 px-2.5 py-1 text-xs font-medium transition-colors ${
              previewMode === "code" ? "text-brand-400" : "text-text-tertiary"
            }`}>
              <CodeXml className="h-3.5 w-3.5" />
              代码
            </span>
          </button>
        )}
      </div>

      {/* Error */}
      {task.error && (
        <div className="mx-5 mt-3 flex items-start gap-2 rounded-lg bg-error-500/10 p-3 text-xs text-error-400">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{task.error}</span>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {task.status === "designing" ? (
          <div className="flex h-full flex-col items-center justify-center text-text-tertiary">
            <Loader2 className="mb-3 h-10 w-10 animate-spin opacity-40" />
            <p className="text-sm">AI 正在生成页面代码...</p>
            <p className="mt-1 text-xs">生成完成后将自动预览</p>
            {streamText && (
              <div className="mt-4 w-full max-w-3xl px-4">
                <div className="rounded-lg border border-bg-overlay bg-bg-card p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[10px] text-text-tertiary">实时输出</span>
                    <span className="text-[10px] text-text-tertiary">{streamText.length} 字符</span>
                  </div>
                  <pre className="max-h-80 overflow-auto text-[10px] leading-relaxed text-text-secondary">
                    <code>{streamText}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>
        ) : previewMode === "preview" && hasCode ? (
          <div className="relative h-full w-full overflow-hidden bg-bg-primary">
            <div className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-lg bg-bg-card/95 px-2 py-1 text-[10px] ring-1 ring-bg-overlay backdrop-blur-sm">
              {[
                { label: "自适应", value: "100%" as const },
                { label: "桌面", value: "1440px" as const },
                { label: "平板", value: "768px" as const },
                { label: "手机", value: "375px" as const },
              ].map((d) => (
                <button
                  key={d.value}
                  onClick={() => setDeviceWidth(d.value)}
                  className={`rounded px-1.5 py-0.5 transition-colors ${
                    deviceWidth === d.value ? "bg-brand-500/10 text-brand-400" : "text-text-tertiary hover:text-text-secondary"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
            <div className="h-full w-full overflow-auto">
              <iframe
                ref={iframeRef}
                srcDoc={displayCode}
                style={{ width: deviceWidth, height: "100%" }}
                className={`block h-full rounded-none border-0 ${deviceWidth === "100%" ? "mx-0" : "mx-auto"}`}
                sandbox="allow-scripts"
                title="design-preview"
              />
            </div>
          </div>
        ) : previewMode === "code" && hasCode ? (
          <div className="relative h-full overflow-auto p-3">
            <button
              onClick={() => onCopyCode(displayCode)}
              className="absolute right-4 top-4 z-10 rounded-lg bg-bg-card p-1.5 text-text-tertiary ring-1 ring-bg-overlay transition-colors hover:text-text-primary"
              title="复制代码"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-success-400" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
            <pre className="h-full rounded-lg border border-bg-overlay bg-bg-card p-4 text-xs leading-relaxed text-text-secondary">
              <code>{displayCode}</code>
            </pre>
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-text-tertiary">
            <Code className="mb-3 h-10 w-10 opacity-20" />
            <p className="text-sm">等待执行...</p>
          </div>
        )}
      </div>

    </div>
  );
}
