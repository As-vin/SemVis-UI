import { useRef, useEffect } from "react";
import { FileCode, Code, Palette, FileCode2, Check } from "lucide-react";
import { ExportFormat } from "../../../services/ai-task";

interface ExportFormatSelectorProps {
  selectedFormat: ExportFormat;
  onSelect: (format: ExportFormat) => void;
  onClose: () => void;
}

const FORMATS: {
  value: ExportFormat;
  label: string;
  desc: string;
  icon: React.ElementType;
}[] = [
  { value: "html", label: "HTML 单文件", desc: "完整 HTML，可直接运行", icon: FileCode },
  { value: "jsx", label: "React JSX", desc: "JSX 组件，含 Tailwind", icon: Code },
  { value: "vue", label: "Vue SFC", desc: "Vue 单文件组件", icon: Code },
  { value: "tokens", label: "Design Token", desc: "CSS Variables + 结构", icon: Palette },
  { value: "css-modules", label: "CSS Modules", desc: "结构 + CSS Modules", icon: FileCode2 },
];

export default function ExportFormatSelector({
  selectedFormat,
  onSelect,
  onClose,
}: ExportFormatSelectorProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onClose]);

  return (
    <div
      ref={ref}
      className="absolute right-0 top-full z-30 mt-1 w-56 rounded-xl bg-bg-primary/95 p-2 shadow-lg ring-1 ring-bg-overlay backdrop-blur-sm"
    >
      <div className="grid grid-cols-1 gap-1">
        {FORMATS.map((f) => {
          const Icon = f.icon;
          const isSelected = f.value === selectedFormat;
          return (
            <button
              key={f.value}
              onClick={() => onSelect(f.value)}
              className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-left transition-all ${
                isSelected
                  ? "border border-brand-500/30 bg-brand-500/5 ring-1 ring-brand-500/20"
                  : "border border-transparent bg-bg-primary hover:border-bg-hover"
              }`}
            >
              <Icon className="h-5 w-5 shrink-0 text-text-secondary" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-medium text-text-primary">{f.label}</span>
                  {isSelected && <Check className="h-3 w-3 text-brand-400" />}
                </div>
                <p className="text-[10px] text-text-tertiary">{f.desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
