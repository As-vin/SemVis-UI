import { useEffect, useRef, useState } from "react";
import { X, ArrowRightLeft, History } from "lucide-react";
import { DesignTask } from "../../../services/ai-task";

function SquareCenterlineDashedHorizontal({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M8 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h3" />
      <path d="M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3" />
      <path d="M12 20v2" />
      <path d="M12 14v2" />
      <path d="M12 8v2" />
      <path d="M12 2v2" />
    </svg>
  );
}

interface VersionHistoryPanelProps {
  task: DesignTask;
  previewVersionNum: number | null;
  onSwitchVersion: (versionNum: number) => void;
  onCompare: (versionNum: number) => void;
  onPreviewVersion: (versionNum: number | null) => void;
  onClose: () => void;
}

export default function VersionHistoryPanel({
  task,
  previewVersionNum,
  onSwitchVersion,
  onCompare,
  onPreviewVersion,
  onClose,
}: VersionHistoryPanelProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const [pendingSwitchVersion, setPendingSwitchVersion] = useState<number | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  return (
    <div
      ref={drawerRef}
      className="absolute inset-y-0 right-0 z-20 flex w-[280px] flex-col border-l border-bg-overlay bg-bg-primary/80 shadow-xl backdrop-blur-md"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-bg-overlay px-4 py-3">
        <div className="flex items-center gap-1.5">
          <History className="h-4 w-4 text-text-secondary" />
          <h3 className="text-sm font-semibold text-text-primary">版本历史</h3>
          <span className="rounded-full bg-bg-card px-1.5 py-0.5 text-[10px] text-text-tertiary">
            {task.versions.length}
          </span>
        </div>
        <button
          onClick={onClose}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-text-tertiary transition-colors hover:bg-bg-card hover:text-text-primary"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Timeline */}
      <div className="version-timeline flex-1 overflow-y-auto p-4">
        {[...task.versions].reverse().map((version) => {
          const isCurrent = version.version === task.currentVersion;
          const isPreview = version.version === previewVersionNum;
          const isPendingSwitch = pendingSwitchVersion === version.version;
          return (
            <div
              key={version.version}
              onClick={() => {
                setPendingSwitchVersion(null);
                onPreviewVersion(isPreview ? null : version.version);
              }}
              className={`version-timeline-item mb-3 cursor-pointer rounded-lg border p-3 transition-colors ${
                isPreview
                  ? "border-l-2 border-l-brand-500 bg-brand-500/10"
                  : isCurrent
                    ? "border-l-2 border-l-brand-500/50 bg-brand-500/5"
                    : "border-bg-overlay bg-bg-card hover:bg-bg-hover"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-text-primary">
                    V{version.version}
                  </span>
                  {isCurrent && (
                    <span className="rounded-full bg-brand-500/10 px-1.5 py-0.5 text-[10px] font-medium text-brand-400">
                      当前
                    </span>
                  )}
                  {isPreview && (
                    <span className="rounded-full bg-brand-500/20 px-1.5 py-0.5 text-[10px] font-medium text-brand-400">
                      预览中
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-text-tertiary">
                  {new Date(version.createdAt).toLocaleString("zh-CN", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>

              <p className="mt-1.5 text-[11px] leading-relaxed text-text-secondary line-clamp-3">
                {version.changeNote || (version.version === 1 ? "首次生成" : "迭代优化")}
              </p>

              <div className="mt-2 flex items-center gap-1">
                {!isCurrent && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isPendingSwitch) {
                        setPendingSwitchVersion(null);
                        onSwitchVersion(version.version);
                      } else {
                        setPendingSwitchVersion(version.version);
                      }
                    }}
                    className={`flex items-center gap-1 rounded px-2 py-1 text-[10px] font-medium transition-colors ${
                      isPendingSwitch
                        ? "bg-brand-500 text-white hover:bg-brand-400"
                        : "text-text-secondary hover:bg-bg-primary hover:text-text-primary"
                    }`}
                    title={isPendingSwitch ? "确认切换到此版本" : "切换到此版本"}
                  >
                    <ArrowRightLeft className="h-3 w-3" />
                    {isPendingSwitch ? "确认切换" : "切换"}
                  </button>
                )}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onCompare(version.version);
                  }}
                  className="flex items-center gap-1 rounded px-2 py-1 text-[10px] text-text-secondary transition-colors hover:bg-bg-primary hover:text-text-primary"
                  title="与当前版本对比"
                >
                  <SquareCenterlineDashedHorizontal className="h-3 w-3" />
                  对比
                </button>
              </div>
            </div>
          );
        })}

        {task.versions.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-text-tertiary">
            <History className="mb-2 h-8 w-8 opacity-30" />
            <p className="text-xs">暂无版本历史</p>
            <p className="mt-0.5 text-[10px]">执行任务后将生成第一个版本</p>
          </div>
        )}
      </div>
    </div>
  );
}
