import { useState } from "react";
import { X, Eye, Code } from "lucide-react";
import { DesignTask } from "../../../services/ai-task";

interface VersionCompareViewProps {
  task: DesignTask;
  compareVersionNum: number;
  onClose: () => void;
}

type ViewMode = "preview" | "code";

export default function VersionCompareView({
  task,
  compareVersionNum,
  onClose,
}: VersionCompareViewProps) {
  const [leftMode, setLeftMode] = useState<ViewMode>("preview");
  const [rightMode, setRightMode] = useState<ViewMode>("preview");

  const currentVersion = task.versions.find((v) => v.version === task.currentVersion);
  const compareVersion = task.versions.find((v) => v.version === compareVersionNum);

  if (!currentVersion || !compareVersion) return null;

  const renderPane = (code: string, mode: ViewMode, label: string) => {
    if (mode === "code") {
      return (
        <pre className="h-full overflow-auto rounded-lg border border-bg-overlay bg-bg-card p-3 text-[10px] leading-relaxed text-text-secondary">
          <code>{code}</code>
        </pre>
      );
    }
    return (
      <div className="h-full overflow-hidden rounded-lg border border-bg-overlay bg-bg-primary">
        <iframe
          srcDoc={code}
          className="h-full w-full rounded-none border-0"
          sandbox="allow-scripts"
          title={label}
        />
      </div>
    );
  };

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-bg-primary">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-bg-overlay px-5 py-3">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-semibold text-text-primary">版本对比</h3>
          <div className="flex items-center gap-2 text-xs text-text-tertiary">
            <span className="rounded bg-bg-card px-2 py-0.5">V{compareVersion.version} (旧)</span>
            <span>vs</span>
            <span className="rounded bg-brand-500/10 px-2 py-0.5 text-brand-400">V{currentVersion.version} (当前)</span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="rounded p-1 text-text-tertiary hover:bg-bg-hover hover:text-text-primary"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Compare panes */}
      <div className="flex flex-1 gap-px bg-bg-overlay">
        {/* Left: Compare version */}
        <div className="flex flex-1 flex-col bg-bg-primary">
          <div className="flex items-center justify-between border-b border-bg-overlay px-4 py-2">
            <span className="text-xs font-medium text-text-secondary">V{compareVersion.version}</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setLeftMode("preview")}
                className={`rounded p-1 ${leftMode === "preview" ? "text-brand-400" : "text-text-tertiary hover:text-text-secondary"}`}
                title="预览"
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setLeftMode("code")}
                className={`rounded p-1 ${leftMode === "code" ? "text-brand-400" : "text-text-tertiary hover:text-text-secondary"}`}
                title="代码"
              >
                <Code className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div className="flex-1 p-3">
            {renderPane(compareVersion.htmlCode, leftMode, "compare-version")}
          </div>
        </div>

        {/* Right: Current version */}
        <div className="flex flex-1 flex-col bg-bg-primary">
          <div className="flex items-center justify-between border-b border-bg-overlay px-4 py-2">
            <span className="text-xs font-medium text-text-secondary">V{currentVersion.version} (当前)</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setRightMode("preview")}
                className={`rounded p-1 ${rightMode === "preview" ? "text-brand-400" : "text-text-tertiary hover:text-text-secondary"}`}
                title="预览"
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setRightMode("code")}
                className={`rounded p-1 ${rightMode === "code" ? "text-brand-400" : "text-text-tertiary hover:text-text-secondary"}`}
                title="代码"
              >
                <Code className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div className="flex-1 p-3">
            {renderPane(currentVersion.htmlCode, rightMode, "current-version")}
          </div>
        </div>
      </div>
    </div>
  );
}
