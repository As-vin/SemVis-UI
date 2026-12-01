import { useState, useEffect, useCallback } from "react";
import {
  Wand2,
  Trash2,
  Copy,
  Check,
  X,
  Eye,
  Code,
  FileText,
  Send,
} from "lucide-react";
import {
  DesignLibraryItem,
  loadDesignLibrary,
  deleteFromDesignLibrary,
} from "../../services/ai-design-library";

interface AIDesignLibraryProps {
  onBack?: () => void;
}

export default function AIDesignLibrary({ onBack }: AIDesignLibraryProps) {
  const [items, setItems] = useState<DesignLibraryItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<DesignLibraryItem | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<"preview" | "code" | "prompt">("preview");

  useEffect(() => {
    setItems(loadDesignLibrary());
  }, []);

  const refresh = useCallback(() => {
    setItems(loadDesignLibrary());
  }, []);

  const handleCopy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch { /* ignore */ }
  };

  const handleDelete = (id: string) => {
    deleteFromDesignLibrary(id);
    setPendingDeleteId(null);
    if (selectedItem?.id === id) setSelectedItem(null);
    refresh();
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
            <h2 className="text-sm font-semibold text-text-primary">AI 设计库</h2>
            <p className="text-[11px] text-text-tertiary">保存的设计方案 · 可复用 · 不可编辑</p>
          </div>
        </div>
        <span className="rounded-full bg-bg-card px-2.5 py-0.5 text-[11px] text-text-tertiary ring-1 ring-bg-overlay">
          {items.length} 个方案
        </span>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* List */}
        <div className="flex w-72 flex-col border-r border-bg-overlay">
          <div className="flex-1 overflow-y-auto p-3">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-text-tertiary">
                <Send className="mb-2 h-8 w-8 opacity-20" />
                <p className="text-xs">暂无保存的设计</p>
                <p className="mt-0.5 text-[10px]">在 AI 设计中点击发送图标即可保存</p>
              </div>
            ) : (
              <div className="space-y-2">
                {items.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSelectedItem(item);
                      setPreviewMode("preview");
                      setPendingDeleteId(null);
                    }}
                    className={`cursor-pointer rounded-lg border p-2.5 transition-all ${
                      selectedItem?.id === item.id
                        ? "border-brand-500/30 bg-brand-500/5"
                        : "border-bg-overlay bg-bg-card hover:border-bg-hover"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="truncate text-xs font-medium text-text-primary">{item.title}</p>
                      <div className="flex items-center gap-0.5">
                        {pendingDeleteId === item.id ? (
                          <>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(item.id);
                              }}
                              className="rounded bg-danger-500/10 p-0.5 text-danger-400 hover:bg-danger-500/20"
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
                              setPendingDeleteId(item.id);
                            }}
                            className="rounded p-0.5 text-text-tertiary hover:bg-danger-500/10 hover:text-danger-400"
                            title="删除"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="mt-0.5 truncate text-[10px] text-text-tertiary">{item.description}</p>
                    <span className="mt-1 inline-block text-[10px] text-text-tertiary">
                      {new Date(item.createdAt).toLocaleString("zh-CN", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Detail */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {selectedItem ? (
            <>
              {/* Detail Header */}
              <div className="flex items-center justify-between border-b border-bg-overlay px-5 py-3">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-text-primary">{selectedItem.title}</h3>
                  <p className="truncate text-xs text-text-tertiary">{selectedItem.description}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setPreviewMode("preview")}
                    className={`flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      previewMode === "preview"
                        ? "border-brand-500/30 bg-brand-500/10 text-brand-400"
                        : "border-bg-overlay text-text-secondary hover:bg-bg-card"
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    预览
                  </button>
                  <button
                    onClick={() => setPreviewMode("code")}
                    className={`flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      previewMode === "code"
                        ? "border-brand-500/30 bg-brand-500/10 text-brand-400"
                        : "border-bg-overlay text-text-secondary hover:bg-bg-card"
                    }`}
                  >
                    <Code className="h-3.5 w-3.5" />
                    代码
                  </button>
                  <button
                    onClick={() => setPreviewMode("prompt")}
                    className={`flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      previewMode === "prompt"
                        ? "border-brand-500/30 bg-brand-500/10 text-brand-400"
                        : "border-bg-overlay text-text-secondary hover:bg-bg-card"
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    提示词
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-hidden bg-bg-deepest">
                {previewMode === "preview" && (
                  <iframe
                    srcDoc={selectedItem.htmlCode}
                    className="h-full w-full border-0"
                    title={selectedItem.title}
                    sandbox="allow-scripts"
                  />
                )}
                {previewMode === "code" && (
                  <div className="relative h-full">
                    <pre className="h-full overflow-auto p-4 text-[12px] leading-relaxed text-text-secondary">
                      <code>{selectedItem.htmlCode}</code>
                    </pre>
                    <button
                      onClick={() => handleCopy(selectedItem.htmlCode, "code")}
                      className="absolute right-3 top-3 flex items-center gap-1 rounded-lg bg-bg-card px-2.5 py-1.5 text-xs text-text-secondary shadow-sm ring-1 ring-bg-overlay transition-colors hover:text-text-primary"
                    >
                      {copiedField === "code" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-success-400" />
                          已复制
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          复制代码
                        </>
                      )}
                    </button>
                  </div>
                )}
                {previewMode === "prompt" && (
                  <div className="relative h-full">
                    <pre className="h-full overflow-auto p-4 text-[12px] leading-relaxed text-text-secondary">
                      <code>{selectedItem.promptSnapshot}</code>
                    </pre>
                    <button
                      onClick={() => handleCopy(selectedItem.promptSnapshot, "prompt")}
                      className="absolute right-3 top-3 flex items-center gap-1 rounded-lg bg-bg-card px-2.5 py-1.5 text-xs text-text-secondary shadow-sm ring-1 ring-bg-overlay transition-colors hover:text-text-primary"
                    >
                      {copiedField === "prompt" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-success-400" />
                          已复制
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          复制提示词
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-text-tertiary">
              <Wand2 className="mb-3 h-10 w-10 opacity-20" />
              <p className="text-sm">选择一个方案查看详情</p>
              <p className="mt-1 text-[11px]">支持预览、复制代码和提示词工程</p>
            </div>
          )}
        </div>
      </div>

      {/* Floating back button */}
      {onBack && (
        <button
          onClick={onBack}
          className="absolute bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white shadow-lg transition-all duration-200 hover:scale-105 active:ring-2 active:ring-white/30"
          style={{ backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", background: "rgba(30,41,59,0.55)" }}
          title="返回资源导航"
        >
          <X className="h-5 w-5 drop-shadow" />
        </button>
      )}
    </div>
  );
}
