import { useState, useEffect, useRef } from "react";
import { GitBranch, Loader2, ChevronDown } from "lucide-react";
import { GenerationMode } from "../../../services/ai-task";

interface IterationInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  generationMode: GenerationMode;
  onGenerationModeChange: (mode: GenerationMode) => void;
  isLoading: boolean;
  onClose?: () => void;
}

const MODE_OPTIONS: { value: GenerationMode; label: string; desc: string }[] = [
  { value: "design-system", label: "设计系统", desc: "推荐" },
  { value: "complete-html", label: "完整 HTML", desc: "兼容" },
  { value: "react-component", label: "React 组件", desc: "JSX" },
  { value: "vue-component", label: "Vue 组件", desc: "SFC" },
];

export default function IterationInput({
  value,
  onChange,
  onSubmit,
  generationMode,
  onGenerationModeChange,
  isLoading,
  onClose,
}: IterationInputProps) {
  const [modeOpen, setModeOpen] = useState(false);
  const modeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && onClose) onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (modeRef.current && !modeRef.current.contains(e.target as Node)) {
        setModeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const selectedMode = MODE_OPTIONS.find((m) => m.value === generationMode) || MODE_OPTIONS[0];

  return (
    <div
      className="border-t border-bg-overlay px-5 py-4 backdrop-blur-md"
      style={{ backgroundColor: "color-mix(in oklch, var(--color-bg-card) 80%, transparent)" }}
    >
      {/* Header row: title + mode selector */}
      <div className="mb-2 flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <GitBranch className="h-3.5 w-3.5 text-brand-400" />
          <span className="text-xs font-medium text-text-secondary">基于当前版本迭代</span>
        </div>

        {/* Generation mode selector */}
        <div ref={modeRef} className="relative">
          <button
            onClick={() => setModeOpen((v) => !v)}
            disabled={isLoading}
            className="flex items-center justify-between gap-2 rounded-lg border border-bg-overlay bg-bg-primary px-2.5 py-1 text-xs text-text-primary transition-colors hover:border-bg-hover disabled:opacity-50"
          >
            <span>{selectedMode.label}</span>
            <ChevronDown className={`h-3 w-3 text-text-tertiary transition-transform ${modeOpen ? "rotate-180" : ""}`} />
          </button>
          {modeOpen && (
            <div
              className="absolute right-0 bottom-full z-10 mb-1 w-[140px] overflow-hidden rounded-xl shadow-lg ring-1 ring-bg-overlay backdrop-blur-sm"
              style={{ backgroundColor: "color-mix(in oklch, var(--color-bg-primary) 98%, transparent)" }}
            >
              {MODE_OPTIONS.map((m) => (
                <button
                  key={m.value}
                  onClick={() => {
                    onGenerationModeChange(m.value);
                    setModeOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2 text-left text-xs transition-colors ${
                    m.value === generationMode
                      ? "bg-brand-500/10 text-brand-400"
                      : "text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                  }`}
                >
                  <span>{m.label}</span>
                  <span className="text-[10px] text-text-tertiary">{m.desc}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-end gap-2">
        <div className="flex-1">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="例如：把按钮改成圆角，增加渐变背景，调整间距更紧凑..."
            rows={2}
            disabled={isLoading}
            className="w-full resize-none rounded-lg border border-bg-overlay bg-bg-primary px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-brand-500/50 disabled:opacity-50"
          />
        </div>

        {/* Submit button */}
        <button
          onClick={onSubmit}
          disabled={isLoading || !value.trim()}
          className="flex items-center justify-center gap-1 rounded-lg bg-brand-500 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-400 disabled:opacity-40"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              生成中...
            </>
          ) : (
            <>
              <GitBranch className="h-3.5 w-3.5" />
              迭代生成
            </>
          )}
        </button>
      </div>
    </div>
  );
}
